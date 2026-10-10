import '@astrojs/internal-helpers/path';
import 'cookie';
import 'kleur/colors';
import 'es-module-lexer';
import { N as NOOP_MIDDLEWARE_HEADER, g as decodeKey } from './chunks/astro/server_BGRnKXkZ.mjs';
import 'clsx';
import 'html-escaper';

const NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
  const response = await next();
  response.headers.set(NOOP_MIDDLEWARE_HEADER, "true");
  return response;
};

const codeToStatusMap = {
  // Implemented from tRPC error code table
  // https://trpc.io/docs/server/error-handling#error-codes
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  TIMEOUT: 405,
  CONFLICT: 409,
  PRECONDITION_FAILED: 412,
  PAYLOAD_TOO_LARGE: 413,
  UNSUPPORTED_MEDIA_TYPE: 415,
  UNPROCESSABLE_CONTENT: 422,
  TOO_MANY_REQUESTS: 429,
  CLIENT_CLOSED_REQUEST: 499,
  INTERNAL_SERVER_ERROR: 500
};
Object.entries(codeToStatusMap).reduce(
  // reverse the key-value pairs
  (acc, [key, value]) => ({ ...acc, [value]: key }),
  {}
);

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///C:/Users/Guem/Downloads/konate-service/","adapterName":"@astrojs/netlify","routes":[{"file":"404.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/404","isIndex":false,"type":"page","pattern":"^\\/404\\/?$","segments":[[{"content":"404","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/404.astro","pathname":"/404","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"admin/audit/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin/audit","isIndex":false,"type":"page","pattern":"^\\/admin\\/audit\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}],[{"content":"audit","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin/audit.astro","pathname":"/admin/audit","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"admin/clients/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin/clients","isIndex":false,"type":"page","pattern":"^\\/admin\\/clients\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}],[{"content":"clients","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin/clients.astro","pathname":"/admin/clients","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"admin/dashboard/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin/dashboard","isIndex":false,"type":"page","pattern":"^\\/admin\\/dashboard\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}],[{"content":"dashboard","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin/dashboard.astro","pathname":"/admin/dashboard","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"admin/depenses/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin/depenses","isIndex":false,"type":"page","pattern":"^\\/admin\\/depenses\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}],[{"content":"depenses","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin/depenses.astro","pathname":"/admin/depenses","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"admin/livraisons/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin/livraisons","isIndex":false,"type":"page","pattern":"^\\/admin\\/livraisons\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}],[{"content":"livraisons","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin/livraisons.astro","pathname":"/admin/livraisons","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"admin/login/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin/login","isIndex":false,"type":"page","pattern":"^\\/admin\\/login\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}],[{"content":"login","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin/login.astro","pathname":"/admin/login","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"admin/pos/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin/pos","isIndex":false,"type":"page","pattern":"^\\/admin\\/pos\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}],[{"content":"pos","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin/pos.astro","pathname":"/admin/pos","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"admin/profil/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin/profil","isIndex":false,"type":"page","pattern":"^\\/admin\\/profil\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}],[{"content":"profil","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin/profil.astro","pathname":"/admin/profil","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"admin/retours/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin/retours","isIndex":false,"type":"page","pattern":"^\\/admin\\/retours\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}],[{"content":"retours","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin/retours.astro","pathname":"/admin/retours","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"admin/sauvegarde/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin/sauvegarde","isIndex":false,"type":"page","pattern":"^\\/admin\\/sauvegarde\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}],[{"content":"sauvegarde","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin/sauvegarde.astro","pathname":"/admin/sauvegarde","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"admin/stock/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/admin/stock","isIndex":false,"type":"page","pattern":"^\\/admin\\/stock\\/?$","segments":[[{"content":"admin","dynamic":false,"spread":false}],[{"content":"stock","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/admin/stock.astro","pathname":"/admin/stock","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"catalogue/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/catalogue","isIndex":false,"type":"page","pattern":"^\\/catalogue\\/?$","segments":[[{"content":"catalogue","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/catalogue.astro","pathname":"/catalogue","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"commande/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/commande","isIndex":false,"type":"page","pattern":"^\\/commande\\/?$","segments":[[{"content":"commande","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/commande.astro","pathname":"/commande","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"faq/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/faq","isIndex":false,"type":"page","pattern":"^\\/faq\\/?$","segments":[[{"content":"faq","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/faq.astro","pathname":"/faq","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"mentions-legales/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/mentions-legales","isIndex":false,"type":"page","pattern":"^\\/mentions-legales\\/?$","segments":[[{"content":"mentions-legales","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/mentions-legales.astro","pathname":"/mentions-legales","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"/_astro/page.DCTgdEH6.js"}],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"/_astro/page.DCTgdEH6.js"}],"styles":[],"routeData":{"route":"/api/admin/data","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/admin\\/data\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"admin","dynamic":false,"spread":false}],[{"content":"data","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/admin/data.ts","pathname":"/api/admin/data","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"/_astro/page.DCTgdEH6.js"}],"styles":[],"routeData":{"route":"/api/admin/employees","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/admin\\/employees\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"admin","dynamic":false,"spread":false}],[{"content":"employees","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/admin/employees.ts","pathname":"/api/admin/employees","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"/_astro/page.DCTgdEH6.js"}],"styles":[],"routeData":{"route":"/api/admin/login","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/admin\\/login\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"admin","dynamic":false,"spread":false}],[{"content":"login","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/admin/login.ts","pathname":"/api/admin/login","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"/_astro/page.DCTgdEH6.js"}],"styles":[],"routeData":{"route":"/api/admin/logout","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/admin\\/logout\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"admin","dynamic":false,"spread":false}],[{"content":"logout","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/admin/logout.ts","pathname":"/api/admin/logout","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"/_astro/page.DCTgdEH6.js"}],"styles":[],"routeData":{"route":"/api/admin/session","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/admin\\/session\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"admin","dynamic":false,"spread":false}],[{"content":"session","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/admin/session.ts","pathname":"/api/admin/session","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"/_astro/page.DCTgdEH6.js"}],"styles":[],"routeData":{"route":"/api/catalogue","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/catalogue\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"catalogue","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/catalogue.ts","pathname":"/api/catalogue","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"/_astro/page.DCTgdEH6.js"}],"styles":[],"routeData":{"route":"/api/commande","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/commande\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"commande","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/commande.ts","pathname":"/api/commande","prerender":false,"fallbackRoutes":[],"_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["C:/Users/Guem/Downloads/konate-service/src/pages/admin/login.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/faq.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/admin/audit.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/admin/clients.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/admin/dashboard.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/admin/depenses.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/admin/livraisons.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/admin/pos.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/admin/profil.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/admin/retours.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/admin/sauvegarde.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/admin/stock.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/404.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/catalogue.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/commande.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/index.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/mentions-legales.astro",{"propagation":"none","containsHead":true}],["C:/Users/Guem/Downloads/konate-service/src/pages/produits/[slug].astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(o,t)=>{let i=async()=>{await(await o())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var s=(i,t)=>{let a=async()=>{await(await i())()};if(t.value){let e=matchMedia(t.value);e.matches?a():e.addEventListener(\"change\",a,{once:!0})}};(self.Astro||(self.Astro={})).media=s;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var l=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let a of e)if(a.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=l;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astro-page:src/pages/404@_@astro":"pages/404.astro.mjs","\u0000@astro-page:src/pages/admin/audit@_@astro":"pages/admin/audit.astro.mjs","\u0000@astro-page:src/pages/admin/clients@_@astro":"pages/admin/clients.astro.mjs","\u0000@astro-page:src/pages/admin/dashboard@_@astro":"pages/admin/dashboard.astro.mjs","\u0000@astro-page:src/pages/admin/depenses@_@astro":"pages/admin/depenses.astro.mjs","\u0000@astro-page:src/pages/admin/livraisons@_@astro":"pages/admin/livraisons.astro.mjs","\u0000@astro-page:src/pages/admin/login@_@astro":"pages/admin/login.astro.mjs","\u0000@astro-page:src/pages/admin/pos@_@astro":"pages/admin/pos.astro.mjs","\u0000@astro-page:src/pages/admin/profil@_@astro":"pages/admin/profil.astro.mjs","\u0000@astro-page:src/pages/admin/retours@_@astro":"pages/admin/retours.astro.mjs","\u0000@astro-page:src/pages/admin/sauvegarde@_@astro":"pages/admin/sauvegarde.astro.mjs","\u0000@astro-page:src/pages/admin/stock@_@astro":"pages/admin/stock.astro.mjs","\u0000@astro-page:src/pages/api/admin/data@_@ts":"pages/api/admin/data.astro.mjs","\u0000@astro-page:src/pages/api/admin/employees@_@ts":"pages/api/admin/employees.astro.mjs","\u0000@astro-page:src/pages/api/admin/login@_@ts":"pages/api/admin/login.astro.mjs","\u0000@astro-page:src/pages/api/admin/logout@_@ts":"pages/api/admin/logout.astro.mjs","\u0000@astro-page:src/pages/api/admin/session@_@ts":"pages/api/admin/session.astro.mjs","\u0000@astro-page:src/pages/api/catalogue@_@ts":"pages/api/catalogue.astro.mjs","\u0000@astro-page:src/pages/api/commande@_@ts":"pages/api/commande.astro.mjs","\u0000@astro-page:src/pages/catalogue@_@astro":"pages/catalogue.astro.mjs","\u0000@astro-page:src/pages/commande@_@astro":"pages/commande.astro.mjs","\u0000@astro-page:src/pages/faq@_@astro":"pages/faq.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astro-page:src/pages/mentions-legales@_@astro":"pages/mentions-legales.astro.mjs","\u0000@astro-page:src/pages/produits/[slug]@_@astro":"pages/produits/_slug_.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000noop-middleware":"_noop-middleware.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_DieSR5Ez.mjs","/astro/hoisted.js?q=0":"_astro/hoisted.CUpsAhnn.js","/astro/hoisted.js?q=1":"_astro/hoisted.B7iUKfgj.js","/astro/hoisted.js?q=10":"_astro/hoisted.Q2DZ7y3T.js","/astro/hoisted.js?q=11":"_astro/hoisted.Dk293tVy.js","/astro/hoisted.js?q=12":"_astro/hoisted.DNQqTpgT.js","/astro/hoisted.js?q=2":"_astro/hoisted.CN0XwQij.js","/astro/hoisted.js?q=3":"_astro/hoisted.NmXUAACY.js","/astro/hoisted.js?q=4":"_astro/hoisted.DRl6chPf.js","/astro/hoisted.js?q=5":"_astro/hoisted.BcolHioB.js","/astro/hoisted.js?q=6":"_astro/hoisted.DOkXIWa7.js","/astro/hoisted.js?q=7":"_astro/hoisted.Cpw9zhyv.js","/astro/hoisted.js?q=8":"_astro/hoisted.CbPkcQNN.js","/astro/hoisted.js?q=9":"_astro/hoisted.DRzegifi.js","astro:scripts/page.js":"_astro/page.DCTgdEH6.js","/astro/hoisted.js?q=13":"_astro/hoisted.lNbIL6W3.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[],"assets":["/_astro/audit.uvSJadeY.css","/favicon.svg","/robots.txt","/images/banc-plat.jpg","/images/banc-reglable.jpg","/images/barre-ez-curl.jpg","/images/barre-olympique.jpg","/images/barre-traction.jpg","/images/bcaa.jpg","/images/bcaa.png","/images/ceinture-lombaire.jpg","/images/corde-a-sauter.jpg","/images/creatine.jpg","/images/disques-20kg.jpg","/images/elastiques-resistance.jpg","/images/gants-musculation.jpg","/images/gourde-sport.jpg","/images/haltere-10kg.jpg","/images/haltere-5kg.jpg","/images/halteres-reglables.jpg","/images/kettlebell-16kg.jpg","/images/lat-pulldown.jpg","/images/leg-press.jpg","/images/logo_ks.png","/images/medecine-ball-5kg.jpg","/images/pupitre-biceps.jpg","/images/push-up-bars.jpg","/images/rack-squat.jpg","/images/rameur.jpg","/images/roue-abdominaux.jpg","/images/rouleau-massage.jpg","/images/sangles-tirage.jpg","/images/shaker-sport.jpg","/images/station-musculation.jpg","/images/stepper.jpg","/images/tapis-de-course.jpg","/images/tapis-de-sol.jpg","/images/velo-appartement.jpg","/images/velo-elliptique.jpg","/images/velo-spinning.jpg","/images/whey-proteine.jpg","/videos/gym-hero.mp4","/_astro/AdminLayout.astro_astro_type_script_index_0_lang.DFFQVJOI.js","/_astro/hoisted.B7iUKfgj.js","/_astro/hoisted.BcolHioB.js","/_astro/hoisted.CbPkcQNN.js","/_astro/hoisted.CN0XwQij.js","/_astro/hoisted.Cpw9zhyv.js","/_astro/hoisted.CUpsAhnn.js","/_astro/hoisted.Dk293tVy.js","/_astro/hoisted.DNQqTpgT.js","/_astro/hoisted.DOkXIWa7.js","/_astro/hoisted.DRl6chPf.js","/_astro/hoisted.DRzegifi.js","/_astro/hoisted.lNbIL6W3.js","/_astro/hoisted.NmXUAACY.js","/_astro/hoisted.Q2DZ7y3T.js","/_astro/page.DCTgdEH6.js","/_astro/pdf.C9qMTAuh.js","/_astro/store.DCtMpbjU.js","/_astro/page.DCTgdEH6.js","/404.html","/admin/audit/index.html","/admin/clients/index.html","/admin/dashboard/index.html","/admin/depenses/index.html","/admin/livraisons/index.html","/admin/login/index.html","/admin/pos/index.html","/admin/profil/index.html","/admin/retours/index.html","/admin/sauvegarde/index.html","/admin/stock/index.html","/catalogue/index.html","/commande/index.html","/faq/index.html","/mentions-legales/index.html","/index.html"],"buildFormat":"directory","checkOrigin":false,"serverIslandNameMap":[],"key":"kYrsE887pdnqHPlD08gOGOB7XwWQxzyn1ahu1pIlLyE=","experimentalEnvGetSecretEnabled":false});

export { manifest };
