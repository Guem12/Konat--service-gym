import { j as jetonValide, a as jetonDepuisEnTete, l as lireDonnees, C as CLES, e as ecrireDonnees } from '../../../chunks/server-data_DgOVs0t_.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
const nonAutorise = () => new Response(JSON.stringify({ ok: false, error: "Session admin absente ou expirée." }), {
  status: 401,
  headers: { "content-type": "application/json; charset=utf-8" }
});
const GET = async ({ request }) => {
  if (!jetonValide(jetonDepuisEnTete(request))) return nonAutorise();
  const donnees = await lireDonnees();
  return new Response(JSON.stringify({ ok: true, data: donnees, versions: donnees.versions ?? {} }), {
    status: 200,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
};
const PUT = async ({ request }) => {
  if (!jetonValide(jetonDepuisEnTete(request))) return nonAutorise();
  let corps;
  try {
    corps = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "JSON invalide." }), { status: 400 });
  }
  if (!corps?.data || typeof corps.data !== "object") {
    return new Response(JSON.stringify({ ok: false, error: "Charge utile « data » manquante." }), { status: 400 });
  }
  const CLES_CONNUES = new Set(Object.values(CLES));
  const propre = {};
  for (const [cle, valeur] of Object.entries(corps.data)) {
    if (CLES_CONNUES.has(cle)) propre[cle] = valeur;
  }
  const clesModifiees = Array.isArray(corps.dirtyKeys) ? corps.dirtyKeys.filter((k) => CLES_CONNUES.has(k)) : void 0;
  await ecrireDonnees(propre, clesModifiees);
  const maj = await lireDonnees();
  return new Response(JSON.stringify({ ok: true, updatedAt: maj.updatedAt, versions: maj.versions ?? {} }), {
    status: 200,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  PUT,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
