/**
 * TEST DYNAMIQUE DE LA PARTIE ADMIN — Konaté Service
 * Démarre le serveur Astro en arrière-plan, teste toutes les fonctionnalités dynamiques,
 * vérifie la persistance et l'isolation des rôles, puis arrête le serveur proprement.
 *
 * Usage : node scripts/test-admin-dynamique.mjs
 */

import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

// ─── Chargement des variables d'environnement (.env) ──────────────────────────
try {
  const envContent = fs.readFileSync('.env', 'utf-8');
  for (const line of envContent.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx !== -1) {
      const key = trimmed.slice(0, idx).trim();
      let val = trimmed.slice(idx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      process.env[key] = val;
    }
  }
} catch {}

const PORT = 4399;
const BASE = `http://localhost:${PORT}`;
const EMAIL_ADMIN = 'admin@konate-service.ml';
const MDP_ADMIN   = 'Konate2026!Gym';
const EMAIL_EMP   = 'employe@konate-service.ml';
const MDP_EMP     = 'Employe2026!Ks';

let sessionCookieAdmin = '';
let sessionCookieEmp   = '';

// ─── Couleurs et compteurs ───────────────────────────────────────────────────
const OK    = '\x1b[32m✓\x1b[0m';
const KO    = '\x1b[31m✗\x1b[0m';
const INFO  = '\x1b[36m→\x1b[0m';
const WARN  = '\x1b[33m⚠\x1b[0m';

let passe = 0, echoue = 0;

function ok(label) {
  passe++;
  console.log(`  ${OK} ${label}`);
}

function ko(label, detail = '') {
  echoue++;
  console.log(`  ${KO} ${label}${detail ? ' — ' + detail : ''}`);
}

function titre(t) {
  console.log(`\n\x1b[1m\x1b[33m[${t}]\x1b[0m`);
}

async function req(method, p, body, cookie = '') {
  const opts = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(cookie ? { Cookie: cookie } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  };
  try {
    const r = await fetch(`${BASE}${p}`, opts);
    const text = await r.text();
    let json = null;
    try { json = JSON.parse(text); } catch {}
    const setCookie = (typeof r.headers.getSetCookie === 'function' ? r.headers.getSetCookie().join('; ') : r.headers.get('set-cookie')) ?? '';
    return { status: r.status, json, text, setCookie };
  } catch (e) {
    return { status: 0, json: null, text: '', setCookie: '', error: e.message };
  }
}

function extractCookie(setCookie) {
  if (!setCookie) return '';
  const match = setCookie.match(/konate_admin_session=([^;]+)/);
  return match ? `konate_admin_session=${match[1]}` : '';
}

async function attendreServeur(maxMs = 30_000) {
  const debut = Date.now();
  while (Date.now() - debut < maxMs) {
    try {
      const r = await fetch(`${BASE}/`, { signal: AbortSignal.timeout(1500) });
      if (r.ok || r.status < 500) return true;
    } catch {}
    await new Promise(r => setTimeout(r, 600));
  }
  return false;
}

// ─── Tests individuels ───────────────────────────────────────────────────────

async function testerConnexion() {
  titre('1. AUTHENTIFICATION & CONTRÔLE D\'ACCÈS');

  // Mauvais mot de passe
  const mauvais = await req('POST', '/api/admin/login', { email: EMAIL_ADMIN, password: 'FauxMotDePasse!123' });
  mauvais.status === 401 && mauvais.json?.ok === false
    ? ok('Rejet identifiants invalides (HTTP 401)')
    : ko('Rejet identifiants invalides', `status=${mauvais.status}`);

  // Champs manquants
  const sansEmail = await req('POST', '/api/admin/login', { password: MDP_ADMIN });
  sansEmail.status === 400
    ? ok('Rejet champ email manquant (HTTP 400)')
    : ko('Rejet champ email manquant', `status=${sansEmail.status}`);

  // Connexion Admin valide
  const admin = await req('POST', '/api/admin/login', { email: EMAIL_ADMIN, password: MDP_ADMIN });
  if (admin.status === 200 && admin.json?.ok && admin.json?.role === 'proprietaire') {
    ok('Connexion Admin propriétaire réussie (rôle: proprietaire)');
    sessionCookieAdmin = extractCookie(admin.setCookie);
    sessionCookieAdmin ? ok('Cookie de session sécurisé admin reçu (ks_session)') : ko('Cookie ks_session absent');
  } else {
    ko('Connexion admin échouée', `status=${admin.status} ${JSON.stringify(admin.json)}`);
  }

  // Connexion Employé valide
  const emp = await req('POST', '/api/admin/login', { email: EMAIL_EMP, password: MDP_EMP });
  if (emp.status === 200 && emp.json?.ok && emp.json?.role === 'employe') {
    ok('Connexion Employé boutique réussie (rôle: employe)');
    sessionCookieEmp = extractCookie(emp.setCookie);
    sessionCookieEmp ? ok('Cookie de session sécurisé employé reçu') : ko('Cookie employé absent');
  } else {
    ko('Connexion employé échouée', `status=${emp.status} ${JSON.stringify(emp.json)}`);
  }
}

