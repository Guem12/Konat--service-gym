/**
 * GET  /api/admin/data — renvoie toutes les données partagées + versions par clé.
 * PUT  /api/admin/data — écrit avec FUSION PAR CLÉ : le client envoie
 *      { data, dirtyKeys? }. Seules les clés « sales » (modifiées localement)
 *      remplacent le serveur ; les autres gardent la valeur d'un éventuel
 *      autre admin qui aurait écrit entre-temps. Sans dirtyKeys → remplacement
 *      complet (import/restauration).
 * Protégé par le cookie de session admin signé (voir server-data.ts).
 */
export const prerender = false;

import type { APIRoute } from 'astro';
import { lireDonnees, ecrireDonnees, jetonDepuisEnTete, jetonValide, CLES } from '../../../lib/server-data';

const nonAutorise = () =>
  new Response(JSON.stringify({ ok: false, error: 'Session admin absente ou expirée.' }), {
    status: 401,
    headers: { 'content-type': 'application/json; charset=utf-8' }
  });

export const GET: APIRoute = async ({ request }) => {
  if (!jetonValide(jetonDepuisEnTete(request))) return nonAutorise();
  const donnees = await lireDonnees();
  return new Response(JSON.stringify({ ok: true, data: donnees, versions: donnees.versions ?? {} }), {
    status: 200,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
};

export const PUT: APIRoute = async ({ request }) => {
  if (!jetonValide(jetonDepuisEnTete(request))) return nonAutorise();
  let corps: { data?: Record<string, unknown>; dirtyKeys?: string[] };
  try {
    corps = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'JSON invalide.' }), { status: 400 });
  }
  if (!corps?.data || typeof corps.data !== 'object') {
    return new Response(JSON.stringify({ ok: false, error: 'Charge utile « data » manquante.' }), { status: 400 });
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
  await ecrireDonnees(propre, clesModifiees);
  const maj = await lireDonnees();
  return new Response(JSON.stringify({ ok: true, updatedAt: maj.updatedAt, versions: maj.versions ?? {} }), {
    status: 200,
    headers: { 'content-type': 'application/json; charset=utf-8' }
  });
};
