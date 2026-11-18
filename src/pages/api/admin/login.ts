/**
 * POST /api/admin/login — authentification serveur (email + mot de passe).
 * Les identifiants viennent de Netlify Blobs (partagés entre navigateurs).
 * Répond un cookie de session signé (HttpOnly) valable 8 h.
 * Protection anti-brute-force : après 5 échecs un blocage croissant s'applique
 * (persistant dans Netlify Blobs — valable pour tous les attaquants et navigateurs).
 */
export const prerender = false;

import type { APIRoute } from 'astro';
import {
  initStockageKV,
  lireDonnees,
  ecrireDonnees,
  creerJeton,
  nomCookieSession,
  optionsCookie,
  CLES,
  MOT_DE_PASSE_EMPLOYE_DEFAUT,
  verifierMotDePasse
} from '../../../lib/server-data';

const json = (body: unknown, statut: number) =>
  new Response(JSON.stringify(body), {
    status: statut,
    headers: { 'content-type': 'application/json; charset=utf-8' }
  });

const normaliserEmail = (s: unknown) => String(s ?? '').trim().toLowerCase();

/* ─────────────── Protection anti-brute-force par IP (persistée sur serveur) ─────────────── */
const MAX_ESSAIS = 5;
const BLOCAGE_BASE_MS = 60_000; // 1 min au 5e échec, ×2 à chaque échec supplémentaire
const FENETRE_MS = 15 * 60_000; // les échecs datant de plus de 15 min ne comptent plus
const CLE_BRUTE = 'konate_admin_brute_ip_v2';

type InfoBruteIp = { echecs: number; dernierEchec: number; blocageJusqua: number };
type MapBrute = Record<string, InfoBruteIp>;

function lireMapBrute(donnees: Record<string, unknown>): MapBrute {
  const m = donnees[CLE_BRUTE];
  if (m && typeof m === 'object' && !Array.isArray(m)) return m as MapBrute;
  return {};
}

async function enregistrerEchecIp(ip: string, mapCourante: MapBrute): Promise<void> {
  const maintenant = Date.now();
  const courante = mapCourante[ip] || { echecs: 0, dernierEchec: 0, blocageJusqua: 0 };
  const echecs = courante.dernierEchec > 0 && maintenant - courante.dernierEchec > FENETRE_MS ? 1 : courante.echecs + 1;
  const blocage = echecs >= MAX_ESSAIS ? BLOCAGE_BASE_MS * Math.pow(2, Math.min(echecs - MAX_ESSAIS, 6)) : 0;

  const nouvelle: MapBrute = { ...mapCourante };
  for (const [k, v] of Object.entries(nouvelle)) {
    if (maintenant - v.dernierEchec > 2 * 60 * 60 * 1000) delete nouvelle[k];
  }
  nouvelle[ip] = { echecs, dernierEchec: maintenant, blocageJusqua: maintenant + blocage };
  try {
    await ecrireDonnees({ [CLE_BRUTE]: nouvelle }, [CLE_BRUTE]);
  } catch {
    /* la protection ne doit jamais faire échouer la connexion */
  }
}

async function reinitialiserIp(ip: string, mapCourante: MapBrute): Promise<void> {
  if (!mapCourante[ip]) return;
  const nouvelle = { ...mapCourante };
  delete nouvelle[ip];
  try {
    await ecrireDonnees({ [CLE_BRUTE]: nouvelle }, [CLE_BRUTE]);
  } catch {
    /* ignorer */
  }
}

