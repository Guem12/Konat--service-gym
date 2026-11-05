import fs from 'node:fs';

const filePath = 'src/layouts/Layout.astro';
let content = fs.readFileSync(filePath, 'utf8');

// 1. Update mobile whatsapp button
content = content.replace(
  /class="min-h-\[48px\] flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-orange-600[^"]*"/g,
  'class="min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-500 active:scale-95 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-600/30 transition border border-orange-500"'
);

// 2. Update cart counter
content = content.replace(
  /bg-gradient-to-r from-amber-400 to-orange-600 text-slate-950/g,
  'bg-orange-600 text-white'
);

// 3. Update cart button purple border
content = content.replace(/border-purple-800\/60/g, 'border-white/10 hover:border-orange-500/50');

// 4. Update desktop floating whatsapp button
content = content.replace(
  /class="hidden lg:flex js-wa-fab fixed bottom-8 right-8 z-40 items-center justify-center gap-2\.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-orange-600[^"]*"/g,
  'class="hidden lg:flex js-wa-fab fixed bottom-8 right-8 z-40 items-center justify-center gap-2.5 rounded-full bg-orange-600 hover:bg-orange-500 px-6 py-3.5 font-black text-white shadow-2xl shadow-orange-600/40 hover:scale-105 transition active:scale-95 border border-orange-500 uppercase tracking-wider text-xs"'
);

// 5. Replace any remaining amber references in Layout.astro
content = content.replace(/from-amber-400 via-amber-300 to-orange-600/g, 'bg-orange-600');
content = content.replace(/border-amber-300/g, 'border-orange-500');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Layout.astro updated successfully');

