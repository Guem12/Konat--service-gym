/**
 * MODULE SERVEUR — source de vérité partagée (données persistantes).
 *
 * Ce module ne tourne QUE côté serveur (routes /api/**, fonctions serverless).
 * Il remplace le localStorage comme stockage partagé entre tous les navigateurs :
 *  - En production (Vercel) : données via un stockage KV ou équivalent,
 *    sous la clé « donnees ».
 *  - En local (astro dev / tests Node) : repli sur un fichier JSON
 *    pour pouvoir tout tester sans dépendance externe.
 *
 * La sécurité admin (adresse email + mot de passe) est validée ICI, côté serveur,
 * avec un cookie de session signé (HMAC).
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getDbValue, setDbValue } from './db';
import {
  DEFAULT_PRODUCTS,
  DEFAULT_ORDERS,
  DEFAULT_DELIVERIES,
  DEFAULT_CUSTOMERS,
  DEFAULT_SUPPLIERS,
  DEFAULT_STOCK_MOVEMENTS,
  DEFAULT_AUDIT_LOGS
} from './store';
import { site } from '../config';

/** Clés partagées (mêmes noms que les clés localStorage du client). */
export const CLES = {
  PRODUCTS: 'konate_products_v2',
  ORDERS: 'konate_orders_v2',
  DELIVERIES: 'konate_deliveries_v2',
  CUSTOMERS: 'konate_customers_v2',
  SUPPLIERS: 'konate_suppliers_v2',
  STOCK_MOVEMENTS: 'konate_stock_movements_v2',
  AUDIT_LOGS: 'konate_audit_logs_v2',
  NOTIFS_READ_AT: 'konate_notifs_read_at_v2',
  PROFILE: 'konate_profil_v2',
  ADMIN_PASSWORD: 'konate_admin_pwd_v2',
  EMPLOYE_PASSWORD: 'konate_employe_pwd_v2',
  EMPLOYE_PROFILE: 'konate_employe_profil_v2',
  EMPLOYEES: 'konate_employees_v3',
  EMPLOYEES_PASSWORDS: 'konate_employe_pwd_v2_map',
  DEPENSES: 'konate_depenses_v2',
  COMMANDES_CLIENTES: 'konate_commandes_clientes_v2',
  ADMIN_PASSWORD_HISTORY: 'konate_admin_pwd_history_v1',
  EMPLOYEES_PASSWORD_HISTORY: 'konate_employees_pwd_history_v1'
} as const;

export const MOT_DE_PASSE_DEFAUT = 'Konate2026!Gym';
export const MOT_DE_PASSE_EMPLOYE_DEFAUT = 'Employe2026!Ks';

/* ─────────────── Hachage des mots de passe (scrypt natif) ─────────────── */
// Format stocké dans Blobs : "scrypt$<sel hex>$<clé hex>".
// Les valeurs en clair encore présentes dans la base (avant migration)
// sont reconnues par `estHache` et vérifiées en clair, puis re-hachées
// automatiquement ; aucune action utilisateur n'est nécessaire.

const SCRYPT_COUT = 16384; // N — coût CPU/mémoire (2^14, ~100 ms)

/** Hache un mot de passe en clair → "scrypt$sel$clé". */
export function hacherMotDePasse(clair: string): string {
  const sel = crypto.randomBytes(16);
  const cle = crypto.scryptSync(clair, sel, 64, { N: SCRYPT_COUT, r: 8, p: 1 }).toString('hex');
  return `scrypt$${sel.toString('hex')}$${cle}`;
}

/** Un mot de passe stocké est-il déjà haché ? (les clairs n'ont pas de « $ ») */
export function estHache(stocke: unknown): boolean {
  return typeof stocke === 'string' && stocke.startsWith('scrypt$');
}

/** Vérifie un mot de passe proposé contre une valeur stockée (hachée ou clair héritée). */
export function verifierMotDePasse(propose: string, stocke: string): boolean {
  if (!estHache(stocke)) {
    // Compat migration : comparaison directe des anciens mots de passe en clair.
    return propose === stocke;
  }
  const [, selHex, cleHex] = stocke.split('$');
  if (!selHex || !cleHex) return false;
  const calcule = crypto.scryptSync(propose, Buffer.from(selHex, 'hex'), cleHex.length / 2, { N: SCRYPT_COUT, r: 8, p: 1 });
  const attendu = Buffer.from(cleHex, 'hex');
  return calcule.length === attendu.length && crypto.timingSafeEqual(calcule, attendu);
}

