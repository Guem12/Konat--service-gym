/**
 * GET /api/catalogue — route PUBLIQUE : renvoie le catalogue à jour depuis
 * Netlify Blobs. Les pages vitrine (accueil, catalogue, fiches produits)
 * l'utilisent pour afficher les prix/disponibilités réels, pas le gel du build.
 */
export const prerender = false;

import type { APIRoute } from 'astro';
import { lireDonnees, initStockageKV, CLES } from '../../lib/server-data';

export const GET: APIRoute = async ({ locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  const donnees = await lireDonnees();
  const produits = Array.isArray(donnees[CLES.PRODUCTS]) ? donnees[CLES.PRODUCTS] : [];
  return new Response(
    JSON.stringify({ ok: true, products: produits, updatedAt: donnees.updatedAt ?? null }),
    {
      status: 200,
      headers: {
        'content-type': 'application/json; charset=utf-8',
        // Les pages publiques restent indexables : cache court côté CDN/navigateur.
        'cache-control': 'public, max-age=60'
      }
    }
  );
};
