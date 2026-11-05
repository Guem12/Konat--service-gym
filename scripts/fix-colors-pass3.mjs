import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== 'node_modules' && entry.name !== '.vercel') {
      results.push(...walk(full));
    } else if (entry.isFile() && entry.name.endsWith('.astro')) {
      results.push(full);
    }
  }
  return results;
}

const files = walk('src');
let totalChanges = 0;

const replacements = [
  // Layout.astro specific
  ['bg-gradient-to-r from-amber-500 via-amber-400 to-orange-600', 'bg-orange-600'],
  ['bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-600 bg-clip-text text-transparent', 'text-orange-500'],
  ['bg-purple-100/70', 'bg-orange-100/70'],
  ['hover:bg-purple-100', 'hover:bg-orange-100'],
  ['bg-purple-950/70', 'bg-orange-950/70'],
  ['border-purple-900/30', 'border-orange-900/30'],
  ['border-purple-900/40', 'border-orange-900/40'],
  ['border-purple-900/60', 'border-orange-900/60'],
  ['bg-purple-600/15', 'bg-orange-600/15'],
  ['bg-purple-400', 'bg-orange-400'],
  ['bg-purple-950/30', 'bg-zinc-900/30'],
  ['bg-purple-950/50', 'bg-zinc-900/50'],
  ['divide-purple-900/30', 'divide-zinc-800/40'],
  ['hover:bg-purple-950/30', 'hover:bg-zinc-900/30'],
  ['text-purple-900', 'text-orange-900'],
  ['bg-[#1c1233]', 'bg-zinc-800'],
  ['hover:bg-[#251842]', 'hover:bg-zinc-700'],
  ['bg-[#150d24]', 'bg-zinc-900'],

  // AvisClients.astro
  ['bg-amber-50', 'bg-orange-50'],
  ['hover:bg-purple-100', 'hover:bg-orange-100'],
  ['from-amber-400 to-orange-600', 'from-orange-600 to-orange-500'],

  // Remaining emerald
  ['shadow-emerald', 'shadow-orange'],
  ['bg-emerald-400', 'bg-orange-500'],
  ['border-emerald-400/20', 'border-orange-400/20'],
  ['border-emerald-400/10', 'border-orange-400/10'],
  ['from-emerald-500/15', 'from-orange-500/15'],
  ['hover:bg-emerald-800/50', 'hover:bg-orange-800/50'],
  ['dark:hover:bg-emerald-800/50', 'dark:hover:bg-orange-800/50'],

  // Remaining amber
  ['from-amber-400', 'from-orange-500'],
  ['via-amber-400', 'via-orange-500'],
  ['from-amber-500', 'from-orange-600'],
  ['via-amber-500', 'via-orange-500'],
  ['from-amber-600', 'from-orange-600'],
  ['to-yellow-600', 'to-orange-600'],
  ['amber-50', 'orange-50'],
  
  // profil.astro text-slate-950 inside gradient
  // already handled
];

for (const f of files) {
  let content = fs.readFileSync(f, 'utf8');
  const original = content;
  let count = 0;

  for (const [search, replace] of replacements) {
    const n = content.split(search).length - 1;
    if (n > 0) {
      content = content.replaceAll(search, replace);
      count += n;
    }
  }

  if (count > 0) {
    fs.writeFileSync(f, content, 'utf8');
    const rel = path.relative('src', f).replace(/\\/g, '/');
    console.log(`✓ src/${rel}: ${count} fixes`);
    totalChanges += count;
  }
}

console.log(`\nTotal pass 3: ${totalChanges} fixes`);