/** Vérifie si un mot de passe proposé correspond à une entrée dans un historique de hachages récents. */
export function verifierHistoriqueMotDePasse(propose: string, historique: string[]): boolean {
  if (!Array.isArray(historique)) return false;
  return historique.some((h) => typeof h === 'string' && verifierMotDePasse(propose, h));
}

/** Ajoute un hash dans l'historique et conserve au maximum les 5 plus récents. */
export function ajouterHistoriqueMotDePasse(hache: string, historique: string[] = []): string[] {
  const clean = Array.isArray(historique) ? historique.filter((h) => h !== hache) : [];
  return [hache, ...clean].slice(0, 5);
}

export type DonneesAdmin = Record<string, unknown> & {
  updatedAt?: string;
  versions?: Record<string, string>;
};

const CHEMIN_REPLI = path.join(process.cwd(), '.netlify', 'blobs-dev', 'konate-data.json');

export type EspaceKV = {
  get: (cle: string) => Promise<string | null>;
  put: (cle: string, valeur: string) => Promise<void>;
};

/** Binding KV injecté par les handlers d'API (locals.runtime.env.DONNEES_KV). */
let kvCourant: EspaceKV | null = null;

/**
 * Initialise le stockage depuis un binding KV externe. À appeler au début de
 * chaque handler d'API. Sans binding (astro dev dans Node) → repli fichier.
 */
export function initStockageKV(kv: unknown): void {
  const e = kv as EspaceKV | null | undefined;
  kvCourant = e && typeof e.get === 'function' && typeof e.put === 'function' ? e : null;
}

/** Graine des données par défaut (première mise en ligne / premier accès). */
function donneesParDefaut(): DonneesAdmin {
  return {
    [CLES.PRODUCTS]: DEFAULT_PRODUCTS,
    [CLES.ORDERS]: DEFAULT_ORDERS,
    [CLES.DELIVERIES]: DEFAULT_DELIVERIES,
    [CLES.CUSTOMERS]: DEFAULT_CUSTOMERS,
    [CLES.SUPPLIERS]: DEFAULT_SUPPLIERS,
    [CLES.STOCK_MOVEMENTS]: DEFAULT_STOCK_MOVEMENTS,
    [CLES.AUDIT_LOGS]: DEFAULT_AUDIT_LOGS,
    [CLES.NOTIFS_READ_AT]: 0,
    [CLES.PROFILE]: {
      nom: 'Aliou Konaté',
      role: 'Fondateur & Gérant Principal',
      email: 'admin@konate-service.ml',
      telephone: site.telephone,
      boutiqueNom: site.nom,
      orangeMoney: site.orangeMoney,
      adresse: site.adresse,
      horaires: site.horaires
    },
    [CLES.EMPLOYEES]: [
      {
        id: 'emp-1',
        nom: 'Employé de la boutique',
        email: 'employe@konate-service.ml',
        actif: true,
        restrictions: ['sauvegarde', 'depenses', 'profil']
      }
    ],
    [CLES.EMPLOYEES_PASSWORDS]: { 'emp-1': hacherMotDePasse(MOT_DE_PASSE_EMPLOYE_DEFAUT) },
    [CLES.ADMIN_PASSWORD]: hacherMotDePasse(MOT_DE_PASSE_DEFAUT),
    [CLES.DEPENSES]: [],
    [CLES.COMMANDES_CLIENTES]: []
  };
}

/** Garantit que la liste des produits est dédoublonnée et contient bien tous les 36 articles par défaut. */
function garantirTousProduits(d: DonneesAdmin): boolean {
  let modifie = false;
  if (!Array.isArray(d[CLES.PRODUCTS])) {
    d[CLES.PRODUCTS] = DEFAULT_PRODUCTS;
    return true;
  }
  const existants = d[CLES.PRODUCTS] as any[];

  // 1. Dédoublonnage par id, nom normalisé et anciens slugs obsolètes
  const vusId = new Set<string>();
  const vusNom = new Set<string>();
  const dedupliques: any[] = [];

  for (const p of existants) {
    if (!p) continue;
    // Éliminer les slugs obsolètes redondants connus
    if (p.slug === 'banc-de-musculation-plat' || p.slug === 'whey-proteine-2-kg') {
      modifie = true;
      continue;
    }
    const nomNorm = String(p.nom || '').trim().toLowerCase();
    if (vusId.has(p.id) || (nomNorm && vusNom.has(nomNorm))) {
      modifie = true;
      continue;
    }
    vusId.add(p.id);
    if (nomNorm) vusNom.add(nomNorm);
    dedupliques.push(p);
  }

  // 2. Ajout des articles par défaut manquants (sans doublon)
  const slugsExistants = new Set(dedupliques.map((p) => p.slug).filter(Boolean));
  for (const prodDefaut of DEFAULT_PRODUCTS) {
    const nomNorm = prodDefaut.nom.trim().toLowerCase();
    if (!vusId.has(prodDefaut.id) && !vusNom.has(nomNorm) && !slugsExistants.has(prodDefaut.slug)) {
      dedupliques.push(prodDefaut);
      vusId.add(prodDefaut.id);
      vusNom.add(nomNorm);
      slugsExistants.add(prodDefaut.slug);
      modifie = true;
    }
  }

  if (modifie || dedupliques.length !== existants.length) {
    d[CLES.PRODUCTS] = dedupliques;
    return true;
  }
  return false;
}

