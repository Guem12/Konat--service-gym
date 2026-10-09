import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // « hybrid » : les pages vitrine et admin restent pré-générées (statiques, rapides),
  // seules les routes /api/** tournent côté serveur (fonctions Netlify + Netlify Blobs).
  output: 'hybrid',
  adapter: netlify(),
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover'
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

