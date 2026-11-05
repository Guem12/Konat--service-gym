import fs from 'node:fs';
import path from 'node:path';

const adminFiles = [
  'src/layouts/AdminLayout.astro',
  'src/pages/admin/audit.astro',
  'src/pages/admin/clients.astro',
  'src/pages/admin/dashboard.astro',
  'src/pages/admin/depenses.astro',
  'src/pages/admin/index.astro',
  'src/pages/admin/livraisons.astro',
  'src/pages/admin/login.astro',
  'src/pages/admin/pos.astro',
  'src/pages/admin/profil.astro',
  'src/pages/admin/retours.astro',
  'src/pages/admin/sauvegarde.astro',
  'src/pages/admin/stock.astro',
];

console.log('=== REDUNDANCY AUDIT ===\n');

for (const filePath of adminFiles) {
  if (!fs.existsSync(filePath)) continue;
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  const issues = [];

  // 1. Detect duplicate shadow-* classes on same element (e.g. shadow-md shadow-black/50 ... shadow-lg shadow-black/50)
  const classRegex = /class="([^"]+)"/g;
  let match;
  while ((match = classRegex.exec(content)) !== null) {
    const cls = match[1];
    const words = cls.split(/\s+/);
    
    // Find duplicate utility prefixes
    const seen = {};
    const dupes = [];
    for (const w of words) {
      // Normalize: strip responsive/state prefixes for duplicate detection
      const base = w.replace(/^(sm:|md:|lg:|xl:|2xl:|hover:|focus:|active:|dark:|group-hover:)/, '');
      // Extract utility prefix (e.g. 'shadow' from 'shadow-md', 'bg' from 'bg-red-500')
      const prefix = w.split(':').pop(); // get the actual class without state prefix
      
      if (seen[prefix]) {
        dupes.push(prefix);
      }
      seen[prefix] = true;
    }
    
    // Check for double shadow declarations
    const shadows = words.filter(w => /^shadow-/.test(w.replace(/^(sm:|md:|lg:|hover:|dark:)/, '')));
    if (shadows.length > 2) {
      const lineNum = content.substring(0, match.index).split('\n').length;
      issues.push(`  L${lineNum} DUPLICATE SHADOWS (${shadows.length}): ${shadows.join(', ')}`);
    }
    
    // Check for exact duplicate classes
    const exactDupes = words.filter((w, i) => words.indexOf(w) !== i);
    if (exactDupes.length > 0) {
      const lineNum = content.substring(0, match.index).split('\n').length;
      issues.push(`  L${lineNum} EXACT DUPLICATE CLASSES: ${[...new Set(exactDupes)].join(', ')}`);
    }
  }

  // 2. Detect duplicate imports
  const imports = {};
  lines.forEach((line, i) => {
    const importMatch = line.match(/import\s+.*?from\s+['"](.+?)['"]/);
    if (importMatch) {
      const mod = importMatch[1];
      if (imports[mod]) {
        issues.push(`  L${i+1} DUPLICATE IMPORT: "${mod}" (first at L${imports[mod]})`);
      } else {
        imports[mod] = i + 1;
      }
    }
  });

  // 3. Detect double bg- declarations in same class
  while ((match = classRegex.exec(content)) !== null) { /* reset */ }
  classRegex.lastIndex = 0;
  while ((match = classRegex.exec(content)) !== null) {
    const cls = match[1];
    const words = cls.split(/\s+/);
    const bgs = words.filter(w => /^bg-/.test(w) && !/^bg-clip/.test(w) && !/^bg-gradient/.test(w));
    if (bgs.length > 1) {
      const lineNum = content.substring(0, match.index).split('\n').length;
      issues.push(`  L${lineNum} MULTIPLE BG COLORS: ${bgs.join(', ')}`);
    }
  }

  // 4. Detect redundant/conflicting text-* size classes
  classRegex.lastIndex = 0;
  while ((match = classRegex.exec(content)) !== null) {
    const cls = match[1];
    const words = cls.split(/\s+/);
    const textSizes = words.filter(w => /^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|\[)/.test(w));
    if (textSizes.length > 1) {
      const lineNum = content.substring(0, match.index).split('\n').length;
      issues.push(`  L${lineNum} MULTIPLE TEXT SIZES: ${textSizes.join(', ')}`);
    }
  }

  // 5. Detect orange-500/10 patterns that look broken (like orange-500/150/15)
  const brokenOrangeRegex = /orange-\d+\/\d+\/\d+/g;
  let brokenMatch;
  while ((brokenMatch = brokenOrangeRegex.exec(content)) !== null) {
    const lineNum = content.substring(0, brokenMatch.index).split('\n').length;
    issues.push(`  L${lineNum} BROKEN ORANGE CLASS: ${brokenMatch[0]}`);
  }

  if (issues.length > 0) {
    console.log(`\n=== ${path.basename(filePath)} (${issues.length} issues) ===`);
    issues.forEach(i => console.log(i));
  }
}

// Also scan Layout.astro and storefront pages
const storefrontFiles = [
  'src/layouts/Layout.astro',
  'src/pages/index.astro',
  'src/pages/catalogue.astro',
  'src/pages/commande.astro',
  'src/pages/produits/[slug].astro',
  'src/components/ProductCard.astro',
  'src/components/AvisClients.astro',
];

for (const filePath of storefrontFiles) {
  if (!fs.existsSync(filePath)) continue;
  const content = fs.readFileSync(filePath, 'utf8');
  const issues = [];
  const classRegex2 = /class="([^"]+)"/g;
  let match2;
  
  while ((match2 = classRegex2.exec(content)) !== null) {
    const cls = match2[1];
    const words = cls.split(/\s+/);
    
    // Double shadow
    const shadows = words.filter(w => /^shadow-/.test(w.replace(/^(sm:|md:|lg:|hover:|dark:)/, '')));
    if (shadows.length > 2) {
      const lineNum = content.substring(0, match2.index).split('\n').length;
      issues.push(`  L${lineNum} DUPLICATE SHADOWS (${shadows.length}): ${shadows.join(', ')}`);
    }
    
    // Exact duplicates
    const exactDupes = words.filter((w, i) => words.indexOf(w) !== i);
    if (exactDupes.length > 0) {
      const lineNum = content.substring(0, match2.index).split('\n').length;
      issues.push(`  L${lineNum} EXACT DUPLICATE CLASSES: ${[...new Set(exactDupes)].join(', ')}`);
    }
  }
  
  // Broken orange
  const brokenOrangeRegex = /orange-\d+\/\d+\/\d+/g;
  let brokenMatch;
  while ((brokenMatch = brokenOrangeRegex.exec(content)) !== null) {
    const lineNum = content.substring(0, brokenMatch.index).split('\n').length;
    issues.push(`  L${lineNum} BROKEN ORANGE CLASS: ${brokenMatch[0]}`);
  }

  if (issues.length > 0) {
    console.log(`\n=== ${path.basename(filePath)} (${issues.length} issues) ===`);
    issues.forEach(i => console.log(i));
  }
}

console.log('\n=== AUDIT COMPLETE ===');

