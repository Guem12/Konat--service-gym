import { l as lireDonnees, C as CLES, b as MOT_DE_PASSE_DEFAUT, c as creerJeton, n as nomCookieSession, o as optionsCookie, M as MOT_DE_PASSE_EMPLOYE_DEFAUT, e as ecrireDonnees } from '../../../chunks/server-data_JYMT_M-v.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
const json = (body, statut) => new Response(JSON.stringify(body), {
  status: statut,
  headers: { "content-type": "application/json; charset=utf-8" }
});
const normaliserEmail = (s) => String(s ?? "").trim().toLowerCase();
const MAX_ESSAIS = 5;
const BLOCAGE_BASE_MS = 6e4;
const FENETRE_MS = 15 * 6e4;
const CLE_BRUTE = "konate_admin_brute_v1";
function lireEtatBrute(donnees) {
  const e = donnees[CLE_BRUTE];
  if (!e || typeof e !== "object") return { echecs: 0, dernierEchec: 0, blocageJusqua: 0, email: "" };
  return { echecs: Number(e.echecs) || 0, dernierEchec: Number(e.dernierEchec) || 0, blocageJusqua: Number(e.blocageJusqua) || 0, email: String(e.email || "") };
}
async function ecrireEtatBrute(etat) {
  try {
    await ecrireDonnees({ [CLE_BRUTE]: etat }, [CLE_BRUTE]);
  } catch {
  }
}
const POST = async ({ request }) => {
  let corps;
  try {
    corps = await request.json();
  } catch {
    return json({ ok: false, error: "Requête invalide." }, 400);
  }
  const email = normaliserEmail(corps.email);
  const password = String(corps.password ?? "");
  if (!email || !password) return json({ ok: false, error: "Adresse email et mot de passe requis." }, 400);
  const donnees = await lireDonnees();
  const etat = lireEtatBrute(donnees);
  const maintenant = Date.now();
  if (etat.blocageJusqua > maintenant) {
    const secondes = Math.ceil((etat.blocageJusqua - maintenant) / 1e3);
    return json({ ok: false, error: `Trop de tentatives échouées. Réessayez dans ${secondes} s.` }, 429);
  }
  const emailProprietaire = normaliserEmail(donnees[CLES.PROFILE]?.email ?? "admin@konate-service.ml");
  const mdpProprietaire = String(donnees[CLES.ADMIN_PASSWORD] ?? MOT_DE_PASSE_DEFAUT);
  const echec = async (message, status = 401) => {
    const echecs = etat.dernierEchec > 0 && maintenant - etat.dernierEchec > FENETRE_MS ? 1 : etat.echecs + 1;
    const blocage = echecs >= MAX_ESSAIS ? BLOCAGE_BASE_MS * Math.pow(2, echecs - MAX_ESSAIS) : 0;
    await ecrireEtatBrute({ echecs, dernierEchec: maintenant, blocageJusqua: maintenant + blocage, email: emailProprietaire });
    return json({ ok: false, error: message }, status);
  };
  if (email === emailProprietaire) {
    if (password !== mdpProprietaire) return echec("Adresse email inconnue ou identifiants invalides.");
    if (etat.echecs > 0 || etat.blocageJusqua > 0) await ecrireEtatBrute({ echecs: 0, dernierEchec: 0, blocageJusqua: 0, email: emailProprietaire });
    const jeton2 = creerJeton();
    const reponse2 = json({ ok: true, role: "proprietaire" }, 200);
    reponse2.headers.append("set-cookie", `${nomCookieSession}=${encodeURIComponent(jeton2)}; ${Object.entries(optionsCookie()).map(([k, v]) => v === true ? k : `${k}=${v}`).join("; ")}`);
    return reponse2;
  }
  const employees = donnees[CLES.EMPLOYEES] ?? donnees[CLES.EMPLOYE_PROFILE] ? [{ id: "emp-1", ...donnees[CLES.EMPLOYE_PROFILE] }] : [];
  const employe = employees.find((e) => normaliserEmail(e.email ?? "") === email);
  if (!employe) return echec("Adresse email inconnue ou identifiants invalides.");
  if (employe.actif === false) {
    return echec("Ce compte employé a été désactivé par l'administrateur.", 403);
  }
  const pwdMap = donnees[CLES.EMPLOYEES_PASSWORDS] ?? donnees[CLES.EMPLOYE_PASSWORD] ? { "emp-1": donnees[CLES.EMPLOYE_PASSWORD] } : {};
  const mdpEmploye = String(pwdMap[employe.id] ?? MOT_DE_PASSE_EMPLOYE_DEFAUT);
  if (password !== mdpEmploye) return echec("Adresse email inconnue ou identifiants invalides.");
  if (etat.echecs > 0 || etat.blocageJusqua > 0) await ecrireEtatBrute({ echecs: 0, dernierEchec: 0, blocageJusqua: 0, email: emailProprietaire });
  const jeton = `${creerJeton()}.emplo.${employe.id}`;
  const reponse = json({ ok: true, role: "employe" }, 200);
  reponse.headers.append("set-cookie", `${nomCookieSession}=${encodeURIComponent(jeton)}; ${Object.entries(optionsCookie()).map(([k, v]) => v === true ? k : `${k}=${v}`).join("; ")}`);
  return reponse;
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