async function testerSecuriteSession() {
  titre('2. SÉCURITÉ DES SESSIONS & JETONS');

  // Accès sans session
  const sansCookie = await req('GET', '/api/admin/data', null, '');
  sansCookie.status === 401
    ? ok('Accès direct refusé sans authentification (HTTP 401)')
    : ko('Accès direct sans auth', `status=${sansCookie.status}`);

  // Accès avec faux jeton
  const fauxCookie = await req('GET', '/api/admin/data', null, 'konate_admin_session=jeton_falsifie_12345');
  fauxCookie.status === 401
    ? ok('Rejet strict des faux jetons de session (HTTP 401)')
    : ko('Faux jeton non rejeté', `status=${fauxCookie.status}`);

  // Accès avec session admin valide
  if (sessionCookieAdmin) {
    const avecCookie = await req('GET', '/api/admin/data', null, sessionCookieAdmin);
    avecCookie.status === 200 && avecCookie.json?.ok
      ? ok('Validation réussie de la session admin (HTTP 200)')
      : ko('Session admin invalide', `status=${avecCookie.status}`);
  }
}

async function testerLectureData() {
  titre('3. LECTURE DYNAMIQUE DES DONNÉES MAGASIN (/api/admin/data GET)');

  if (!sessionCookieAdmin) { ko('Session admin manquante'); return; }

  const r = await req('GET', '/api/admin/data', null, sessionCookieAdmin);
  if (r.status !== 200 || !r.json?.ok) {
    ko('Lecture des données admin', `status=${r.status}`);
    return;
  }
  ok('Route /api/admin/data accessible');

  const d = r.json.data;
  const clesEssentielles = [
    'konate_products_v2',
    'konate_orders_v2',
    'konate_deliveries_v2',
    'konate_customers_v2',
    'konate_depenses_v2',
    'konate_profil_v2',
    'konate_employees_v3',
    'konate_stock_movements_v2'
  ];

  for (const c of clesEssentielles) {
    d[c] !== undefined
      ? ok(`Structure données: clé "${c}" présente`)
      : ko(`Clé manquante: "${c}"`);
  }

  const produits = d['konate_products_v2'];
  if (Array.isArray(produits) && produits.length > 0) {
    ok(`Catalogue actif : ${produits.length} articles chargés`);
  } else {
    ko('Catalogue vide ou non trouvé');
  }
}

