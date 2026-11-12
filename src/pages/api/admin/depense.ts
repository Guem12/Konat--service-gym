export const prerender = false;

import type { APIRoute } from 'astro';
import { lireDonnees, ecrireDonnees, CLES } from '../../../lib/server-data';

/** GET → renvoie la liste des dépenses depuis le stockage serveur */
export const GET: APIRoute = async () => {
  const donnees = await lireDonnees();
  const depenses = donnees[CLES.DEPENSES] ?? [];
  return new Response(JSON.stringify(depenses), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

/** POST → remplace la liste des dépenses avec le tableau reçu */
export const POST: APIRoute = async ({ request }) => {
  const depenses = await request.json();
  const donnees = await lireDonnees();
  donnees[CLES.DEPENSES] = depenses;
  await ecrireDonnees(donnees, [CLES.DEPENSES]);
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
