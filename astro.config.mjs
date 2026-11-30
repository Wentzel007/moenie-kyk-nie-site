import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://moeniekyknie.com',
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
