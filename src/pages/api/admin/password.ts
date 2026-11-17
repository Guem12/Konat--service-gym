/**
 * POST /api/admin/password — Modification sécurisée et synchrone du mot de passe propriétaire (Admin).
 * Enregistre le hash scrypt directement dans PostgreSQL (Neon) et met à jour l'historique des 5 derniers mots de passe.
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
  hacherMotDePasse,
  verifierMotDePasse,
  ajouterHistoriqueMotDePasse,
  CLES,
} from '../../../lib/server-data';

const json = (body: unknown, statut: number) =>
  new Response(JSON.stringify(body), {
    status: statut,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });

function validerPolitique(pwd: string): string | null {
  if (pwd.length < 8) return 'Le mot de passe doit contenir au moins 8 caractères.';
  if (!/[A-Z]/.test(pwd)) return 'Le mot de passe doit contenir au moins une lettre majuscule.';
  if (!/[a-z]/.test(pwd)) return 'Le mot de passe doit contenir au moins une lettre minuscule.';
  if (!/[0-9]/.test(pwd)) return 'Le mot de passe doit contenir au moins un chiffre.';
  if (!/[^A-Za-z0-9]/.test(pwd)) return 'Le mot de passe doit contenir au moins un caractère spécial (!@#$…).';
  return null;
}

export const POST: APIRoute = async ({ request, locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);

  const jeton = jetonDepuisEnTete(request);
  if (!jetonValide(jeton)) {
    return json({ ok: false, error: 'Session admin expirée ou invalide. Veuillez vous reconnecter.' }, 401);
  }

  const role = roleDepuisJeton(jeton);
  if (role !== 'proprietaire') {
    return json({ ok: false, error: 'Seul le propriétaire principal peut modifier ce mot de passe.' }, 403);
  }

  let body: { nouveauMotDePasse?: string; motDePasseActuel?: string };
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Format JSON invalide.' }, 400);
  }

  const nouveau = String(body.nouveauMotDePasse ?? '').trim();
  if (!nouveau) {
    return json({ ok: false, error: 'Le nouveau mot de passe est obligatoire.' }, 400);
  }

  const erreurPolitique = validerPolitique(nouveau);
  if (erreurPolitique) {
    return json({ ok: false, error: erreurPolitique }, 400);
  }

  const donnees = await lireDonnees();
  const mdpActuelServeur = String(donnees[CLES.ADMIN_PASSWORD] ?? '');

  // Vérification obligatoire de l'ancien mot de passe
  const actuel = String(body.motDePasseActuel ?? '').trim();
  if (!actuel) {
    return json({ ok: false, error: 'Le mot de passe actuel est obligatoire.' }, 400);
  }
  if (!verifierMotDePasse(actuel, mdpActuelServeur)) {
    return json({ ok: false, error: 'Le mot de passe actuel est incorrect.' }, 400);
  }

  // Vérification de l'historique des mots de passe
  const historique = Array.isArray(donnees[CLES.ADMIN_PASSWORD_HISTORY])
    ? (donnees[CLES.ADMIN_PASSWORD_HISTORY] as string[])
    : [];

  if (verifierMotDePasse(nouveau, mdpActuelServeur)) {
    return json({ ok: false, error: 'Le nouveau mot de passe doit être différent du mot de passe actuel.' }, 400);
  }

  for (const ancienHash of historique) {
    if (verifierMotDePasse(nouveau, ancienHash)) {
      return json({ ok: false, error: 'Ce mot de passe a déjà été utilisé récemment (historique des 5 derniers).' }, 400);
    }
  }

  // Hachage et mise à jour
  const nouveauHash = hacherMotDePasse(nouveau);
  const nouvelHistorique = ajouterHistoriqueMotDePasse(nouveauHash, historique);

  await ecrireDonnees(
    {
      [CLES.ADMIN_PASSWORD]: nouveauHash,
      [CLES.ADMIN_PASSWORD_HISTORY]: nouvelHistorique
    },
    [CLES.ADMIN_PASSWORD, CLES.ADMIN_PASSWORD_HISTORY]
  );

  return json({
    ok: true,
    message: 'Mot de passe administrateur modifié avec succès.',
    hash: nouveauHash
  }, 200);
};
