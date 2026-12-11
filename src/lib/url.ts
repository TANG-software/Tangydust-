// Resolves a site path against the configured base (e.g. '/Tangydust/' on GitHub Pages).
// Page paths get a trailing slash so they match Astro's directory build output
// exactly; asset paths (anything with a file extension) are left alone.
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

export const href = (path = '/'): string => {
  const match = path.match(/^([^?#]*)([?#].*)?$/);
  let target = match?.[1] ?? '/';
  const suffix = match?.[2] ?? '';

  const isFile = /\.[a-z0-9]{2,5}$/i.test(target);
  if (target !== '/' && !isFile && !target.endsWith('/')) {
    target += '/';
  }

  return `${BASE}${target}${suffix}`;
};

export const absolute = (path = '/'): string => {
  const origin = (import.meta.env.SITE || 'https://tangydust.onrender.com').replace(/\/+$/, '');
  return `${origin}${href(path)}`;
};
