import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const productsFilePath = path.join(rootDir, 'src', 'data', 'products.json');
const publicDir = path.join(rootDir, 'public');

console.log('\n🔍 [Validation products.json] Démarrage du contrôle qualité...');

// 1. Vérification de l'existence du fichier
if (!fs.existsSync(productsFilePath)) {
  console.error(`❌ Erreur fatale : Fichier introuvable à l'emplacement ${productsFilePath}`);
  process.exit(1);
}

// 2. Lecture et parsing JSON
let rawData;
let products;
try {
  rawData = fs.readFileSync(productsFilePath, 'utf8');
  products = JSON.parse(rawData);
} catch (err) {
  console.error(`❌ Erreur fatale : Impossible de parser products.json : ${err.message}`);
  process.exit(1);
}

if (!Array.isArray(products)) {
  console.error(`❌ Erreur : products.json doit être un tableau (Array) de produits.`);
  process.exit(1);
}

if (products.length === 0) {
  console.error(`❌ Erreur : products.json ne contient aucun produit.`);
  process.exit(1);
}

// Liste des catégories valides (extraites du système Konaté Service)
const categoriesValides = new Set([
  'musculation',
  'bancs',
  'machines',
  'cardio',
  'poids',
  'accessoires',
  'textile',
  'nutrition'
]);

const statutsStockValides = new Set([
  'en_stock',
  'en-stock',
  'sur_commande',
  'sur-commande',
  'epuise'
]);

const slugsVus = new Map();
const idsVus = new Map();
const erreurs = [];
const avertissements = [];

const slugRegex = /^[a-z0-9]+(-[a-z0-9]+)*$/;