export const POST: APIRoute = async ({ request, locals }) => {
  initStockageKV((locals as any).runtime?.env?.DONNEES_KV);
  let corps: { email?: string; password?: string };
  try {
    corps = await request.json();
  } catch {
    return json({ ok: false, error: 'Requête invalide.' }, 400);
  }

  const email = normaliserEmail(corps.email);
  const password = String(corps.password ?? '');
  if (!email || !password) return json({ ok: false, error: 'Adresse email et mot de passe requis.' }, 400);

  const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'inconnue';
  const donnees = await lireDonnees();
  const mapBrute = lireMapBrute(donnees);
  const etatIp = mapBrute[clientIp] || { echecs: 0, dernierEchec: 0, blocageJusqua: 0 };
  const maintenant = Date.now();

  // 1) Un blocage actif refuse toute tentative depuis cette IP spécifique
  if (etatIp.blocageJusqua > maintenant) {
    const secondes = Math.ceil((etatIp.blocageJusqua - maintenant) / 1000);
    return json({ ok: false, error: `Trop de tentatives échouées depuis cette adresse. Réessayez dans ${secondes} s.` }, 429);
  }

  // 2) Validation des identifiants — propriétaire ou l'un des employés.
  const emailProprietaire = normaliserEmail((donnees[CLES.PROFILE] as { email?: string })?.email ?? 'admin@konate-service.ml');
  const mdpProprietaire = String(donnees[CLES.ADMIN_PASSWORD] ?? '');

  // Alias admis pour le compte propriétaire pour tolérer les variantes de domaine (.ml vs .com, avec ou sans tiret)
  const aliasProprietaire = new Set([
    emailProprietaire,
    'admin@konate-service.ml',
    'admin@konateservice.ml',
    'admin@konate-service.com',
    'admin@konateservice.com'
  ]);

  const echec = async (message: string, status = 401) => {
    await enregistrerEchecIp(clientIp, mapBrute);
    return json({ ok: false, error: message }, status);
  };

  // Propriétaire ?
  if (aliasProprietaire.has(email)) {
    if (!mdpProprietaire || !verifierMotDePasse(password, mdpProprietaire)) return echec('Adresse email inconnue ou identifiants invalides.');
    // Succès propriétaire
    await reinitialiserIp(clientIp, mapBrute);
    const jeton = creerJeton('proprietaire');
    const reponse = json({ ok: true, role: 'proprietaire' }, 200);
    reponse.headers.append('set-cookie', `${nomCookieSession}=${encodeURIComponent(jeton)}; ${Object.entries(optionsCookie()).map(([k, v]) => (v === true ? k : `${k}=${v}`)).join('; ')}`);
    return reponse;
  }

  // Employé ? On cherche dans la liste ; repli sur l'ancien profil unique (v2).
  type EmpEntry = { id: string; email?: string; actif?: boolean };
  type EmpProfil = EmpEntry & { nom?: string; restrictions?: string[] };
  const listeEmployes = Array.isArray(donnees[CLES.EMPLOYEES]) ? (donnees[CLES.EMPLOYEES] as EmpEntry[]) : [];
  const profilUnique = donnees[CLES.EMPLOYE_PROFILE] as EmpProfil | undefined;
  // Migration : l'ancienne clé mot de passe unique n'est valable que pour le profil unique « emp-1 ».
  const mdpParId: Record<string, string> = {};
  const mapNouveau = donnees[CLES.EMPLOYEES_PASSWORDS] as Record<string, string> | undefined;
  if (mapNouveau && typeof mapNouveau === 'object') Object.assign(mdpParId, mapNouveau);
  const ancienMdp = donnees[CLES.EMPLOYE_PASSWORD];
  if (typeof ancienMdp === 'string' && ancienMdp && !mdpParId['emp-1'] && profilUnique) mdpParId['emp-1'] = ancienMdp;

  // Si la liste (v3) est vide mais qu'un ancien profil unique existe, on le traite comme employé emp-1.
  const employees: EmpEntry[] = listeEmployes.length > 0
    ? listeEmployes
    : profilUnique
      ? [{ id: 'emp-1', nom: profilUnique.nom, email: profilUnique.email, actif: profilUnique.actif }]
      : [];

  const employe = employees.find((e) => normaliserEmail(e.email ?? '') === email);
  if (!employe) return echec('Adresse email inconnue ou identifiants invalides.');

  if (employe.actif === false) {
    return echec('Ce compte employé a été désactivé par l\'administrateur.', 403);
  }

  // Vérification du mot de passe de cet employé spécifique.
  const mdpEmploye = String(mdpParId[employe.id] ?? MOT_DE_PASSE_EMPLOYE_DEFAUT);
  if (!verifierMotDePasse(password, mdpEmploye)) return echec('Adresse email inconnue ou identifiants invalides.');

  // Succès employé
  await reinitialiserIp(clientIp, mapBrute);

  // Le jeton encode et signe l'ID et le rôle de l'employé de façon infalsifiable
  const jeton = creerJeton('employe', employe.id);
  const reponse = json({ ok: true, role: 'employe' }, 200);
  reponse.headers.append('set-cookie', `${nomCookieSession}=${encodeURIComponent(jeton)}; ${Object.entries(optionsCookie()).map(([k, v]) => (v === true ? k : `${k}=${v}`)).join('; ')}`);
  return reponse;
};
