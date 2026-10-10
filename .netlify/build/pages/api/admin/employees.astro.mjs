import { l as lireDonnees, C as CLES, M as MOT_DE_PASSE_EMPLOYE_DEFAUT, e as ecrireDonnees, a as jetonDepuisEnTete, j as jetonValide, r as roleDepuisJeton } from '../../../chunks/server-data_DgOVs0t_.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});
function assertProprietaire(request) {
  const jeton = jetonDepuisEnTete(request);
  return jetonValide(jeton) && roleDepuisJeton(jeton) === "proprietaire";
}
const GET = async ({ request }) => {
  if (!assertProprietaire(request)) return json({ ok: false, error: "Non autorisé." }, 403);
  const donnees = await lireDonnees();
  const employees = (donnees[CLES.EMPLOYEES] ?? []).map(({ id, nom, email, actif, restrictions }) => ({ id, nom, email, actif, restrictions }));
  return json({ ok: true, employees });
};
const POST = async ({ request }) => {
  if (!assertProprietaire(request)) return json({ ok: false, error: "Non autorisé." }, 403);
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Corps invalide." }, 400);
  }
  const donnees = await lireDonnees();
  let employees = donnees[CLES.EMPLOYEES] ?? [];
  let pwdMap = donnees[CLES.EMPLOYEES_PASSWORDS] ?? {};
  if (body.action === "upsert") {
    const emp = body.employee;
    if (!emp?.nom || !emp?.email) return json({ ok: false, error: "Nom et email obligatoires." }, 400);
    const emailNorm = emp.email.trim().toLowerCase();
    const doublon = employees.find((e) => e.email.toLowerCase() === emailNorm && e.id !== emp.id);
    if (doublon) return json({ ok: false, error: `L'adresse email ${emp.email} est déjà utilisée par un autre employé.` }, 409);
    if (emp.id && employees.find((e) => e.id === emp.id)) {
      employees = employees.map(
        (e) => e.id === emp.id ? { ...e, nom: emp.nom, email: emp.email, actif: emp.actif ?? e.actif, restrictions: emp.restrictions ?? e.restrictions } : e
      );
      if (body.password) pwdMap[emp.id] = body.password;
    } else {
      const newId = "emp-" + Date.now();
      employees.push({ id: newId, nom: emp.nom, email: emp.email, actif: emp.actif ?? true, restrictions: emp.restrictions ?? ["sauvegarde", "depenses", "profil"] });
      pwdMap[newId] = body.password || MOT_DE_PASSE_EMPLOYE_DEFAUT;
    }
    await ecrireDonnees({ [CLES.EMPLOYEES]: employees, [CLES.EMPLOYEES_PASSWORDS]: pwdMap }, [CLES.EMPLOYEES, CLES.EMPLOYEES_PASSWORDS]);
    return json({ ok: true, employees });
  }
  if (body.action === "delete") {
    if (!body.id) return json({ ok: false, error: "ID requis." }, 400);
    employees = employees.filter((e) => e.id !== body.id);
    delete pwdMap[body.id];
    await ecrireDonnees({ [CLES.EMPLOYEES]: employees, [CLES.EMPLOYEES_PASSWORDS]: pwdMap }, [CLES.EMPLOYEES, CLES.EMPLOYEES_PASSWORDS]);
    return json({ ok: true, employees });
  }
  return json({ ok: false, error: "Action inconnue." }, 400);
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
