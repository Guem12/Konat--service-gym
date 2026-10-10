import { renderers } from './renderers.mjs';
import { s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_CvSoi7hX.mjs';
import { manifest } from './manifest_COvwWCJz.mjs';
import { createExports } from '@astrojs/netlify/ssr-function.js';

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/404.astro.mjs');
const _page2 = () => import('./pages/admin/audit.astro.mjs');
const _page3 = () => import('./pages/admin/clients.astro.mjs');
const _page4 = () => import('./pages/admin/dashboard.astro.mjs');
const _page5 = () => import('./pages/admin/depenses.astro.mjs');
const _page6 = () => import('./pages/admin/livraisons.astro.mjs');
const _page7 = () => import('./pages/admin/login.astro.mjs');
const _page8 = () => import('./pages/admin/pos.astro.mjs');
const _page9 = () => import('./pages/admin/profil.astro.mjs');
const _page10 = () => import('./pages/admin/retours.astro.mjs');
const _page11 = () => import('./pages/admin/sauvegarde.astro.mjs');
const _page12 = () => import('./pages/admin/stock.astro.mjs');
const _page13 = () => import('./pages/api/admin/data.astro.mjs');
const _page14 = () => import('./pages/api/admin/employees.astro.mjs');
const _page15 = () => import('./pages/api/admin/login.astro.mjs');
const _page16 = () => import('./pages/api/admin/logout.astro.mjs');
const _page17 = () => import('./pages/api/admin/session.astro.mjs');
const _page18 = () => import('./pages/api/catalogue.astro.mjs');
const _page19 = () => import('./pages/api/commande.astro.mjs');
const _page20 = () => import('./pages/catalogue.astro.mjs');
const _page21 = () => import('./pages/commande.astro.mjs');
const _page22 = () => import('./pages/faq.astro.mjs');
const _page23 = () => import('./pages/mentions-legales.astro.mjs');
const _page24 = () => import('./pages/produits/_slug_.astro.mjs');
const _page25 = () => import('./pages/index.astro.mjs');

const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/404.astro", _page1],
    ["src/pages/admin/audit.astro", _page2],
    ["src/pages/admin/clients.astro", _page3],
    ["src/pages/admin/dashboard.astro", _page4],
    ["src/pages/admin/depenses.astro", _page5],
    ["src/pages/admin/livraisons.astro", _page6],
    ["src/pages/admin/login.astro", _page7],
    ["src/pages/admin/pos.astro", _page8],
    ["src/pages/admin/profil.astro", _page9],
    ["src/pages/admin/retours.astro", _page10],
    ["src/pages/admin/sauvegarde.astro", _page11],
    ["src/pages/admin/stock.astro", _page12],
    ["src/pages/api/admin/data.ts", _page13],
    ["src/pages/api/admin/employees.ts", _page14],
    ["src/pages/api/admin/login.ts", _page15],
    ["src/pages/api/admin/logout.ts", _page16],
    ["src/pages/api/admin/session.ts", _page17],
    ["src/pages/api/catalogue.ts", _page18],
    ["src/pages/api/commande.ts", _page19],
    ["src/pages/catalogue.astro", _page20],
    ["src/pages/commande.astro", _page21],
    ["src/pages/faq.astro", _page22],
    ["src/pages/mentions-legales.astro", _page23],
    ["src/pages/produits/[slug].astro", _page24],
    ["src/pages/index.astro", _page25]
]);
const serverIslandMap = new Map();
const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "middlewareSecret": "9a766479-bbe0-4055-9f36-f00bdcb45317"
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (_start in serverEntrypointModule) {
	serverEntrypointModule[_start](_manifest, _args);
}

export { __astrojsSsrVirtualEntry as default, pageMap };
