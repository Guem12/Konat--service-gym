/**
 * Serveur de test local : exécute la fonction SSR générée par @astrojs/netlify
 * (la même qui tournera sur Netlify) + sert les fichiers statiques de dist/.
 * Permet de valider /api/** en conditions réelles sans déployer.
 *
 * Usage : node tools/test-ssr-local.mjs [port]
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const PORT = Number(process.argv[2] || 8899);
const racine = process.cwd();
const dist = path.join(racine, 'dist');

// ssr.mjs est la fonction Netlify générée : son export default EST le handler(request, context).
const ssrMod = await import(`file://${path.join(racine, '.netlify/v1/functions/ssr/ssr.mjs').replace(/\\/g, '/')}`);
const handler = ssrMod.default;

if (typeof handler !== 'function') {
  console.error('Impossible de résoudre le handler SSR. Clés exportées :', Object.keys(ssrMod));
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json'
};

const serveur = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    let chemin = decodeURIComponent(url.pathname);

    // 1) Fichier statique ?
    for (const candidat of [chemin, `${chemin}/index.html`, `${chemin}.html`]) {
      const fichier = path.join(dist, candidat);
      if (!fichier.startsWith(dist)) continue;
      if (fs.existsSync(fichier) && fs.statSync(fichier).isFile()) {
        res.writeHead(200, { 'content-type': MIME[path.extname(fichier)] || 'application/octet-stream' });
        fs.createReadStream(fichier).pipe(res);
        return;
    }
    }

    // 2) Sinon → fonction SSR (routes /api/** et fallbacks).
    const corps = await new Promise((resolve) => {
      let donnees = [];
      req.on('data', (c) => donnees.push(c));
      req.on('end', () => resolve(Buffer.concat(donnees)));
    });
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (typeof v === 'string') headers.set(k, v);
      else if (Array.isArray(v)) v.forEach((x) => headers.append(k, x));
    }
    const request = new Request(`http://localhost:${PORT}${req.url}`, {
      method: req.method,
      headers,
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : corps
    });

    const context = { ip: '127.0.0.1', deploy: { id: 'test-local' }, site: { id: 'test-local' } };
    const reponse = await handler(request, context);
    const entetes = {};
    reponse.headers.forEach((v, k) => { entetes[k] = v; });
    const tampon = Buffer.from(await reponse.arrayBuffer());
    res.writeHead(reponse.status, entetes);
    res.end(tampon);
  } catch (e) {
    console.error('[test-ssr] erreur :', e);
    res.writeHead(500, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: String(e) }));
  }
});

serveur.listen(PORT, () => console.log(`Test SSR local prêt sur http://localhost:${PORT}`));
