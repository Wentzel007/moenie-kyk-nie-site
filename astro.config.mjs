import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Official address. A dedicated domain later is this one line (and `base` below
  // only if the game should move off /moeniekyknie).
  site: 'https://soulnine.app',
  // No trailing slash here. trailingSlash: 'always' adds it, so every page is
  // /moeniekyknie/, /moeniekyknie/af/, /moeniekyknie/press/, /moeniekyknie/af/press/.
  base: '/moeniekyknie',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [sitemap()],
  vite: {
    build: {
      // The Steam trailer player is a separate file, loaded only after a tap.
      chunkSizeWarningLimit: 800,
    },
  },
});