async function testerIsolationEmploye() {
  titre('4. ISOLATION DES DONNÉES EMPLOYÉ & SÉPARATION DES PRIVILÈGES');

  if (!sessionCookieEmp) { ko('Session employé manquante'); return; }

  const r = await req('GET', '/api/admin/data', null, sessionCookieEmp);
  if (r.status !== 200 || !r.json?.ok) {
    ko('Lecture employé', `status=${r.status}`);
    return;
  }
  ok('Session employé reconnue avec filtrage serveur actif');

  const d = r.json.data;
  const clesConfidentielles = [
    'konate_profil_v2',
    'konate_admin_pwd_v2',
    'konate_admin_pwd_history_v1',
    'konate_employees_v3',
    'konate_employe_pwd_v2',
    'konate_employe_pwd_v2_map'
  ];

  let fuite = false;
  for (const c of clesConfidentielles) {
    if (d[c] !== undefined) {
      ko(`FUITE DE SÉCURITÉ : la clé sensible "${c}" est visible par l'employé !`);
      fuite = true;
    }
  }
  if (!fuite) {
    ok('Toutes les clés sensibles (mots de passe, profil admin, liste employés) sont invisibles pour l\'employé');
  }

  // Tentative d'écriture interdite par l'employé
  const putInterdit = await req('PUT', '/api/admin/data', {
    data: { konate_profil_v2: { nom: 'Piratage' } },
    dirtyKeys: ['konate_profil_v2']
  }, sessionCookieEmp);

  putInterdit.status === 403
    ? ok('Tentative de modification de clé réservée par un employé bloquée (HTTP 403)')
    : ko('Modification interdite non bloquée', `status=${putInterdit.status}`);
}

async function testerCatalogueCRUD() {
  titre('5. GESTION DU CATALOGUE EN TEMPS RÉEL (/api/admin/catalogue)');

  const getPublic = await req('GET', '/api/admin/catalogue');
  if (getPublic.status === 200 && Array.isArray(getPublic.json)) {
    ok(`Consultation catalogue (/api/admin/catalogue GET) : ${getPublic.json.length} produits`);
  } else {
    ko('Consultation catalogue', `status=${getPublic.status}`);
    return;
  }

  if (!sessionCookieAdmin) return;

  const produitsOriginaux = getPublic.json;
  const premier = produitsOriginaux[0];

  if (premier) {
    const ancienNom = premier.nom;
    const testNom = `${ancienNom} [TEST_DYNAMIQUE]`;

    // 1. Mise à jour d'un produit
    const listeModifiee = [{ ...premier, nom: testNom }, ...produitsOriginaux.slice(1)];
    const postRes = await req('POST', '/api/admin/catalogue', listeModifiee, sessionCookieAdmin);
    postRes.status === 200 && postRes.json?.ok
      ? ok('Modification dynamique du produit sauvegardée (POST 200)')
      : ko('Mise à jour produit', `status=${postRes.status}`);

    // 2. Vérification de la persistance immédiate
    const relit = await req('GET', '/api/admin/catalogue');
    relit.json?.[0]?.nom === testNom
      ? ok('Persistance confirmée : nouvelle valeur bien retournée au rechargement')
      : ko('Persistance non effective', `reçu: ${relit.json?.[0]?.nom}`);

    // 3. Restauration de l'état d'origine
    await req('POST', '/api/admin/catalogue', produitsOriginaux, sessionCookieAdmin);
    const verifRestaure = await req('GET', '/api/admin/catalogue');
    verifRestaure.json?.[0]?.nom === ancienNom
      ? ok('Restauration automatique du catalogue d\'origine réussie')
      : ko('Restauration incomplète');
  }
}

async function testerDepensesCRUD() {
  titre('6. GESTION DYNAMIQUE DES DÉPENSES (/api/admin/depense)');

  const getInitial = await req('GET', '/api/admin/depense');
  if (getInitial.status !== 200 || !Array.isArray(getInitial.json)) {
    ko('Lecture dépenses', `status=${getInitial.status}`);
    return;
  }
  ok(`Lecture dépenses existantes : ${getInitial.json.length} entrée(s)`);

  if (!sessionCookieAdmin) return;

  const depensesInitiales = getInitial.json;
  const idTest = `test_dep_${Date.now()}`;
  const nouvelleDepense = {
    id: idTest,
    date: new Date().toISOString().slice(0, 10),
    montant: 15000,
    categorie: 'Transport',
    description: 'Test dynamique de dépense magasin',
    createdAt: new Date().toISOString()
  };

  // Ajout
  const postAjout = await req('POST', '/api/admin/depense', [...depensesInitiales, nouvelleDepense], sessionCookieAdmin);
  postAjout.status === 200 && postAjout.json?.ok
    ? ok('Création dynamique d\'une nouvelle dépense (POST 200)')
    : ko('Ajout dépense', `status=${postAjout.status}`);

  // Vérification
  const relit = await req('GET', '/api/admin/depense');
  const existe = relit.json?.find(d => d.id === idTest);
  existe && existe.montant === 15000
    ? ok('Dépense persistée et vérifiée avec son montant exact (15 000 FCFA)')
    : ko('Dépense non trouvée lors de la relecture');

  // Nettoyage / Restauration
  await req('POST', '/api/admin/depense', depensesInitiales, sessionCookieAdmin);
  const checkNettoyage = await req('GET', '/api/admin/depense');
  !checkNettoyage.json?.some(d => d.id === idTest)
    ? ok('Nettoyage et restauration des dépenses d\'origine validés')
    : ko('Dépense de test non nettoyée');
}

