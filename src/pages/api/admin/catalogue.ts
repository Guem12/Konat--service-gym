export const prerender = false;

import type { APIRoute } from 'astro';
import { lireDonnees, ecrireDonnees, CLES } from '../../../lib/server-data';

/** GET → renvoie le catalogue (produits) depuis le stockage serveur */
export const GET: APIRoute = async () => {
  const donnees = await lireDonnees();
  const produits = donnees[CLES.PRODUCTS] ?? [];
  return new Response(JSON.stringify(produits), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

/** POST → remplace le catalogue avec le tableau de produits reçu */
export const POST: APIRoute = async ({ request }) => {
  const produits = await request.json();
  const donnees = await lireDonnees();
  donnees[CLES.PRODUCTS] = produits;
  await ecrireDonnees(donnees, [CLES.PRODUCTS]);
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
