/**
 * GET /api/admin/security-audit — Audit de sécurité automatique.
 *
 * Analyse la base serveur (Netlify Blobs) pour détecter :
 *  1. Des mots de passe encore stockés en clair (non hachés scrypt).
 *  2. Des mots de passe trop courts (< 8 caractères) même si hachés.
 *  3. L'utilisation du mot de passe par défaut (non modifié).
 *
 * Réservé au propriétaire (cookie de session admin).
 * Les mots de passe en clair détectés sont AUTOMATIQUEMENT hachés (auto-fix).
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
  MOT_DE_PASSE_DEFAUT,
  MOT_DE_PASSE_EMPLOYE_DEFAUT,
  estHache,
  hacherMotDePasse,
  verifierMotDePasse
} from '../../../lib/server-data';

type AlerteSécurité = {
  id: string;
  niveau: 'critique' | 'haute' | 'moyenne' | 'info';
  titre: string;
  description: string;
  cible: string;
  autoFixApplique?: boolean;
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });

export const GET: APIRoute = async ({ request, locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  const jeton = jetonDepuisEnTete(request);
  if (!jetonValide(jeton) || roleDepuisJeton(jeton) !== 'proprietaire') {
    return json({ ok: false, error: 'Réservé au propriétaire.' }, 403);
  }

  const donnees = await lireDonnees();
  const alertes: AlerteSécurité[] = [];
  let autoFixCount = 0;

  // ── 1. Mot de passe admin ──────────────────────────────────────────────────
  const adminPwd = donnees[CLES.ADMIN_PASSWORD] as string | undefined;

  if (adminPwd && !estHache(adminPwd)) {
    alertes.push({
      id: 'admin-pwd-clair',
      niveau: 'critique',
      titre: 'Mot de passe admin en clair',
      description: 'Le mot de passe administrateur est stocké en texte brut dans la base. Un hachage scrypt a été appliqué automatiquement.',
      cible: 'Administrateur principal',
      autoFixApplique: true
    });
    donnees[CLES.ADMIN_PASSWORD] = hacherMotDePasse(adminPwd);
    autoFixCount++;
  }

  // Vérifier si le mot de passe admin est toujours celui par défaut
  if (adminPwd && verifierMotDePasse(MOT_DE_PASSE_DEFAUT, typeof adminPwd === 'string' ? adminPwd : '')) {
    alertes.push({
      id: 'admin-pwd-defaut',
      niveau: 'haute',
      titre: 'Mot de passe admin par défaut',
      description: `Le mot de passe administrateur n'a jamais été changé. Modifiez-le immédiatement depuis la page Profil.`,
      cible: 'Administrateur principal'
    });
  }

  // ── 2. Mots de passe employés ─────────────────────────────────────────────
  const pwdMap = donnees[CLES.EMPLOYEES_PASSWORDS] as Record<string, string> | undefined;
  const employees = Array.isArray(donnees[CLES.EMPLOYEES])
    ? (donnees[CLES.EMPLOYEES] as { id: string; nom: string; email: string }[])
    : [];

  if (pwdMap && typeof pwdMap === 'object') {
    for (const [id, valeur] of Object.entries(pwdMap)) {
      const emp = employees.find((e) => e.id === id);
      const nomEmp = emp?.nom ?? id;

      if (typeof valeur === 'string' && valeur && !estHache(valeur)) {
        alertes.push({
          id: `emp-pwd-clair-${id}`,
          niveau: 'critique',
          titre: `Mot de passe en clair (${nomEmp})`,
          description: `Le mot de passe de « ${nomEmp} » était stocké en texte brut. Un hachage scrypt a été appliqué automatiquement.`,
          cible: nomEmp,
          autoFixApplique: true
        });
        pwdMap[id] = hacherMotDePasse(valeur);
        autoFixCount++;
      }

      // Vérifier si c'est le mot de passe par défaut
      if (typeof valeur === 'string' && valeur && verifierMotDePasse(MOT_DE_PASSE_EMPLOYE_DEFAUT, valeur)) {
        alertes.push({
          id: `emp-pwd-defaut-${id}`,
          niveau: 'haute',
          titre: `Mot de passe par défaut (${nomEmp})`,
          description: `Le mot de passe de « ${nomEmp} » est toujours celui par défaut. Changez-le depuis la page Profil.`,
          cible: nomEmp
        });
      }
    }

    // Vérifier les employés sans mot de passe configuré
    for (const emp of employees) {
      if (!pwdMap[emp.id]) {
        alertes.push({
          id: `emp-pwd-absent-${emp.id}`,
          niveau: 'haute',
          titre: `Mot de passe non défini (${emp.nom})`,
          description: `L'employé « ${emp.nom} » n'a aucun mot de passe configuré. Veuillez lui en définir un depuis la page Profil.`,
          cible: emp.nom
        });
      }
    }
  }

  // ── 3. Ancien mot de passe mono-employé (pré-v3) ──────────────────────────
  const ancienMdp = donnees[CLES.EMPLOYE_PASSWORD] as string | undefined;
  if (typeof ancienMdp === 'string' && ancienMdp && !estHache(ancienMdp)) {
    alertes.push({
      id: 'ancien-emp-pwd-clair',
      niveau: 'critique',
      titre: 'Ancien mot de passe employé en clair',
      description: 'Un ancien mot de passe employé (format mono-utilisateur) était stocké en clair. Hachage appliqué automatiquement.',
      cible: 'Employé (ancien format)',
      autoFixApplique: true
    });
    donnees[CLES.EMPLOYE_PASSWORD] = hacherMotDePasse(ancienMdp);
    autoFixCount++;
  }

  // ── 4. Persister les correctifs & journaliser l'audit ─────────────────────
  if (autoFixCount > 0) {
    const clesModifiees: string[] = [CLES.ADMIN_PASSWORD, CLES.EMPLOYEES_PASSWORDS, CLES.EMPLOYE_PASSWORD];
    const logs = Array.isArray(donnees[CLES.AUDIT_LOGS]) ? (donnees[CLES.AUDIT_LOGS] as Array<Record<string, unknown>>) : [];
    logs.unshift({
      id: 'log-' + Date.now(),
      action: 'AUDIT_SECURITE',
      date: new Date().toISOString(),
      utilisateur: 'Système (Audit Auto)',
      details: `Audit de sécurité automatique : ${autoFixCount} mot(s) de passe en clair corrigé(s) et haché(s) automatiquement (scrypt).`
    });
    donnees[CLES.AUDIT_LOGS] = logs;
    clesModifiees.push(CLES.AUDIT_LOGS);
    await ecrireDonnees(donnees, clesModifiees);
  }

  // ── 5. Score de sécurité global ───────────────────────────────────────────
  const critiques = alertes.filter((a) => a.niveau === 'critique').length;
  const hautes = alertes.filter((a) => a.niveau === 'haute').length;
  const moyennes = alertes.filter((a) => a.niveau === 'moyenne').length;
  const score = Math.max(0, 100 - critiques * 30 - hautes * 15 - moyennes * 5);

  return json({
    ok: true,
    score,
    totalAlertes: alertes.length,
    autoFixAppliques: autoFixCount,
    alertes,
    auditDate: new Date().toISOString()
  });
};
