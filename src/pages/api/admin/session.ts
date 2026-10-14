/**
 * GET /api/admin/session — renvoie le rôle porté par le cookie de session :
 *  { ok: true, authentifie: true, role: 'proprietaire' | 'employe' }
 * Utilisé par le garde client pour un filtrage infalsifiable par le localStorage.
 */
export const prerender = false;

import type { APIRoute } from 'astro';
import { jetonDepuisEnTete, jetonValide, roleDepuisJeton, idEmployeDepuisJeton, lireDonnees, initStockageKV, CLES } from '../../../lib/server-data';

export const GET: APIRoute = async ({ request, locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  const jeton = jetonDepuisEnTete(request);
  if (!jetonValide(jeton)) {
    return new Response(JSON.stringify({ ok: false, authentifie: false }), {
      status: 401,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
    });
  }
  const role = roleDepuisJeton(jeton);
  const empId = idEmployeDepuisJeton(jeton);
  const donnees = await lireDonnees();
  const profileAdmin = (donnees[CLES.PROFILE] as { nom?: string; email?: string }) || {};

  let restrictions: string[] = [];
  let userProfile: { nom: string; email: string; empId?: string } = {
    nom: profileAdmin.nom || 'Aliou Konaté',
    email: profileAdmin.email || 'admin@konate-service.ml'
  };

  if (role === 'employe') {
    type EmpEntry = { id: string; nom?: string; email?: string; restrictions?: string[]; actif?: boolean };
    const employees = (donnees[CLES.EMPLOYEES] as EmpEntry[] | undefined) ?? [];

    // Cherche l'employé par ID (depuis le jeton), sinon migration : cherche dans l'ancien profil unique
    let employe: EmpEntry | undefined;
    if (empId) {
      employe = employees.find((e) => e.id === empId);
    }
    if (!employe && employees.length > 0) {
      employe = employees[0];
    }
    if (!employe) {
      // Compat ancien profil
      const ancien = donnees[CLES.EMPLOYE_PROFILE] as EmpEntry | undefined;
      employe = ancien ?? { id: 'emp-1', nom: 'Employé de la boutique', email: 'employe@konate-service.ml', restrictions: ['sauvegarde', 'depenses', 'profil'] };
    }

    restrictions = employe.restrictions ?? ['sauvegarde', 'depenses', 'profil'];
    userProfile = {
      nom: employe.nom || 'Employé de la boutique',
      email: employe.email || 'employe@konate-service.ml',
      empId: employe.id
    };
  }

  return new Response(JSON.stringify({
    ok: true,
    authentifie: true,
    role,
    userProfile,
    restrictions
  }), {
    status: 200,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
};
