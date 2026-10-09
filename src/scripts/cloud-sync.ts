/**
 * cloud-sync — synchronisation localStorage ⇄ Netlify Blobs (via /api/admin/data).
 *
 * Principe :
 *  1. Au chargement d'une page admin : on TIRE les données serveur et on écrase
 *     le localStorage si elles diffèrent (le serveur est la source de vérité).
 *  2. Chaque mutation admin déclenche l'événement « admin:data-changed »
 *     (déjà émis par AdminLayout) → on POUSSE un instantané complet (débouncé).
 *  3. Un polling léger (20 s) + un BroadcastChannel gardent les autres onglets
 *     et navigateurs à jour.
 *
 * Le pull/push exige le cookie de session admin (connexion via /api/admin/login) :
 * un navigateur non connecté ne peut ni lire ni écrire les données partagées.
 */
import { STORAGE_KEYS, CLE_ETAT_BRUTE } from '../lib/store';

const URL_DATA = '/api/admin/data';
const CANAL = 'konate-sync';
const CLE_RELOAD = 'konate_sync_reload_at';
const ANTI_REBOND_RELOAD = 5000;

function instantaneLocal(): Record<string, unknown> {
  const snap: Record<string, unknown> = {};
  for (const cle of Object.values(STORAGE_KEYS)) {
    const brut = localStorage.getItem(cle);
    if (brut !== null) {
      try {
        snap[cle] = JSON.parse(brut);
      } catch {
        /* valeur locale corrompue : ignorée */
      }
    }
  }
  // État anti-brute-force (écrit par l'API serveur) : suivi pour l'afficher en notification,
  // mais jamais réécrit par le client — le serveur reste le seul auteur de cette clé.
  const brut = localStorage.getItem(CLE_ETAT_BRUTE);
  if (brut !== null) {
    try { snap[CLE_ETAT_BRUTE] = JSON.parse(brut); } catch { /* illisible : ignoré */ }
  }
  return snap;
}

function appliquerDonnees(data: Record<string, unknown>): boolean {
  let change = false;
  for (const cle of Object.values(STORAGE_KEYS)) {
    if (!(cle in data)) continue;
    const brut = JSON.stringify(data[cle]);
    if (brut !== localStorage.getItem(cle)) {
      localStorage.setItem(cle, brut);
      change = true;
    }
  }
  // L'état brute-force est une clé serveur : on l'applique, mais on ne la "sâle" jamais.
  if (CLE_ETAT_BRUTE in data) {
    const brut = JSON.stringify(data[CLE_ETAT_BRUTE]);
    if (brut !== localStorage.getItem(CLE_ETAT_BRUTE)) {
      localStorage.setItem(CLE_ETAT_BRUTE, brut);
      change = true;
    }
  }
  return change;
}

function rechargerSiNecessaire() {
  const avant = Number(sessionStorage.getItem(CLE_RELOAD) || 0);
  if (Date.now() - avant < ANTI_REBOND_RELOAD) return; // évite toute boucle de rechargement
  sessionStorage.setItem(CLE_RELOAD, String(Date.now()));
  window.location.reload();
}

