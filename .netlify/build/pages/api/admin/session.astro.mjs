import { a as jetonDepuisEnTete, j as jetonValide, r as roleDepuisJeton, i as idEmployeDepuisJeton, l as lireDonnees, C as CLES } from '../../../chunks/server-data_DgOVs0t_.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
const GET = async ({ request }) => {
  const jeton = jetonDepuisEnTete(request);
  if (!jetonValide(jeton)) {
    return new Response(JSON.stringify({ ok: false, authentifie: false }), {
      status: 401,
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
    });
  }
  const role = roleDepuisJeton(jeton);
  const empId = idEmployeDepuisJeton(jeton);
  const donnees = await lireDonnees();
  const profileAdmin = donnees[CLES.PROFILE] || {};
  let restrictions = [];
  let userProfile = {
    nom: profileAdmin.nom || "Aliou Konaté",
    email: profileAdmin.email || "admin@konate-service.ml"
  };
  if (role === "employe") {
    const employees = donnees[CLES.EMPLOYEES] ?? [];
    let employe;
    if (empId) {
      employe = employees.find((e) => e.id === empId);
    }
    if (!employe && employees.length > 0) {
      employe = employees[0];
    }
    if (!employe) {
      const ancien = donnees[CLES.EMPLOYE_PROFILE];
      employe = ancien ?? { id: "emp-1", nom: "Employé de la boutique", email: "employe@konate-service.ml", restrictions: ["sauvegarde", "depenses", "profil"] };
    }
    restrictions = employe.restrictions ?? ["sauvegarde", "depenses", "profil"];
    userProfile = {
      nom: employe.nom || "Employé de la boutique",
      email: employe.email || "employe@konate-service.ml",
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
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
