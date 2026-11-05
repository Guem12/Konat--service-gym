import fs from 'node:fs';
import path from 'node:path';

// Scan ALL .astro files for remaining old color refs
const pattern = /amber-|yellow-[3-9]|emerald-|purple-|teal-/;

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
let totalMatches = 0;

for (const f of files) {
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  const matches = [];
  lines.forEach((line, i) => {
    if (pattern.test(line)) {
      matches.push(`  L${i+1}: ${line.trim().substring(0, 160)}`);
    }
  });
  if (matches.length > 0) {
    const rel = path.relative('src', f).replace(/\\/g, '/');
    console.log(`\n=== src/${rel} (${matches.length}) ===`);
    matches.forEach(m => console.log(m));
    totalMatches += matches.length;
  }
}

console.log(`\nTotal remaining: ${totalMatches} lines with old colors`);

