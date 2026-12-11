// Resolves a site path against the configured base (e.g. '/Tangydust/' on GitHub Pages).
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

export const href = (path = '/'): string => {
  if (path === '/') return `${BASE}/`;
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
};

export const absolute = (path = '/'): string => {
  const origin = (import.meta.env.SITE || 'https://tangydust.netlify.app').replace(/\/+$/, '');
  return `${origin}${href(path)}`;
};
