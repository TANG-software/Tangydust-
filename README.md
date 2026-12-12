# tangydust

The personal site of **tangydust** (Nirvan) — a 14-year-old self-taught developer in India
who builds free software on his own.

Deployed on **Render** as a static site. The build also works on GitHub Pages and Netlify.

## What's in here

| Route | Page |
| --- | --- |
| `/` | Home — hero, stats, every project newest-first, principles, timeline, contact |
| `/vitar-edit` | Project page: browser video editor, no watermark |
| `/metangy` | Project page: AI health assistant in 50+ languages |
| `/about` | The person behind the projects |
| `/privacy` | Privacy policy — what the site does and does not collect |
| `/404` | Not found (served automatically by Render) |

Old `/projects/<slug>` URLs 301 to the new root-level ones — see `public/_redirects`.

## Adding a project

Everything is driven by `src/data/site.ts`. Add one object to `rawProjects` and the site
builds a page at `/<slug>` plus a card on the home page, in date order, with no other
edits:

```ts
{
  slug: 'my-project',        // becomes /my-project
  name: 'My Project',
  date: '2026-12-20',        // ISO — newest sorts to the top
  displayDate: 'December 2026',
  tagline: 'One line, no full stop.',
  summary: 'Two or three sentences for the card and the meta description.',
  url: 'https://…',          // optional live link
  repoUrl: 'https://…',      // optional, only if the repo is public
  features: [], howItWorks: [], stats: [], tech: [], story: [],
  ogImage: '/og/og-default.jpg',
}
```

## Stack

- **[Astro 7](https://astro.build)** — static output, zero JavaScript by default
- **Node 22+** — required by Astro 6 and 7 (`engines` in `package.json`)
- Self-hosted webfonts (Instrument Serif, Inter, JetBrains Mono) — no third-party requests
- CSS-drawn app previews instead of screenshots — instant load, sharp on every screen
- `@astrojs/sitemap` for `sitemap-index.xml`

## Security

`public/_headers` sets, on every response:

- `Content-Security-Policy` — `script-src 'self'` plus SHA-256 hashes for the three inline
  scripts. No `unsafe-inline` for scripts, no third-party origins allowed at all.
- `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`,
  `X-Frame-Options`, `frame-ancestors 'none'`, `Permissions-Policy`

**If you edit an inline `<script>` in `src/layouts/Base.astro` or `src/components/Header.astro`,
its hash changes and the CSP will block it** — the page will render but animations stop.
Recompute the hashes with:

```bash
npm run build
python3 - <<'PY'
import re, hashlib, base64
h = open('dist/index.html', encoding='utf-8').read()
for a, b in re.findall(r'<script([^>]*)>(.*?)</script>', h, re.S):
    if 'application/ld+json' in a or 'src=' in a:
        continue
    print("'sha256-%s'" % base64.b64encode(hashlib.sha256(b.encode()).digest()).decode())
PY
```

Then paste the three values into the `script-src` line in `public/_headers`.

`npm audit` reports 0 vulnerabilities. `css-what` is pinned to `^8.1.0` via `overrides` to
keep a patched version under Astro's SVG tooling.

## Deploying to Render

**Blueprint (recommended):** in the Render dashboard choose *New → Blueprint* and point it at
this repo. `render.yaml` sets everything up:

- build command `npm ci && npm run build`
- publish directory `dist`
- Node 20

**Manual:** *New → Static Site*, connect this repo, then set

| Setting | Value |
| --- | --- |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |
| Environment variable | `NODE_VERSION` = `20` |

### Canonical URLs

The build uses `RENDER_EXTERNAL_URL`, which Render injects automatically, so canonical
links, the sitemap and Open Graph tags point at your real URL on the first deploy with no
configuration.

To use a **custom domain**, add an environment variable `SITE_URL` set to the full URL
(e.g. `https://tangydust.com`) and redeploy. That value wins over everything else.

`public/_headers` sets security and cache headers. `public/_redirects` handles `/work` and
`/projects` → `/#work`.

## SEO

- Unique `<title>` and meta description on every page
- Canonical URLs, Open Graph and Twitter card tags with a generated 1200×630 image
- JSON-LD: `Person`, `WebSite`, `SoftwareApplication` per project, `BreadcrumbList`
- `robots.txt` served as an Astro endpoint so the sitemap URL is always correct
- Semantic landmarks, skip link, one `<h1>` per page, `prefers-reduced-motion` respected

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview
```

## Other hosts

- **GitHub Pages** — `.github/workflows/deploy.yml` builds with `BASE_PATH=/<repo>/` and
  publishes. Enable *Settings → Pages → Source: GitHub Actions* once.
- **Netlify** — `netlify.toml` sets the build command and publish directory.

## Licence

Site code: MIT. The name, writing and project descriptions belong to tangydust.
