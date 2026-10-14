/**
 * /api/admin/employees — CRUD des comptes employés (persisté dans Netlify Blobs).
 *
 * GET  → liste des employés (sans mots de passe)
 * POST → ajouter ou mettre à jour un employé  { action: 'upsert', employee: {...}, password?: string }
 * POST → supprimer un employé                  { action: 'delete', id: string }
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
  MOT_DE_PASSE_EMPLOYE_DEFAUT,
  hacherMotDePasse,
  verifierMotDePasse,
  verifierHistoriqueMotDePasse,
  ajouterHistoriqueMotDePasse
} from '../../../lib/server-data';

type EmpEntry = { id: string; nom: string; email: string; actif: boolean; restrictions: string[] };

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });

/** Vérifie que le cookie appartient bien au propriétaire. */
function assertProprietaire(request: Request): boolean {
  const jeton = jetonDepuisEnTete(request);
  return jetonValide(jeton) && roleDepuisJeton(jeton) === 'proprietaire';
}

export const GET: APIRoute = async ({ request, locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  if (!assertProprietaire(request)) return json({ ok: false, error: 'Non autorisé.' }, 403);
  const donnees = await lireDonnees();
  const employees = ((donnees[CLES.EMPLOYEES] as EmpEntry[] | undefined) ?? []).map(({ id, nom, email, actif, restrictions }) => ({ id, nom, email, actif, restrictions }));
  return json({ ok: true, employees });
};

export const POST: APIRoute = async ({ request, locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  if (!assertProprietaire(request)) return json({ ok: false, error: 'Non autorisé.' }, 403);

  let body: { action?: string; employee?: Partial<EmpEntry>; password?: string; id?: string };
  try { body = await request.json(); } catch { return json({ ok: false, error: 'Corps invalide.' }, 400); }

  const donnees = await lireDonnees();
  let employees: EmpEntry[] = (donnees[CLES.EMPLOYEES] as EmpEntry[] | undefined) ?? [];
  let pwdMap: Record<string, string> = (donnees[CLES.EMPLOYEES_PASSWORDS] as Record<string, string> | undefined) ?? {};
  let historyMap: Record<string, string[]> = (donnees[CLES.EMPLOYEES_PASSWORD_HISTORY] as Record<string, string[]> | undefined) ?? {};

  if (body.action === 'upsert') {
    const emp = body.employee;
    if (!emp?.nom || !emp?.email) return json({ ok: false, error: 'Nom et email obligatoires.' }, 400);

    // Vérifier unicité email (sauf pour la mise à jour de l'employé lui-même)
    const emailNorm = emp.email.trim().toLowerCase();
    const doublon = employees.find((e) => e.email.toLowerCase() === emailNorm && e.id !== emp.id);
    if (doublon) return json({ ok: false, error: `L'adresse email ${emp.email} est déjà utilisée par un autre employé.` }, 409);

    if (emp.id && employees.find((e) => e.id === emp.id)) {
      // Mise à jour
      employees = employees.map((e) =>
        e.id === emp.id
          ? { ...e, nom: emp.nom!, email: emp.email!, actif: emp.actif ?? e.actif, restrictions: emp.restrictions ?? e.restrictions }
          : e
      );
      if (body.password) {
        if (body.password.length < 8) return json({ ok: false, error: 'Mot de passe trop court (8 caractères minimum).' }, 400);
        if (!/[A-Z]/.test(body.password)) return json({ ok: false, error: 'Le mot de passe doit contenir au moins une majuscule.' }, 400);
        if (!/[0-9]/.test(body.password)) return json({ ok: false, error: 'Le mot de passe doit contenir au moins un chiffre.' }, 400);
        if (!/[^A-Za-z0-9]/.test(body.password)) return json({ ok: false, error: 'Le mot de passe doit contenir au moins un caractère spécial.' }, 400);

        // Vérification de l'historique des mots de passe (5 derniers)
        const histo = historyMap[emp.id] ?? [];
        const mdpActuel = pwdMap[emp.id];
        if (mdpActuel && verifierMotDePasse(body.password, mdpActuel)) {
          return json({ ok: false, error: 'Le nouveau mot de passe doit être différent du mot de passe actuel.' }, 400);
        }
        if (verifierHistoriqueMotDePasse(body.password, histo)) {
          return json({ ok: false, error: 'Ce mot de passe a déjà été utilisé récemment. Choisissez un mot de passe différent (historique des 5 derniers).' }, 400);
        }

        const hache = hacherMotDePasse(body.password);
        pwdMap[emp.id] = hache;
        historyMap[emp.id] = ajouterHistoriqueMotDePasse(hache, histo);
      }
    } else {
      // Création
      const newId = 'emp-' + Date.now();
      const mdpInitial = body.password || MOT_DE_PASSE_EMPLOYE_DEFAUT;
      if (mdpInitial.length < 8) return json({ ok: false, error: 'Mot de passe trop court (8 caractères minimum).' }, 400);
      if (!/[A-Z]/.test(mdpInitial)) return json({ ok: false, error: 'Le mot de passe doit contenir au moins une majuscule.' }, 400);
      if (!/[0-9]/.test(mdpInitial)) return json({ ok: false, error: 'Le mot de passe doit contenir au moins un chiffre.' }, 400);
      if (!/[^A-Za-z0-9]/.test(mdpInitial)) return json({ ok: false, error: 'Le mot de passe doit contenir au moins un caractère spécial.' }, 400);
      employees.push({ id: newId, nom: emp.nom!, email: emp.email!, actif: emp.actif ?? true, restrictions: emp.restrictions ?? ['sauvegarde', 'depenses', 'profil'] });
      const hache = hacherMotDePasse(mdpInitial);
      pwdMap[newId] = hache;
      historyMap[newId] = [hache];
    }

    await ecrireDonnees(
      { [CLES.EMPLOYEES]: employees, [CLES.EMPLOYEES_PASSWORDS]: pwdMap, [CLES.EMPLOYEES_PASSWORD_HISTORY]: historyMap },
      [CLES.EMPLOYEES, CLES.EMPLOYEES_PASSWORDS, CLES.EMPLOYEES_PASSWORD_HISTORY]
    );
    return json({ ok: true, employees });
  }

  if (body.action === 'delete') {
    if (!body.id) return json({ ok: false, error: 'ID requis.' }, 400);
    employees = employees.filter((e) => e.id !== body.id);
    delete pwdMap[body.id!];
    delete historyMap[body.id!];
    await ecrireDonnees(
      { [CLES.EMPLOYEES]: employees, [CLES.EMPLOYEES_PASSWORDS]: pwdMap, [CLES.EMPLOYEES_PASSWORD_HISTORY]: historyMap },
      [CLES.EMPLOYEES, CLES.EMPLOYEES_PASSWORDS, CLES.EMPLOYEES_PASSWORD_HISTORY]
    );
    return json({ ok: true, employees });
  }

  return json({ ok: false, error: 'Action inconnue.' }, 400);
};
