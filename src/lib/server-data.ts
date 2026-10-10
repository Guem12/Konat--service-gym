/**
 * MODULE SERVEUR — source de vérité partagée sur Netlify Blobs.
 *
 * Ce module ne tourne QUE côté serveur (routes /api/**, fonctions Netlify).
 * Il remplace le localStorage comme stockage partagé entre tous les navigateurs :
 *  - En production (Netlify) : données dans Netlify Blobs (store « konate-data »),
 *    créé automatiquement au premier accès, inclus dans le plan gratuit.
 *  - En local (astro dev / tests) : repli sur un fichier JSON (.netlify/blobs-dev/)
 *    pour pouvoir tout tester sans le CLI Netlify.
 *
 * La sécurité admin (adresse email + mot de passe) est validée ICI, côté serveur,
 * avec un cookie de session signé (HMAC).
 */
import { getStore } from '@netlify/blobs';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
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
  COMMANDES_CLIENTES: 'konate_commandes_clientes_v2'
} as const;

export const MOT_DE_PASSE_DEFAUT = 'Konate2026!Gym';
export const MOT_DE_PASSE_EMPLOYE_DEFAUT = 'Employe2026!Ks';

export type DonneesAdmin = Record<string, unknown> & { updatedAt?: string };

const CHEMIN_REPLI = path.join(process.cwd(), '.netlify', 'blobs-dev', 'konate-data.json');

/** Store Blobs si l'environnement Netlify est présent, sinon null (repli fichier). */
function storeBlobs() {
  try {
    return getStore({ name: 'konate-data', consistency: 'strong' });
  } catch {
    return null; // pas d'environnement Blobs (astro dev local) → repli fichier
  }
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
    [CLES.EMPLOYEES_PASSWORDS]: { 'emp-1': MOT_DE_PASSE_EMPLOYE_DEFAUT },
    [CLES.ADMIN_PASSWORD]: MOT_DE_PASSE_DEFAUT,
    [CLES.DEPENSES]: [],
    [CLES.COMMANDES_CLIENTES]: []
  };
}

/** Garantit que la liste des produits contient bien tous les 36 articles par défaut. */
function garantirTousProduits(d: DonneesAdmin): boolean {
  let modifie = false;
  if (!Array.isArray(d[CLES.PRODUCTS])) {
    d[CLES.PRODUCTS] = DEFAULT_PRODUCTS;
    return true;
  }
  const existants = d[CLES.PRODUCTS] as { id: string; slug: string }[];
  const slugsExistants = new Set(existants.map((p) => p.slug || p.id));
  for (const prodDefaut of DEFAULT_PRODUCTS) {
    if (!slugsExistants.has(prodDefaut.slug) && !slugsExistants.has(prodDefaut.id)) {
      existants.push(prodDefaut);
      slugsExistants.add(prodDefaut.slug);
      modifie = true;
    }
  }
  return modifie;
}

/** Lit l'intégralité des données partagées (seed auto si vide + auto-complétion à 36 produits). */
export async function lireDonnees(): Promise<DonneesAdmin> {
  const store = storeBlobs();
  if (store) {
    try {
      const brut = await store.get('donnees', { type: 'json' });
      if (brut && typeof brut === 'object') {
        const d = brut as DonneesAdmin;
        initialiserVersions(d);
        if (garantirTousProduits(d)) {
          await store.setJSON('donnees', d);
        }
        return d;
      }
      const defaut = donneesParDefaut();
      initialiserVersions(defaut);
      await store.setJSON('donnees', defaut);
      return defaut;
    } catch (e) {
      console.error('[server-data] Erreur lecture Blobs, repli fichier :', e);
    }
  }
  // Repli dev : fichier JSON local
  try {
    if (fs.existsSync(CHEMIN_REPLI)) {
      const donnees = JSON.parse(fs.readFileSync(CHEMIN_REPLI, 'utf-8')) as DonneesAdmin;
      initialiserVersions(donnees);
      if (garantirTousProduits(donnees)) {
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
  for (const cle of Object.values(CLES)) {
    if (!d.versions[cle]) d.versions[cle] = ref;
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
  if (clesModifiees && clesModifiees.length > 0) {
    // Lecture-modification-écriture : on fusionne avec ce que le serveur a déjà.
    const actuelles = await lireDonnees();
    for (const cle of Object.values(CLES)) {
      if (!clesModifiees.includes(cle)) {
        d[cle] = actuelles[cle]; // la clé non modifiée garde la valeur serveur
        if (d.versions) d.versions[cle] = actuelles.versions?.[cle] ?? actuelles.updatedAt ?? maintenant;
      }
    }
  }
  d.updatedAt = maintenant;
  for (const cle of clesModifiees ?? Object.values(CLES)) {
    if (d.versions) d.versions[cle] = maintenant;
  }
  const store = storeBlobs();
  if (store) {
    await store.setJSON('donnees', d);
    return;
  }
  fs.mkdirSync(path.dirname(CHEMIN_REPLI), { recursive: true });
  fs.writeFileSync(CHEMIN_REPLI, JSON.stringify(d, null, 2), 'utf-8');
}

/* ─────────────────────── Session admin (cookie signé) ─────────────────────── */

const NOM_COOKIE = 'konate_admin_session';
const DUREE_SESSION_MS = 8 * 60 * 60 * 1000; // 8 h, comme la session locale actuelle

function secret(): string {
  return process.env.ADMIN_SESSION_SECRET || 'konate-dev-secret-local';
}

function signer(payload: string): string {
  return crypto.createHmac('sha256', secret()).update(payload).digest('hex');
}

/** Crée un jeton de session valable 8 h : `<expiration>.<signature HMAC>`. */
export function creerJeton(): string {
  const expiration = String(Date.now() + DUREE_SESSION_MS);
  return `${expiration}.${signer(expiration)}`;
}

/** Vérifie la signature et la validité temporelle d'un jeton. */
export function jetonValide(jeton: string | undefined): boolean {
  if (!jeton) return false;
  const [expiration, signature] = jeton.split('.');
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
 * Rôle porté par le jeton : « proprietaire » (accès complet) ou « employe »
 * (membre de la boutique autorisé à gérer l'admin, avec restrictions).
 * Nouveau format : `<token>.emplo.<id>` | ancien : `<token>.emplo`
 */
export function roleDepuisJeton(jeton: string | undefined): 'proprietaire' | 'employe' {
  if (!jeton) return 'proprietaire';
  const parts = jeton.split('.');
  return parts.includes('emplo') ? 'employe' : 'proprietaire';
}

/** Extrait l'ID de l'employé depuis le jeton (null si c'est un propriétaire). */
export function idEmployeDepuisJeton(jeton: string | undefined): string | null {
  if (!jeton) return null;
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
