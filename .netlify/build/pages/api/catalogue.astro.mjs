import { l as lireDonnees, C as CLES } from '../../chunks/server-data_DgOVs0t_.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
const GET = async () => {
  const donnees = await lireDonnees();
  const produits = Array.isArray(donnees[CLES.PRODUCTS]) ? donnees[CLES.PRODUCTS] : [];
  return new Response(
    JSON.stringify({ ok: true, products: produits, updatedAt: donnees.updatedAt ?? null }),
    {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        // Les pages publiques restent indexables : cache court côté CDN/navigateur.
        "cache-control": "public, max-age=60"
      }
    }
  );
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
