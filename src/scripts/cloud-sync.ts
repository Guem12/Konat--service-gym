/**
 * cloud-sync — synchronisation Store mémoire ⇄ Base de données de production (via /api/admin/data).
 *
 * Principe :
 *  1. Au chargement d'une page admin : on TIRE les données serveur et on hydrate
 *     le store en mémoire (le serveur / Neon Postgres est la seule source de vérité).
 *  2. Chaque mutation admin déclenche l'événement « admin:data-changed »
 *     → on POUSSE les clés modifiées (débouncé).
 *  3. Un polling léger (20 s) + un BroadcastChannel gardent les autres onglets
 *     et navigateurs à jour sans rechargement complet.
 */
import { store, STORAGE_KEYS, CLE_ETAT_BRUTE } from '../lib/store';

const URL_DATA = '/api/admin/data';
const CANAL = 'konate-sync';

export function initCloudSync(): void {
  if (typeof window === 'undefined') return;

  let dernieresVersions: Record<string, string> = {};
  let dernierInstantane: Record<string, unknown> = {};
  let pushEnAttente = false;
  let minuteriePush: number | undefined;
  let canal: BroadcastChannel | undefined;
  try {
    canal = new BroadcastChannel(CANAL);
  } catch {
    /* navigateur sans BroadcastChannel : le polling suffit */
  }

  function notifierVues() {
    document.dispatchEvent(new CustomEvent('admin:data-changed', { detail: { fromServer: true } }));
    document.dispatchEvent(new CustomEvent('admin:refresh-badges'));
  }

  async function tirer(): Promise<void> {
    let reponse: Response;
    try {
      reponse = await fetch(URL_DATA, { credentials: 'same-origin' });
    } catch {
      return; // hors ligne
    }
    if (reponse.status === 401) {
      if (!window.location.pathname.startsWith('/admin/login')) {
        window.location.href = '/admin/login';
      }
      return;
    }
    if (!reponse.ok) return;
    const contenu = await reponse.json();
    const data = contenu?.data as Record<string, unknown> | undefined;
    if (!data) return;
    dernieresVersions = (contenu.versions as Record<string, string>) ?? {};
    const changed = store.hydrateFromServer(data);
    dernierInstantane = store.exportSnapshot();
    if (changed) {
      notifierVues();
    }
  }

  /** Clés dont la valeur en mémoire diffère du dernier instantané connu du serveur. */
  function clesModifieesLocalement(): string[] {
    const actuel = store.exportSnapshot();
    const sales: string[] = [];
    for (const cle of Object.values(STORAGE_KEYS)) {
      if (JSON.stringify(actuel[cle]) !== JSON.stringify(dernierInstantane[cle])) sales.push(cle);
    }
    return sales;
  }

  async function pousser(): Promise<void> {
    try {
      const sales = clesModifieesLocalement().filter((k) => k !== CLE_ETAT_BRUTE);
      if (sales.length === 0) {
        pushEnAttente = false;
        return;
      }
      const instantane = store.exportSnapshot();
      delete instantane[CLE_ETAT_BRUTE];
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

  function programmerPousser(e?: Event) {
    const detail = (e as CustomEvent | undefined)?.detail as { fromServer?: boolean } | undefined;
    if (detail?.fromServer) return;
    if (!navigator.cookieEnabled) return;
    pushEnAttente = true;
    window.clearTimeout(minuteriePush);
    minuteriePush = window.setTimeout(pousser, 500);
  }

  document.addEventListener('admin:data-changed', programmerPousser);

  canal?.addEventListener('message', (e) => {
    if ((e.data as { type?: string })?.type === 'maj') void tirer();
  });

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
        if (CLE_ETAT_BRUTE in data) {
          distantes[CLE_ETAT_BRUTE] = data[CLE_ETAT_BRUTE];
        }
        if ((change || CLE_ETAT_BRUTE in data) && store.hydrateFromServer(distantes)) {
          dernierInstantane = store.exportSnapshot();
          notifierVues();
        }
      } catch { /* hors ligne */ }
    })();
  }, 20000);

  // Synchronisation initiale depuis Neon Postgres
  void tirer();
}