/**
 * Migration sécurité : hache automatiquement tout mot de passe encore stocké
 * en clair (admin + employés). Retourne true si une écriture est nécessaire.
 * Aucune perte : le clair existant est vérifié tel quel jusqu'à sa première
 * re-hachage, ce qui rend la transition invisible pour les utilisateurs.
 */
function migrerMotsDePasse(d: DonneesAdmin): boolean {
  let modifie = false;
  const adminPwd = d[CLES.ADMIN_PASSWORD];
  if (!adminPwd || typeof adminPwd !== 'string') {
    d[CLES.ADMIN_PASSWORD] = hacherMotDePasse(MOT_DE_PASSE_DEFAUT);
    modifie = true;
  } else if (!estHache(adminPwd)) {
    d[CLES.ADMIN_PASSWORD] = hacherMotDePasse(adminPwd);
    modifie = true;
  }
  const pwdMap = d[CLES.EMPLOYEES_PASSWORDS];
  if (pwdMap && typeof pwdMap === 'object') {
    for (const [id, valeur] of Object.entries(pwdMap as Record<string, unknown>)) {
      if (typeof valeur === 'string' && valeur && !estHache(valeur)) {
        (pwdMap as Record<string, string>)[id] = hacherMotDePasse(valeur);
        modifie = true;
      }
    }
  } else {
    d[CLES.EMPLOYEES_PASSWORDS] = { 'emp-1': hacherMotDePasse(MOT_DE_PASSE_EMPLOYE_DEFAUT) };
    modifie = true;
  }
  // Ancien stockage mono-employé (pré-v3)
  const ancienMdp = d[CLES.EMPLOYE_PASSWORD];
  if (typeof ancienMdp === 'string' && ancienMdp && !estHache(ancienMdp)) {
    d[CLES.EMPLOYE_PASSWORD] = hacherMotDePasse(ancienMdp);
    modifie = true;
  }
  return modifie;
}

/** Lit l'intégralité des données partagées (seed auto si vide + auto-complétion à 36 produits). */
export async function lireDonnees(): Promise<DonneesAdmin> {
  // 1. Essai de lecture depuis la base de données PostgreSQL (Neon) si configurée
  try {
    const dbDonnees = await getDbValue<DonneesAdmin>('donnees');
    if (dbDonnees && typeof dbDonnees === 'object') {
      initialiserVersions(dbDonnees);
      const modifs = garantirTousProduits(dbDonnees);
      const mdpMigres = migrerMotsDePasse(dbDonnees);
      if (modifs || mdpMigres) {
        await setDbValue('donnees', dbDonnees);
      }
      return dbDonnees;
    }
  } catch (e) {
    console.error('[server-data] Erreur lecture Postgres Neon :', e);
  }

  const kv = kvCourant;
  if (kv) {
    try {
      const brut = await kv.get('donnees');
      const d = brut ? (JSON.parse(brut) as DonneesAdmin) : null;
      if (d && typeof d === 'object') {
        initialiserVersions(d);
        const modifs = garantirTousProduits(d);
        const mdpMigres = migrerMotsDePasse(d);
        if (modifs || mdpMigres) {
          await kv.put('donnees', JSON.stringify(d));
        }
        return d;
      }
      const defaut = donneesParDefaut();
      initialiserVersions(defaut);
      await kv.put('donnees', JSON.stringify(defaut));
      return defaut;
    } catch (e) {
      console.error('[server-data] Erreur lecture KV, repli fichier :', e);
    }
  }
  // Repli dev : fichier JSON local
  try {
    if (fs.existsSync(CHEMIN_REPLI)) {
      const donnees = JSON.parse(fs.readFileSync(CHEMIN_REPLI, 'utf-8')) as DonneesAdmin;
      initialiserVersions(donnees);
      const modifs = garantirTousProduits(donnees);
      const mdpMigres = migrerMotsDePasse(donnees);
      if (modifs || mdpMigres) {
        fs.writeFileSync(CHEMIN_REPLI, JSON.stringify(donnees, null, 2), 'utf-8');
      }
      return donnees;
    }
  } catch (e) {
    console.error('[server-data] Erreur lecture repli fichier :', e);
  }
  return donneesParDefaut();
}

