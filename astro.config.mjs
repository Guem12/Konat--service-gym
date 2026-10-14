import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // « hybrid » : les pages vitrine et admin restent pré-générées (statiques, rapides),
  // seules les routes /api/** tournent côté serveur (Pages Functions + Cloudflare KV).
  output: 'hybrid',
  // `platformProxy` : en `astro dev`, les bindings de wrangler.toml (KV)
  // sont injectés dans locals.runtime.env — même code que sur Cloudflare.
  adapter: cloudflare({ platformProxy: { enabled: true } }),
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover'
  },
  vite: {
    plugins: [tailwindcss()],
    // Modules Node natifs : externalisés, résolus par workerd au runtime
    // (flag nodejs_compat de wrangler.toml). Bundlés, le build échouerait.
    ssr: {
      external: ['node:crypto', 'node:fs', 'node:path'],
    },
  },
});