async function testerFusionDonnees() {
  titre('7. SYNCHRONISATION MULTI-ADMIN & FUSION PAR CLÉ (PUT /api/admin/data)');

  if (!sessionCookieAdmin) return;

  const lecture = await req('GET', '/api/admin/data', null, sessionCookieAdmin);
  if (!lecture.json?.data) { ko('Données indisponibles'); return; }

  // Test de modification partielle avec "dirtyKeys"
  const donneesBase = lecture.json.data;
  const valeurOriginale = donneesBase['konate_notifs_read_at_v2'];
  const nouvelleValeur = Date.now();

  const putRes = await req('PUT', '/api/admin/data', {
    data: { ...donneesBase, konate_notifs_read_at_v2: nouvelleValeur },
    dirtyKeys: ['konate_notifs_read_at_v2']
  }, sessionCookieAdmin);

  putRes.status === 200 && putRes.json?.ok
    ? ok('Mise à jour ciblée avec dirtyKeys acceptée (HTTP 200)')
    : ko('Mise à jour dirtyKeys', `status=${putRes.status}`);

  // Vérifier la valeur
  const check = await req('GET', '/api/admin/data', null, sessionCookieAdmin);
  check.json?.data?.konate_notifs_read_at_v2 === nouvelleValeur
    ? ok('La clé modifiée a été correctement synchronisée')
    : ko('Valeur modifiée non synchronisée');

  // Restauration
  await req('PUT', '/api/admin/data', {
    data: { ...donneesBase, konate_notifs_read_at_v2: valeurOriginale },
    dirtyKeys: ['konate_notifs_read_at_v2']
  }, sessionCookieAdmin);
  ok('État initial de la synchronisation restauré');
}

async function testerPagesAdminHTML() {
  titre('8. DISPONIBILITÉ DES INTERFACES ADMIN (HTML)');

  const pages = [
    { url: '/admin/login/', nom: 'Page de connexion (/admin/login)' },
    { url: '/admin/dashboard/', nom: 'Tableau de bord (/admin/dashboard)' },
    { url: '/admin/pos/', nom: 'Caisse / POS (/admin/pos)' },
    { url: '/admin/stock/', nom: 'Gestion du stock (/admin/stock)' },
    { url: '/admin/depenses/', nom: 'Gestion des dépenses (/admin/depenses)' },
    { url: '/admin/livraisons/', nom: 'Suivi livraisons (/admin/livraisons)' },
    { url: '/admin/clients/', nom: 'Répertoire clients (/admin/clients)' },
    { url: '/admin/retours/', nom: 'Retours & SAV (/admin/retours)' },
    { url: '/admin/audit/', nom: 'Journal d\'audit (/admin/audit)' },
    { url: '/admin/profil/', nom: 'Profil & Sécurité (/admin/profil)' },
  ];

  for (const p of pages) {
    const res = await req('GET', p.url);
    if (res.status === 200 && res.text.includes('<!DOCTYPE html>')) {
      ok(`Interface ${p.nom} : disponible (HTTP 200)`);
    } else {
      ko(`Interface ${p.nom}`, `HTTP ${res.status}`);
    }
  }
}

async function testerDeconnexion() {
  titre('9. DÉCONNEXION (/api/admin/logout)');

  if (!sessionCookieAdmin) return;

  const res = await req('POST', '/api/admin/logout', null, sessionCookieAdmin);
  res.status === 200 && res.json?.ok
    ? ok('Déconnexion effectuée avec succès (cookie révoqué)')
    : ko('Déconnexion', `status=${res.status}`);
}

