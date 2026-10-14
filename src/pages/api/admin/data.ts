/**
 * GET  /api/admin/data — renvoie toutes les données partagées + versions par clé.
 * PUT  /api/admin/data — écrit avec FUSION PAR CLÉ : le client envoie
 *      { data, dirtyKeys? }. Seules les clés « sales » (modifiées localement)
 *      remplacent le serveur ; les autres gardent la valeur d'un éventuel
 *      autre admin qui aurait écrit entre-temps. Sans dirtyKeys → remplacement
 *      complet (import/restauration).
 * Protégé par le cookie de session admin signé (voir server-data.ts).
 *
 * RESTRICTION PAR RÔLE (côté serveur, infalsifiable) :
 *  - Un employé ne PEUT PAS lire les clés réservées au propriétaire
 *    (profil admin, mot de passe, employés, sauvegarde brute…).
 *  - Un employé ne PEUT PAS écrire ces mêmes clés (y compris via un
 *    remplacement complet type import/restauration).
 */
export const prerender = false;

import type { APIRoute } from 'astro';
import {
  initStockageKV,
  lireDonnees,
  ecrireDonnees,
  jetonDepuisEnTete,
  jetonValide,
  roleDepuisJeton,
  CLES,
} from '../../../lib/server-data';

const json = (body: unknown, statut: number) =>
  new Response(JSON.stringify(body), {
    status: statut,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });

const nonAutorise = () =>
  json({ ok: false, error: 'Session admin absente ou expirée.' }, 401);

/** Clés strictement réservées au propriétaire — jamais envoyées à un employé. */
const CLES_RESERVEES = new Set<string>([
  CLES.PROFILE,
  CLES.ADMIN_PASSWORD,
  CLES.ADMIN_PASSWORD_HISTORY,
  CLES.EMPLOYE_PASSWORD,
  CLES.EMPLOYE_PROFILE,
  CLES.EMPLOYEES,
  CLES.EMPLOYEES_PASSWORDS,
  CLES.EMPLOYEES_PASSWORD_HISTORY,
]);

export const GET: APIRoute = async ({ request, locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  const jeton = jetonDepuisEnTete(request);
  if (!jetonValide(jeton)) return nonAutorise();
  const donnees = await lireDonnees();
  if (roleDepuisJeton(jeton) === 'employe') {
    // L'employé ne voit pas les clés réservées (profil, mots de passe, employés).
    const filtrées: Record<string, unknown> = {};
    for (const [cle, valeur] of Object.entries(donnees)) {
      if (!CLES_RESERVEES.has(cle)) filtrées[cle] = valeur;
    }
    const versions: Record<string, string> = donnees.versions ?? {};
    const versionsFiltrees: Record<string, string> = {};
    for (const [cle, valeur] of Object.entries(versions)) {
      if (!CLES_RESERVEES.has(cle)) versionsFiltrees[cle] = valeur;
    }
    return json({ ok: true, data: filtrées, versions: versionsFiltrees }, 200);
  }
  return json({ ok: true, data: donnees, versions: donnees.versions ?? {} }, 200);
};

export const PUT: APIRoute = async ({ request, locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  const jeton = jetonDepuisEnTete(request);
  if (!jetonValide(jeton)) return nonAutorise();
  const role = roleDepuisJeton(jeton);
  let corps: { data?: Record<string, unknown>; dirtyKeys?: string[] };
  try {
    corps = await request.json();
  } catch {
    return json({ ok: false, error: 'JSON invalide.' }, 400);
  }
  if (!corps?.data || typeof corps.data !== 'object') {
    return json({ ok: false, error: 'Charge utile « data » manquante.' }, 400);
  }
  // On ne persiste que les clés connues — jamais de champs arbitraires.
  const CLES_CONNUES = new Set(Object.values(CLES));
  const propre: Record<string, unknown> = {};
  for (const [cle, valeur] of Object.entries(corps.data)) {
    if (CLES_CONNUES.has(cle)) propre[cle] = valeur;
  }
  const clesModifiees = Array.isArray(corps.dirtyKeys)
    ? corps.dirtyKeys.filter((k) => CLES_CONNUES.has(k))
    : undefined; // absent → remplacement complet (import/restauration)

  // « dirtyKeys: [] » = « rien n'a changé localement » : aucun intérêt à écrire,
  // et un tel PUT ne DOIT PAS écraser la base (le snapshot du client est incomplet).
  if (clesModifiees !== undefined && clesModifiees.length === 0) {
    return json({ ok: true, noChange: true, updatedAt: (await lireDonnees()).updatedAt }, 200);
  }

  if (role === 'employe') {
    // Un employé ne peut pas toucher les clés réservées — via dirtyKeys
    // NI via un remplacement complet « import/restauration ».
    const demandees = new Set([...(clesModifiees ?? Object.keys(propre))]);
    const interdites = [...demandees].filter((cle) => CLES_RESERVEES.has(cle));
    if (interdites.length > 0) {
      return json(
        { ok: false, error: 'Action réservée au propriétaire.', clesInterdites: interdites },
        403
      );
    }
  }

  await ecrireDonnees(propre, clesModifiees);
  const maj = await lireDonnees();
  return json({ ok: true, updatedAt: maj.updatedAt, versions: maj.versions ?? {} }, 200);
};