products.forEach((p, index) => {
  const indexHumain = index + 1;
  const etiquette = `Produit #${indexHumain} (${p.slug || p.id || p.nom || 'Sans nom'})`;

  // --- A. Champs obligatoires
  const champsObligatoires = ['id', 'slug', 'nom', 'categorie', 'prix', 'description', 'images'];
  for (const champ of champsObligatoires) {
    if (p[champ] === undefined || p[champ] === null || p[champ] === '') {
      erreurs.push(`${etiquette} : Le champ obligatoire « ${champ} » est manquant ou vide.`);
    }
  }

  // --- B. Validation de l'ID
  if (p.id) {
    if (idsVus.has(p.id)) {
      erreurs.push(`${etiquette} : Doublon d'ID « ${p.id} » (déjà utilisé par le produit #${idsVus.get(p.id)}).`);
    } else {
      idsVus.set(p.id, indexHumain);
    }
  }

  // --- C. Validation du Slug
  if (p.slug) {
    if (typeof p.slug !== 'string') {
      erreurs.push(`${etiquette} : Le slug doit être une chaîne de caractères.`);
    } else {
      const slugTrim = p.slug.trim();
      if (!slugRegex.test(slugTrim)) {
        erreurs.push(`${etiquette} : Slug invalide « ${p.slug} » (doit être en minuscules, chiffres et tirets uniquement, ex. "tapis-de-course").`);
      }
      if (slugsVus.has(slugTrim)) {
        erreurs.push(`${etiquette} : Doublon de slug « ${slugTrim} » (déjà utilisé par le produit #${slugsVus.get(slugTrim)}).`);
      } else {
        slugsVus.set(slugTrim, indexHumain);
      }
    }
  }

  // --- D. Cohérence des Prix (FCFA sans centimes)
  if (p.prix !== undefined && p.prix !== null) {
    if (typeof p.prix !== 'number' || isNaN(p.prix)) {
      erreurs.push(`${etiquette} : Le prix doit être un nombre valide (reçu: ${p.prix}).`);
    } else if (p.prix <= 0) {
      erreurs.push(`${etiquette} : Le prix doit être strictement supérieur à 0 (reçu: ${p.prix} FCFA).`);
    } else if (!Number.isInteger(p.prix)) {
      erreurs.push(`${etiquette} : Le prix en FCFA ne doit pas comporter de décimales (reçu: ${p.prix}).`);
    } else if (p.prix > 20000000) {
      avertissements.push(`${etiquette} : Prix très élevé (> 20 000 000 FCFA : ${p.prix} FCFA). Vérifiez s'il s'agit d'une erreur de saisie.`);
    }
  }

  // Prix barré / promo (si présent)
  const prixBarre = p.prixBarre ?? p.ancienPrix;
  if (prixBarre !== undefined && prixBarre !== null) {
    if (typeof prixBarre !== 'number' || isNaN(prixBarre)) {
      erreurs.push(`${etiquette} : Le prix barré doit être un nombre (reçu: ${prixBarre}).`);
    } else if (prixBarre <= p.prix) {
      erreurs.push(`${etiquette} : Le prix barré (${prixBarre} FCFA) doit être strictement supérieur au prix de vente (${p.prix} FCFA).`);
    }
  }

  // --- E. Catégorie
  if (p.categorie && !categoriesValides.has(p.categorie)) {
    erreurs.push(`${etiquette} : Catégorie inconnue « ${p.categorie} ». Catégories autorisées : ${Array.from(categoriesValides).join(', ')}.`);
  }

  // --- F. Disponibilité / Stock
  const statutStock = p.stock || p.disponibilite;
  if (statutStock && !statutsStockValides.has(statutStock)) {
    avertissements.push(`${etiquette} : Statut de stock inhabituel « ${statutStock} ». Recommandé : en_stock, sur_commande, epuise.`);
  }

  // --- G. Images
  if (Array.isArray(p.images)) {
    if (p.images.length === 0) {
      erreurs.push(`${etiquette} : Le tableau « images » doit contenir au moins une image.`);
    } else {
      p.images.forEach((img, imgIdx) => {
        if (typeof img !== 'string' || !img.trim()) {
          erreurs.push(`${etiquette} : L'image #${imgIdx + 1} est invalide.`);
        } else if (img.startsWith('/images/')) {
          // Vérification de l'existence du fichier dans public/
          const cheminRelatif = img.replace(/^\//, '').split('?')[0];
          const cheminFichier = path.join(publicDir, cheminRelatif);
          // On vérifie le fichier exact ou l'équivalent webp/jpg/png
          const baseSansExt = cheminFichier.replace(/\.[a-zA-Z0-9]+$/, '');
          const existe = fs.existsSync(cheminFichier) ||
                         fs.existsSync(`${baseSansExt}.webp`) ||
                         fs.existsSync(`${baseSansExt}.png`) ||
                         fs.existsSync(`${baseSansExt}.jpg`);
          if (!existe) {
            avertissements.push(`${etiquette} : L'image « ${img} » n'a pas été trouvée dans le dossier public/images/.`);
          }
        }
      });
    }
  } else if (p.images !== undefined) {
    erreurs.push(`${etiquette} : Le champ « images » doit être un tableau.`);
  }
});

// Affichage du bilan
console.log(`📦 Nombre de produits analysés : ${products.length}`);

if (avertissements.length > 0) {
  console.log(`\n⚠️  ${avertissements.length} Avertissement(s) non bloquant(s) :`);
  avertissements.forEach((av) => console.log(`   - ${av}`));
}

if (erreurs.length > 0) {
  console.error(`\n❌ ÉCHEC DE LA VALIDATION : ${erreurs.length} erreur(s) détectée(s) :`);
  erreurs.forEach((err) => console.error(`   ✖ ${err}`));
  console.error(`\nLe build a été interrompu pour éviter de publier un catalogue corrompu.\n`);
  process.exit(1);
} else {
  console.log(`\n✅ VALIDATION RÉUSSIE : 100% des ${products.length} produits sont conformes et prêts pour le build !\n`);
  process.exit(0);
}

