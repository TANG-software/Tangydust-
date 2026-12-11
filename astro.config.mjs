import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Primary public URL — used for canonical links, sitemap and OG tags.
const SITE_URL = process.env.SITE_URL || 'https://tangydust.netlify.app';
// '/Tangydust/' on GitHub Pages, '/' on Netlify.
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