/**
 * Versions par clé : chaque clé modifiée porte sa date de dernière écriture.
 * C'est ce qui permet la fusion par clé : un admin A qui pousse ses modifications
 * n'écrase plus les clés qu'un admin B a changées entre-temps.
 */
function initialiserVersions(d: DonneesAdmin): void {
  if (!d.versions || typeof d.versions !== 'object') d.versions = {};
  const ref = d.updatedAt || new Date().toISOString();
  const v = d.versions as Record<string, string>;
  for (const cle of Object.values(CLES)) {
    if (!v[cle]) v[cle] = ref;
  }
}

/**
 * Écrit les données partagées.
 *  - sans `clesModifiees` : remplacement complet (import/restauration) ;
 *  - avec `clesModifiees` : FUSION PAR CLÉ — seules les clés listées sont
 *    remplacées, les autres gardent les valeurs et versions du serveur.
 *    Ainsi deux admins qui éditent des données différentes en même temps
 *    ne s'écrasent plus mutuellement.
 */
export async function ecrireDonnees(d: DonneesAdmin, clesModifiees?: string[]): Promise<void> {
  const maintenant = new Date().toISOString();
  initialiserVersions(d);

  /* Sémantique des clés modifiées :
   *  · undefined          → remplacement complet (import/restauration) : le d
   *                         fourni devient la référence, les clés absentes sont vidées.
   *  · []                  → « rien n'a changé localement » : appelant internes
   *                         (l'API /api/admin/data court-circuite ce cas et n'écrit rien).
   *  · ['cle', …]          → fusion par clé : seules les clés listées remplacent
   *                         la valeur serveur, les autres sont conservées.
   */
  if (clesModifiees && clesModifiees.length > 0) {
    // Lecture-modification-écriture : on fusionne avec ce que le serveur a déjà.
    // · Seules les clés listées changent ; les autres gardent la valeur serveur
    //   (fusion par clé).
    // · clesModifiees === undefined (remplacement complet import/restauration)
    //   : le d fourni EST la référence — aucune fusion ici, sinon toutes les
    //   mutations du d (commande visiteur, restauration…) seraient écrasées
    //   par les valeurs serveur précédentes.
    const actuelles = await lireDonnees();
    const dVersions = (d.versions ??= {}) as Record<string, string>;
    const actuellesVersions = (actuelles.versions ?? {}) as Record<string, string>;
    for (const cle of Object.values(CLES)) {
      if (!clesModifiees.includes(cle)) {
        d[cle] = actuelles[cle]; // la clé non modifiée garde la valeur serveur
        dVersions[cle] = actuellesVersions[cle] ?? actuelles.updatedAt ?? maintenant;
      }
    }
  }
  d.updatedAt = maintenant;
  const vFinal = (d.versions ??= {}) as Record<string, string>;
  for (const cle of clesModifiees ?? Object.values(CLES)) {
    vFinal[cle] = maintenant;
  }
  // Défense en profondeur : aucun mot de passe en clair ne doit atterrir dans Blobs.
  // Si un client (sync cloud, restauration de sauvegarde…) envoie une valeur claire,
  // elle est hachée avant l'écriture — la vérification reste valide après.
  migrerMotsDePasse(d);

  // 1. Sauvegarde dans PostgreSQL (Neon) si configuré
  try {
    const saved = await setDbValue('donnees', d);
    if (saved) {
      // Également écrire dans le repli fichier en local si possible pour debug hors-ligne
      try {
        fs.mkdirSync(path.dirname(CHEMIN_REPLI), { recursive: true });
        fs.writeFileSync(CHEMIN_REPLI, JSON.stringify(d, null, 2), 'utf-8');
      } catch (_) {}
      return;
    }
  } catch (e) {
    console.error('[server-data] Erreur ecriture Postgres Neon, fallback...', e);
  }

  const kv = kvCourant;
  if (kv) {
    await kv.put('donnees', JSON.stringify(d));
    return;
  }
  fs.mkdirSync(path.dirname(CHEMIN_REPLI), { recursive: true });
  fs.writeFileSync(CHEMIN_REPLI, JSON.stringify(d, null, 2), 'utf-8');
}

