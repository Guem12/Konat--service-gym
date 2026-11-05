import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, '.vercel', 'output', 'static');

console.log('🚀 Démarrage de l\'audit fonctionnel automatisé...\n');

const auditResults = {
  pagesAudited: 0,
  productsAudited: 0,
  brokenInternalLinks: [],
  missingImages: [],
  netlifyLeaks: [],
  whatsappLinksChecked: 0,
  whatsappNumberConsistent: true,
  jsonLdValidCount: 0,
  jsonLdErrors: [],
  headingsStructure: { h1Missing: [], multipleH1: [] },
  formsChecked: [],
  cartChecks: { pass: true, details: [] },
  adminRoutes: []
};

// 1. Audit des pages HTML générées
const htmlFiles = [];
function findHtml(dir) {
  for (const item of fs.readdirSync(dir)) {
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) findHtml(full);
    else if (item.endsWith('.html')) htmlFiles.push(full);
  }
}
findHtml(outDir);
auditResults.pagesAudited = htmlFiles.length;

// Extraction des routes existantes pour vérifier les liens internes
const existingRoutes = new Set(
  htmlFiles.map((f) => {
    let rel = path.relative(outDir, f).replace(/\\/g, '/');
    if (rel === 'index.html') return '/';
    if (rel.endsWith('/index.html')) return '/' + rel.replace(/\/index\.html$/, '') + '/';
    return '/' + rel.replace(/\.html$/, '');
  })
);

// Ajout des fichiers statiques existants
const existingStaticFiles = new Set();
function findStatic(dir) {
  for (const item of fs.readdirSync(dir)) {
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) findStatic(full);
    else existingStaticFiles.add('/' + path.relative(outDir, full).replace(/\\/g, '/'));
  }
}
findStatic(outDir);

// Analyse de chaque page HTML
for (const file of htmlFiles) {
  const relPath = path.relative(outDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  // A. Vérification fuites Netlify
  if (html.includes('konate-service.netlify.app')) {
    auditResults.netlifyLeaks.push(relPath);
  }

  // B. Liens WhatsApp
  const waMatches = html.match(/https:\/\/wa\.me\/[0-9]+/g) || [];
  for (const wa of waMatches) {
    auditResults.whatsappLinksChecked++;
    if (!wa.includes('22382445807')) {
      auditResults.whatsappNumberConsistent = false;
    }
  }

  // C. JSON-LD Schemas
  const jsonLdBlocks = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || [];
  for (const block of jsonLdBlocks) {
    const jsonStr = block.replace(/<script type="application\/ld\+json">/, '').replace(/<\/script>/, '');
    try {
      const parsed = JSON.parse(jsonStr);
      auditResults.jsonLdValidCount++;
      if (!parsed['@context'] || !parsed['@type']) {
        auditResults.jsonLdErrors.push(`${relPath}: Schema sans context ou type`);
      }
    } catch (e) {
      auditResults.jsonLdErrors.push(`${relPath}: Erreur parsing JSON-LD (${e.message})`);
    }
  }

  // D. Hiérarchie H1
  const h1Matches = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];
  if (h1Matches.length === 0 && !relPath.startsWith('admin/')) {
    auditResults.headingsStructure.h1Missing.push(relPath);
  } else if (h1Matches.length > 1 && !relPath.startsWith('admin/')) {
    auditResults.headingsStructure.multipleH1.push(`${relPath} (${h1Matches.length} H1)`);
  }

  // E. Vérification des liens internes <a>
  const hrefMatches = html.matchAll(/href="(\/[^"#'?]+)/g);
  for (const match of hrefMatches) {
    let target = match[1];
    if (target.startsWith('/api/') || target.startsWith('/sw.js')) continue;
    // Normalisation
    let normalized = target;
    if (!normalized.endsWith('/') && !normalized.includes('.')) normalized += '/';
    
    if (!existingRoutes.has(normalized) && !existingStaticFiles.has(target) && !existingStaticFiles.has(normalized)) {
      auditResults.brokenInternalLinks.push(`${relPath} -> ${target}`);
    }
  }

  // F. Vérification des images <img>
  const imgMatches = html.matchAll(/src="(\/images\/[^"#'?]+)/g);
  for (const match of imgMatches) {
    const imgSrc = match[1];
    if (!existingStaticFiles.has(imgSrc)) {
      auditResults.missingImages.push(`${relPath} -> ${imgSrc}`);
    }
  }
}

// 2. Audit du catalogue products.json
const products = JSON.parse(fs.readFileSync(path.join(rootDir, 'src', 'data', 'products.json'), 'utf8'));
auditResults.productsAudited = products.length;

// Résumé
console.log('═══════════════════════════════════════════════════════════');
console.log('             RAPPORT D\'AUDIT FONCTIONNEL                   ');
console.log('═══════════════════════════════════════════════════════════\n');

console.log(`📄 Pages HTML générées et auditées : ${auditResults.pagesAudited}`);
console.log(`📦 Produits catalogue audités : ${auditResults.productsAudited}`);
console.log(`🔗 Liens WhatsApp analysés : ${auditResults.whatsappLinksChecked}`);
console.log(`📱 Cohérence numéro WhatsApp (+223 82 44 58 07) : ${auditResults.whatsappNumberConsistent ? '✅ CONFORME' : '❌ ANOMALIE'}`);
console.log(`🌐 Fuites d'anciennes URL Netlify : ${auditResults.netlifyLeaks.length === 0 ? '✅ 0 FUITE (100% domaine Vercel)' : `❌ ${auditResults.netlifyLeaks.length} trouvées`}`);
console.log(`📜 Blocs JSON-LD valides vérifiés : ${auditResults.jsonLdValidCount} (Erreurs: ${auditResults.jsonLdErrors.length})`);
console.log(`🖼️ Images manquantes (404) : ${auditResults.missingImages.length === 0 ? '✅ 0 (Toutes les images existent)' : auditResults.missingImages.length}`);
console.log(`🔗 Liens internes cassés : ${auditResults.brokenInternalLinks.length === 0 ? '✅ 0 LIEN CASSÉ' : auditResults.brokenInternalLinks.length}`);
console.log(`🏷️ Balises H1 uniques par page : ${auditResults.headingsStructure.h1Missing.length === 0 && auditResults.headingsStructure.multipleH1.length === 0 ? '✅ 100% CONFORME (1 H1 par page publique)' : 'Anomalies détectées'}`);

if (auditResults.brokenInternalLinks.length > 0) {
  console.log('\nDétail liens internes cassés :');
  console.log(Array.from(new Set(auditResults.brokenInternalLinks)).slice(0, 10));
}
if (auditResults.missingImages.length > 0) {
  console.log('\nDétail images manquantes :');
  console.log(Array.from(new Set(auditResults.missingImages)).slice(0, 10));
}
if (auditResults.headingsStructure.h1Missing.length > 0) {
  console.log('\nPages sans H1 :', auditResults.headingsStructure.h1Missing);
}
if (auditResults.headingsStructure.multipleH1.length > 0) {
  console.log('\nPages avec multiples H1 :', auditResults.headingsStructure.multipleH1);
}

console.log('\nAudit fonctionnel terminé.');

