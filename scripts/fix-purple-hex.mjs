import fs from 'node:fs';
import path from 'node:path';

// Replace all violet-tinted hex dark colors with pure blacks
// #121217 (dark violet-gray) → #111111
// #181820 (dark violet-gray) → #181818
// #0d0d11 (dark violet-blue) → #0d0d0d
// #22222d (dark violet hover) → #222222
// #09090b (near-black violet) → #0a0a0a
// #0b0612 (deep violet) → #0a0a0a
// #150d24 (purple-dark) → #0a0a0a

const colorMap = [
  ['#121217', '#111111'],
  ['#181820', '#181818'],
  ['#0d0d11', '#0d0d0d'],
  ['#22222d', '#222222'],
  ['#09090b', '#0a0a0a'],
  ['#0b0612', '#0a0a0a'],
  ['#150d24', '#0a0a0a'],
  ['#0e0718', '#0a0a0a'],
];

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== 'node_modules' && entry.name !== '.vercel') {
      results.push(...walk(full));
    } else if (entry.isFile() && (entry.name.endsWith('.astro') || entry.name.endsWith('.css') || entry.name.endsWith('.ts'))) {
      results.push(full);
    }
  }
  return results;
}

const files = [
  ...walk('src'),
];

let total = 0;

for (const f of files) {
  let content = fs.readFileSync(f, 'utf8');
  const original = content;
  let count = 0;
  for (const [from, to] of colorMap) {
    const n = content.split(from).length - 1;
    if (n > 0) {
      content = content.replaceAll(from, to);
      count += n;
    }
  }
  if (count > 0) {
    fs.writeFileSync(f, content, 'utf8');
    const rel = path.relative('src', f).replace(/\\/g, '/');
    console.log(`✓ src/${rel}: ${count} hex replacements`);
    total += count;
  }
}

// Also update inline CSS in Layout.astro
const layoutPath = 'src/layouts/Layout.astro';
let layout = fs.readFileSync(layoutPath, 'utf8');
// Update body background-color CSS
layout = layout.replace('background-color: #09090b;', 'background-color: #0a0a0a;');
layout = layout.replace('background-color: #0a0a0a;', 'background-color: #0a0a0a;');
fs.writeFileSync(layoutPath, layout, 'utf8');

console.log(`\nTotal: ${total} replacements`);

