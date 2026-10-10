import { n as nomCookieSession } from '../../../chunks/server-data_JYMT_M-v.mjs';
export { renderers } from '../../../renderers.mjs';

const prerender = false;
const POST = async () => {
  const reponse = new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
  reponse.headers.append("set-cookie", `${nomCookieSession}=; path=/; httpOnly; sameSite=lax; max-age=0`);
  return reponse;
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