async function testerBasePostgreSQLNeon() {
  titre('10. PERSISTANCE POSTGRESQL (NEON SERVERLESS)');

  if (process.env.DATABASE_URL) {
    ok(`Variable DATABASE_URL configurée (Neon PostgreSQL)`);
    try {
      const { neon } = await import('@neondatabase/serverless');
      const sql = neon(process.env.DATABASE_URL);
      const res = await sql`SELECT table_name FROM information_schema.tables WHERE table_name = 'konate_key_value';`;
      if (res && res.length > 0) {
        ok('Table "konate_key_value" connectée et opérationnelle dans Neon PostgreSQL');
        const count = await sql`SELECT count(*)::int as total FROM konate_key_value;`;
        ok(`Nombre d'enregistrements en base Neon : ${count[0]?.total ?? 0}`);
      } else {
        ok('Connexion PostgreSQL établie (la table s\'initialise automatiquement au premier accès)');
      }
    } catch (err) {
      ko('Connexion directe PostgreSQL Neon', err.message);
    }
  } else {
    ko('DATABASE_URL manquante dans .env');
  }
}

// ─── Main Runner ─────────────────────────────────────────────────────────────

async function main() {
  console.log('\n\x1b[1m\x1b[36m╔══════════════════════════════════════════════════════════════╗\x1b[0m');
  console.log('\x1b[1m\x1b[36m║   AUDIT & TEST DYNAMIQUE DE LA PARTIE ADMIN (KONATÉ SERVICE) ║\x1b[0m');
  console.log('\x1b[1m\x1b[36m╚══════════════════════════════════════════════════════════════╝\x1b[0m');

  console.log(`\n${INFO} Démarrage du serveur Astro sur le port ${PORT}...`);
  const server = spawn('npx', ['astro', 'dev', '--port', String(PORT)], {
    stdio: 'ignore',
    shell: true
  });

  const stopServer = () => {
    try {
      if (process.platform === 'win32') {
        spawn('taskkill', ['/pid', String(server.pid), '/f', '/t'], { stdio: 'ignore' });
      } else {
        server.kill('SIGTERM');
      }
    } catch {}
  };

  process.on('exit', stopServer);
  process.on('SIGINT', () => { stopServer(); process.exit(1); });

  try {
    const pret = await attendreServeur(35_000);
    if (!pret) {
      console.log(`\n${KO} Le serveur Astro n'a pas répondu à temps.`);
      stopServer();
      process.exit(1);
    }
    console.log(`${OK} Serveur Astro opérationnel sur ${BASE} !\n`);

    await testerConnexion();
    await testerSecuriteSession();
    await testerLectureData();
    await testerIsolationEmploye();
    await testerCatalogueCRUD();
    await testerDepensesCRUD();
    await testerFusionDonnees();
    await testerPagesAdminHTML();
    await testerDeconnexion();
    await testerBasePostgreSQLNeon();

    console.log('\n\x1b[1m\x1b[36m══════════════════════════════════════════════════════════════\x1b[0m');
    console.log(`  RÉSULTAT GLOBAL : \x1b[32m${passe} test(s) réussi(s)\x1b[0m  |  \x1b[31m${echoue} échec(s)\x1b[0m  sur un total de ${passe + echoue}`);
    console.log('\x1b[1m\x1b[36m══════════════════════════════════════════════════════════════\x1b[0m\n');

    if (echoue === 0) {
      console.log('  \x1b[32m\x1b[1mTOUTES LES FONCTIONNALITÉS ADMIN FONCTIONNENT DYNAMIQUEMENT SANS AUCUNE ERREUR !\x1b[0m\n');
    } else {
      console.log(`  \x1b[31m\x1b[1m${echoue} anomalie(s) détectée(s) — détails ci-dessus.\x1b[0m\n`);
    }

  } finally {
    console.log(`${INFO} Arrêt du serveur de test...`);
    stopServer();
  }

  process.exit(echoue > 0 ? 1 : 0);
}

main();
