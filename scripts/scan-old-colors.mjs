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

const pattern = /amber-|yellow-|emerald-|purple-|teal-/;

for (const f of adminFiles) {
  if (!fs.existsSync(f)) continue;
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  const matches = [];
  lines.forEach((line, i) => {
    if (pattern.test(line)) {
      matches.push(`  L${i+1}: ${line.trim().substring(0, 140)}`);
    }
  });
  if (matches.length > 0) {
    console.log(`\n=== ${f} (${matches.length} matches) ===`);
    matches.forEach(m => console.log(m));
  }
}

