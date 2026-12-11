import type { APIRoute } from 'astro';

// Canonical origin — the sitemap lives at the site root, never under the
// GitHub Pages sub-path, so BASE_URL is deliberately not used here.
const SITE = (import.meta.env.SITE || 'https://tangydust.onrender.com').replace(/\/+$/, '');

export const GET: APIRoute = () => {
  const body = `# tangydust — robots.txt
User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap-index.xml
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