/* ─────────────────────── Session admin (cookie signé) ─────────────────────── */

const NOM_COOKIE = 'konate_admin_session';
const DUREE_SESSION_MS = 8 * 60 * 60 * 1000; // 8 h, comme la session locale actuelle

function secret(): string {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s && (process.env.NODE_ENV === 'production' || process.env.VERCEL)) {
    console.warn('[SECURITY WARNING] ADMIN_SESSION_SECRET n\'est pas configuré. Veuillez définir cette variable dans Vercel.');
  }
  return s || 'konate-dev-secret-local';
}

function signer(payload: string): string {
  return crypto.createHmac('sha256', secret()).update(payload).digest('hex');
}

/** Crée un jeton de session valable 8 h avec signature intégrale : `<expiration>:<role>:<id>.<signature HMAC>`. */
export function creerJeton(role: 'proprietaire' | 'employe' = 'proprietaire', idEmploye: string = ''): string {
  const expiration = String(Date.now() + DUREE_SESSION_MS);
  const payload = `${expiration}:${role}:${idEmploye}`;
  return `${payload}.${signer(payload)}`;
}

/** Vérifie la signature et la validité temporelle d'un jeton. */
export function jetonValide(jeton: string | undefined): boolean {
  if (!jeton) return false;
  const lastDot = jeton.lastIndexOf('.');
  if (lastDot === -1) return false;
  const payload = jeton.slice(0, lastDot);
  const signature = jeton.slice(lastDot + 1);

  if (payload.includes(':')) {
    const [expiration, role] = payload.split(':');
    if (!expiration || !role || !signature) return false;
    const attendu = signer(payload);
    try {
      if (!crypto.timingSafeEqual(Buffer.from(signature, 'hex'), Buffer.from(attendu, 'hex'))) return false;
    } catch {
      return false;
    }
    return Number(expiration) > Date.now();
  }

  // Rétrocompatibilité pour les anciennes sessions propriétaires
  const [expiration] = jeton.split('.');
  if (!expiration || !signature) return false;
  const attendu = signer(expiration);
  try {
    if (!crypto.timingSafeEqual(Buffer.from(signature, 'hex'), Buffer.from(attendu, 'hex'))) return false;
  } catch {
    return false;
  }
  return Number(expiration) > Date.now();
}

/**
 * Rôle porté par le jeton : « proprietaire » ou « employe »
 */
export function roleDepuisJeton(jeton: string | undefined): 'proprietaire' | 'employe' {
  if (!jeton) return 'proprietaire';
  if (jeton.includes(':')) {
    const lastDot = jeton.lastIndexOf('.');
    const payload = lastDot !== -1 ? jeton.slice(0, lastDot) : jeton;
    const [, role] = payload.split(':');
    return role === 'employe' ? 'employe' : 'proprietaire';
  }
  const parts = jeton.split('.');
  return parts.includes('emplo') ? 'employe' : 'proprietaire';
}

/** Extrait l'ID de l'employé depuis le jeton (null si c'est un propriétaire). */
export function idEmployeDepuisJeton(jeton: string | undefined): string | null {
  if (!jeton) return null;
  if (jeton.includes(':')) {
    const lastDot = jeton.lastIndexOf('.');
    const payload = lastDot !== -1 ? jeton.slice(0, lastDot) : jeton;
    const [, role, id] = payload.split(':');
    return role === 'employe' && id ? id : null;
  }
  const parts = jeton.split('.');
  const idx = parts.indexOf('emplo');
  if (idx === -1) return null;
  return parts[idx + 1] ?? null;
}

export const nomCookieSession = NOM_COOKIE;

export function optionsCookie() {
  return {
    path: '/',
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production' || !!process.env.CONTEXT,
    maxAge: DUREE_SESSION_MS / 1000
  };
}

/** Extrait le jeton de session depuis l'en-tête Cookie d'une requête. */
export function jetonDepuisEnTete(request: Request): string | undefined {
  const brut = request.headers.get('cookie') || '';
  for (const morceau of brut.split(';')) {
    const [k, ...v] = morceau.trim().split('=');
    if (k === NOM_COOKIE) return decodeURIComponent(v.join('='));
  }
  return undefined;
}
