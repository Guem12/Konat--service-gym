/**
 * GET /api/profil — route PUBLIQUE : renvoie les coordonnées publiques de la boutique
 * (nom, adresse, horaires, téléphone, Orange Money) depuis la base de données serveur.
 */
export const prerender = false;

import type { APIRoute } from 'astro';
import { lireDonnees, initStockageKV, CLES } from '../../lib/server-data';

export const GET: APIRoute = async ({ locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  const donnees = await lireDonnees();
  const profil = (donnees[CLES.PROFILE] as Record<string, unknown> | undefined) ?? {};

  return new Response(
    JSON.stringify({
      ok: true,
      profil: {
        boutiqueNom: profil.boutiqueNom ?? null,
        adresse: profil.adresse ?? null,
        horaires: profil.horaires ?? null,
        telephone: profil.telephone ?? null,
        orangeMoney: profil.orangeMoney ?? null,
      }
    }),
    {
      status: 200,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-cache, no-store, must-revalidate'
      }
    }
  );
};
