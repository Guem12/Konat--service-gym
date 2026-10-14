/**
 * POST /api/commande — route PUBLIQUE : enregistre la commande d'un visiteur
 * (page /commande/) directement dans Netlify Blobs. Le gérant la retrouve
 * dans l'admin (Commandes clients) sans dépendre du WhatsApp seul.
 */
export const prerender = false;

import type { APIRoute } from 'astro';
import { lireDonnees, ecrireDonnees, initStockageKV, CLES } from '../../lib/server-data';

const nettoyer = (s: unknown, max = 300) => String(s ?? '').replace(/[<>]/g, '').trim().slice(0, max);

const json = (body: unknown, statut: number) =>
  new Response(JSON.stringify(body), {
    status: statut,
    headers: { 'content-type': 'application/json; charset=utf-8' }
  });

export const POST: APIRoute = async ({ request, locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  let corps: {
    nom?: string; telephone?: string; quartier?: string; repere?: string;
    items?: { slug?: string; nom?: string; prix?: number; qte?: number }[];
  };
  try {
    corps = await request.json();
  } catch {
    return json({ ok: false, error: 'Requête invalide.' }, 400);
  }

  const nom = nettoyer(corps.nom, 120);
  const telephone = nettoyer(corps.telephone, 40);
  const items = Array.isArray(corps.items) ? corps.items : [];
  const itemsPropres = items
    .map((it) => ({
      variantId: nettoyer(it.slug, 120),
      produitNom: nettoyer(it.nom, 200),
      variantNom: '',
      quantite: Math.max(1, Math.min(999, Math.floor(Number(it.qte) || 0))),
      prixVente: Math.max(0, Number(it.prix) || 0),
      prixAchat: 0
    }))
    .filter((it) => it.produitNom && it.quantite > 0);

  if (!nom) return json({ ok: false, error: 'Le nom est obligatoire.' }, 400);
  if (itemsPropres.length === 0) return json({ ok: false, error: 'Le panier est vide.' }, 400);

  const donnees = await lireDonnees();
  const liste = Array.isArray(donnees[CLES.COMMANDES_CLIENTES]) ? donnees[CLES.COMMANDES_CLIENTES] : [];
  liste.unshift({
    id: `cc-web-${Date.now()}`,
    date: new Date().toISOString(),
    nomClient: nom,
    telephoneClient: telephone,
    quartier: nettoyer(corps.quartier, 120) || undefined,
    canal: 'whatsapp',
    mode: 'livraison',
    items: itemsPropres,
    notes: nettoyer(corps.repere, 200) ? `Point de repère : ${nettoyer(corps.repere)}` : undefined,
    statut: 'recue'
  });
  donnees[CLES.COMMANDES_CLIENTES] = liste.slice(0, 500);
  await ecrireDonnees(donnees);

  return json({ ok: true });
};
