import fs from 'node:fs';

// Second pass: fix remaining issues

const fixes = [
  {
    file: 'src/pages/admin/profil.astro',
    replacements: [
      ['from-emerald-400 to-emerald-600', 'from-orange-600 to-orange-500'],
      ['from-emerald-400', 'from-orange-600'],
      ["'.bg-gradient-to-br.from-emerald-400'", "'.bg-gradient-to-br.from-orange-600'"],
      ['text-amber-700', 'text-orange-700'],
      ['text-yellow-700', 'text-orange-700'],
    ]
  },
  {
    file: 'src/pages/admin/index.astro',
    replacements: [
      ['border-emerald-400', 'border-orange-500'],
    ]
  },
];

// Also fix text-slate-950 on orange buttons → text-white across ALL admin files
const allFiles = [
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

let totalChanges = 0;

// Apply specific fixes
for (const { file, replacements } of fixes) {
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf8');
  let count = 0;
  for (const [search, replace] of replacements) {
    const n = content.split(search).length - 1;
    if (n > 0) {
      content = content.replaceAll(search, replace);
      count += n;
    }
  }
  if (count > 0) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`✓ ${file}: ${count} specific fixes`);
    totalChanges += count;
  }
}

// Fix text-slate-950 on orange bg buttons → text-white
// We need to be careful: only replace text-slate-950 when it appears alongside bg-orange
for (const f of allFiles) {
  if (!fs.existsSync(f)) continue;
  let content = fs.readFileSync(f, 'utf8');
  const original = content;
  
  // Replace text-slate-950 that appears in a class with bg-orange (same attribute)
  content = content.replace(
    /class="([^"]*bg-orange-[56]00[^"]*?)text-slate-950([^"]*)"/g,
    'class="$1text-white$2"'
  );
  
  // Also handle inline JS string templates with bg-orange and text-slate-950
  content = content.replace(
    /'([^']*bg-orange-[56]00[^']*?)text-slate-950([^']*)'/g,
    "'$1text-white$2'"
  );
  
  if (content !== original) {
    fs.writeFileSync(f, content, 'utf8');
    const diff = original.split('text-slate-950').length - content.split('text-slate-950').length;
    console.log(`✓ ${f}: ${diff} text-slate-950→text-white fixes`);
    totalChanges += diff;
  }
}

console.log(`\nTotal second pass: ${totalChanges} fixes`);

