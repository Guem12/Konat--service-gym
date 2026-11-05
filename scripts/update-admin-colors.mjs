import fs from 'node:fs';

// All admin files to update
const files = [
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

// Color replacement rules:
// amber -> orange (primary action color)
// emerald -> orange (accent/success, keep green only for success states)
// teal -> orange
// purple -> orange
// yellow -> orange

const replacements = [
  // ---- AMBER → ORANGE ----
  // Backgrounds
  ['bg-amber-500/10', 'bg-orange-500/10'],
  ['bg-amber-500/15', 'bg-orange-500/15'],
  ['bg-amber-500/20', 'bg-orange-500/20'],
  ['bg-amber-400/10', 'bg-orange-400/10'],
  ['bg-amber-500', 'bg-orange-600'],
  ['bg-amber-400', 'bg-orange-500'],
  ['hover:bg-amber-400', 'hover:bg-orange-500'],
  ['hover:bg-amber-500', 'hover:bg-orange-500'],
  ['hover:bg-emerald-400', 'hover:bg-orange-500'],
  ['hover:bg-emerald-100', 'hover:bg-orange-100'],
  
  // Text
  ['text-amber-600', 'text-orange-600'],
  ['text-amber-500', 'text-orange-500'],
  ['text-amber-400', 'text-orange-400'],
  
  // Borders
  ['border-amber-500/20', 'border-orange-500/20'],
  ['border-amber-500/25', 'border-orange-500/25'],
  ['border-amber-500/30', 'border-orange-500/30'],
  ['border-amber-500', 'border-orange-500'],
  ['border-amber-400', 'border-orange-400'],
  
  // Gradients using amber
  ['from-amber-500 to-yellow-600', 'from-orange-600 to-orange-500'],
  ['from-amber-500', 'from-orange-600'],
  ['to-amber-500', 'to-orange-500'],
  
  // ---- TEAL → ORANGE ----
  ['bg-teal-500/10', 'bg-orange-500/10'],
  ['bg-teal-500/15', 'bg-orange-500/15'],
  ['bg-teal-500/20', 'bg-orange-500/20'],
  ['text-teal-600', 'text-orange-600'],
  ['text-teal-500', 'text-orange-500'],
  ['text-teal-400', 'text-orange-400'],
  ['border-teal-500/20', 'border-orange-500/20'],
  ['border-teal-500/30', 'border-orange-500/30'],
  
  // ---- EMERALD → ORANGE (for action elements) ----
  ['bg-emerald-500', 'bg-orange-600'],
  ['bg-emerald-400', 'bg-orange-500'],
  ['bg-emerald-500/10', 'bg-orange-500/10'],
  ['text-emerald-500', 'text-orange-500'],
  ['text-emerald-600', 'text-orange-600'],
  ['text-emerald-400', 'text-orange-400'],
  ['text-emerald-700', 'text-orange-700'],
  ['border-emerald-500', 'border-orange-500'],
  ['from-emerald-500 to-emerald-400', 'from-orange-600 to-orange-500'],
  ['from-emerald-500', 'from-orange-600'],
  ['to-emerald-400', 'to-orange-500'],
  ['!border-l-emerald-500', '!border-l-orange-500'],
  ['border-emerald-400/10', 'border-orange-400/10'],
  
  // ---- PURPLE → ORANGE ----
  ['bg-purple-500/10', 'bg-orange-500/10'],
  ['text-purple-500', 'text-orange-500'],
  ['text-purple-400', 'text-orange-400'],
  ['border-purple-500/20', 'border-orange-500/20'],
  ['border-purple-800/60', 'border-orange-500/20'],
  
  // ---- YELLOW → ORANGE ----
  ['bg-yellow-500', 'bg-orange-600'],
  ['text-yellow-500', 'text-orange-500'],
  ['text-yellow-400', 'text-orange-400'],
  ['text-yellow-600', 'text-orange-600'],
  ['border-yellow-500', 'border-orange-500'],
  ['from-yellow-500', 'from-orange-500'],
  ['to-yellow-600', 'to-orange-600'],
  
  // text-slate-950 on orange buttons → text-white for better contrast on orange
  // (amber was light enough for dark text, orange is not)
];

let totalChanges = 0;

for (const filePath of files) {
  if (!fs.existsSync(filePath)) {
    console.log(`SKIP: ${filePath} not found`);
    continue;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');
  const original = content;
  let fileChanges = 0;
  
  for (const [search, replace] of replacements) {
    const count = content.split(search).length - 1;
    if (count > 0) {
      content = content.replaceAll(search, replace);
      fileChanges += count;
    }
  }
  
  if (fileChanges > 0) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ ${filePath}: ${fileChanges} replacements`);
    totalChanges += fileChanges;
  } else {
    console.log(`  ${filePath}: no changes needed`);
  }
}

console.log(`\nTotal: ${totalChanges} replacements across all files`);

