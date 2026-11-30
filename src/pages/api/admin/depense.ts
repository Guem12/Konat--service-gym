export const prerender = false;

import type { APIRoute } from 'astro';
import {
  initStockageKV,
  lireDonnees,
  ecrireDonnees,
  jetonDepuisEnTete,
  jetonValide,
  roleDepuisJeton,
  CLES
} from '../../../lib/server-data';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });

function estProprietaire(request: Request): boolean {
  const jeton = jetonDepuisEnTete(request);
  return jetonValide(jeton) && roleDepuisJeton(jeton) === 'proprietaire';
}

/** GET → renvoie la liste des dépenses depuis la base serveur */
export const GET: APIRoute = async ({ request, locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  if (!estProprietaire(request)) return json({ ok: false, error: 'Non autorisé.' }, 403);
  const donnees = await lireDonnees();
  const depenses = donnees[CLES.DEPENSES] ?? [];
  return json(depenses, 200);
};

/** POST → remplace la liste des dépenses avec le tableau reçu */
export const POST: APIRoute = async ({ request, locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  if (!estProprietaire(request)) return json({ ok: false, error: 'Non autorisé.' }, 403);
  let depenses: unknown;
  try {
    depenses = await request.json();
  } catch {
    return json({ ok: false, error: 'JSON invalide.' }, 400);
  }
  if (!Array.isArray(depenses)) {
    return json({ ok: false, error: 'Un tableau de dépenses est attendu.' }, 400);
  }
  const donnees = await lireDonnees();
  donnees[CLES.DEPENSES] = depenses;
  await ecrireDonnees(donnees, [CLES.DEPENSES]);
  return json({ ok: true }, 200);
};