export function initCloudSync(): void {
  if (typeof window === 'undefined') return;

  // Versions par clé renvoyées par le serveur (fusion par clé côté PUT).
  let dernieresVersions: Record<string, string> = {};
  // Dernier instantané connu du serveur : sert de base pour détecter les clés modifiées localement.
  let dernierInstantane: Record<string, unknown> = {};
  let pushEnAttente = false;
  let minuteriePush: number | undefined;
  let canal: BroadcastChannel | undefined;
  try {
    canal = new BroadcastChannel(CANAL);
  } catch {
    /* navigateur sans BroadcastChannel : le polling suffit */
  }

  async function tirer(): Promise<void> {
    let reponse: Response;
    try {
      reponse = await fetch(URL_DATA, { credentials: 'same-origin' });
    } catch {
      return; // hors ligne : le localStorage reste utilisable
    }
    if (reponse.status === 401) return; // pas connecté côté serveur : rien à synchroniser
    if (!reponse.ok) return;
    const contenu = await reponse.json();
    const data = contenu?.data as Record<string, unknown> | undefined;
    if (!data) return;
    dernieresVersions = (contenu.versions as Record<string, string>) ?? {};
    if (appliquerDonnees(data)) rechargerSiNecessaire();
    dernierInstantane = instantaneLocal();
  }

  /** Clés dont la valeur locale diffère du dernier instantané connu du serveur. */
  function clesModifieesLocalement(): string[] {
    const actuel = instantaneLocal();
    const sales: string[] = [];
    for (const cle of Object.values(STORAGE_KEYS)) {
      if (JSON.stringify(actuel[cle]) !== JSON.stringify(dernierInstantane[cle])) sales.push(cle);
    }
    return sales;
  }

  async function pousser(): Promise<void> {
    try {
      const sales = clesModifieesLocalement().filter((k) => k !== CLE_ETAT_BRUTE);
      const instantane = instantaneLocal();
      delete instantane[CLE_ETAT_BRUTE]; // clé serveur : jamais poussée par le client
      const reponse = await fetch(URL_DATA, {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ data: instantane, dirtyKeys: sales })
      });
      if (reponse.ok) {
        pushEnAttente = false;
        const contenu = await reponse.json().catch(() => null);
        if (contenu?.versions) dernieresVersions = contenu.versions;
        dernierInstantane = instantane;
        canal?.postMessage({ type: 'maj' });
      }
    } catch {
      /* réseau indisponible : retenté à la prochaine mutation */
    }
  }

  function programmerPousser() {
    if (!navigator.cookieEnabled) return;
    pushEnAttente = true;
    window.clearTimeout(minuteriePush);
    minuteriePush = window.setTimeout(pousser, 1200);
  }

  // Toute mutation admin (émise par AdminLayout) → poussée débouncée.
  document.addEventListener('admin:data-changed', programmerPousser);

  // Les autres onglets/navigateurs nous signalent une mise à jour → on tire.
  canal?.addEventListener('message', (e) => {
    if ((e.data as { type?: string })?.type === 'maj') void tirer();
  });

  // Polling léger : rattrape les changements faits depuis un autre navigateur.
  // Fusion par clé : seules les clés dont la version serveur a changé sont
  // appliquées localement (nos clés en attente d'envoi ne sont pas écrasées).
  window.setInterval(() => {
    if (pushEnAttente) { void pousser(); return; }
    void (async () => {
      try {
        const reponse = await fetch(URL_DATA, { credentials: 'same-origin' });
        if (!reponse.ok) return;
        const contenu = await reponse.json();
        const versionsServeur: Record<string, string> = contenu?.versions ?? {};
        const data = contenu?.data as Record<string, unknown> | undefined;
        if (!data) return;
        const distantes: Record<string, unknown> = {};
        let change = false;
        for (const cle of Object.values(STORAGE_KEYS)) {
          if (versionsServeur[cle] && versionsServeur[cle] !== dernieresVersions[cle]) {
            distantes[cle] = data[cle];
            dernieresVersions[cle] = versionsServeur[cle];
            change = true;
          }
        }
        if (change && appliquerDonnees(distantes)) rechargerSiNecessaire();
        // État brute-force (clé serveur sans version) : appliqué à chaque poll s'il a changé,
        // pour que l'alerte de sécurité apparaisse sans attendre un rechargement.
        if (CLE_ETAT_BRUTE in data) {
          const brut = JSON.stringify(data[CLE_ETAT_BRUTE]);
          if (brut !== localStorage.getItem(CLE_ETAT_BRUTE)) {
            localStorage.setItem(CLE_ETAT_BRUTE, brut);
            document.dispatchEvent(new CustomEvent('admin:data-changed'));
          }
        }
        dernierInstantane = instantaneLocal();
      } catch { /* hors ligne */ }
    })();
  }, 20000);

  // Synchronisation initiale.
  void tirer();
}
