import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Primary public URL — used for canonical links, sitemap and OG tags.
// Render injects RENDER_EXTERNAL_URL at build time, so the canonical URL is
// correct automatically on the first deploy. Override with SITE_URL for a
// custom domain.
const SITE_URL =
  process.env.SITE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  'https://tangydust.onrender.com';
// '/Tangydust/' on GitHub Pages, '/' on Render and Netlify.
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  integrations: [
    sitemap({
      // Canonical URLs always live at the site root, even when the build is
      // published under a sub-path (GitHub Pages), so strip the base again.
      serialize(item) {
        const url = new URL(item.url);
        const base = BASE_PATH.replace(/\/+$/, '');
        if (base && url.pathname.startsWith(base)) {
          url.pathname = url.pathname.slice(base.length) || '/';
        }
        item.url = url.href;
        return item;
      },
    }),
  ],
  compressHTML: true,
});
