import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const IMAGES_DIR = path.resolve('public/images');
const files = fs.readdirSync(IMAGES_DIR);

console.log(`Traitement des images dans ${IMAGES_DIR}...`);

let totalOriginal = 0;
let totalWebp = 0;
let count = 0;

for (const file of files) {
  if (!file.endsWith('.jpg') && !file.endsWith('.jpeg') && !file.endsWith('.png')) continue;
  if (file.includes('-400w') || file.includes('-800w') || file.startsWith('icon-')) continue;

  const inputPath = path.join(IMAGES_DIR, file);
  const stat = fs.statSync(inputPath);
  totalOriginal += stat.size;

  const baseName = path.parse(file).name;

  try {
    const img = sharp(inputPath);
    const metadata = await img.metadata();

    // 1. Version WebP 800w
    const webp800Path = path.join(IMAGES_DIR, `${baseName}.webp`);
    await sharp(inputPath)
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 80, effort: 4 })
      .toFile(webp800Path);

    // 2. Version WebP 400w (mobile)
    const webp400Path = path.join(IMAGES_DIR, `${baseName}-400w.webp`);
    await sharp(inputPath)
      .resize({ width: 400, withoutEnlargement: true })
      .webp({ quality: 80, effort: 4 })
      .toFile(webp400Path);

    // 3. Version AVIF 800w
    const avif800Path = path.join(IMAGES_DIR, `${baseName}.avif`);
    await sharp(inputPath)
      .resize({ width: 800, withoutEnlargement: true })
      .avif({ quality: 70, effort: 4 })
      .toFile(avif800Path);

    // 4. Version AVIF 400w (mobile)
    const avif400Path = path.join(IMAGES_DIR, `${baseName}-400w.avif`);
    await sharp(inputPath)
      .resize({ width: 400, withoutEnlargement: true })
      .avif({ quality: 70, effort: 4 })
      .toFile(avif400Path);

    const statWebp = fs.statSync(webp800Path);
    totalWebp += statWebp.size;
    count++;

    console.log(`✓ ${baseName}: ${(stat.size / 1024).toFixed(0)} Ko -> WebP: ${(statWebp.size / 1024).toFixed(0)} Ko`);
  } catch (err) {
    console.error(`Erreur sur ${file}:`, err.message);
  }
}

// Générer les icônes PWA 192x192 et 512x512 depuis logo_ks.png
const logoPath = path.join(IMAGES_DIR, 'logo_ks.png');
if (fs.existsSync(logoPath)) {
  await sharp(logoPath)
    .resize(192, 192, { fit: 'contain', background: { r: 9, g: 13, b: 22, alpha: 1 } })
    .png()
    .toFile(path.join(IMAGES_DIR, 'icon-192.png'));

  await sharp(logoPath)
    .resize(512, 512, { fit: 'contain', background: { r: 9, g: 13, b: 22, alpha: 1 } })
    .png()
    .toFile(path.join(IMAGES_DIR, 'icon-512.png'));

  console.log('✓ Icônes PWA générées (icon-192.png, icon-512.png)');
}

console.log(`\nBilan : ${count} images traitées.`);
console.log(`Poids original total : ${(totalOriginal / (1024 * 1024)).toFixed(2)} Mo`);
console.log(`Poids WebP 800w total : ${(totalWebp / (1024 * 1024)).toFixed(2)} Mo`);
console.log(`Gain de bande passante : ${((1 - totalWebp / totalOriginal) * 100).toFixed(1)} %`);

