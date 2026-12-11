# tangydust

The personal site of **tangydust** (Nirvan) — a 14-year-old self-taught developer in India
who builds free software on his own.

Live at **[tangydust.netlify.app](https://tangydust.netlify.app)** and on
**[GitHub Pages](https://tang-software.github.io/Tangydust/)**.

## What's in here

| Route | Page |
| --- | --- |
| `/` | Home — hero, stats, selected work, principles, timeline, contact |
| `/projects/metangy` | Case study: AI health assistant in 50+ languages |
| `/projects/vitar-edit` | Case study: browser video editor, no watermark |
| `/about` | The person behind the projects |
| `/404` | Not found |

## Stack

- **[Astro 5](https://astro.build)** — static output, zero JavaScript by default
- Self-hosted webfonts (Instrument Serif, Inter, JetBrains Mono) — no third-party requests
- CSS-drawn app previews instead of screenshots — instant load, sharp on every screen
- `@astrojs/sitemap` for `sitemap-index.xml`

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

## Deploying

**Netlify** — connect this repo; `netlify.toml` sets the build command and publish directory.

**GitHub Pages** — push to `main`; `.github/workflows/deploy.yml` builds with
`BASE_PATH=/Tangydust/` and publishes. Enable *Settings → Pages → Source: GitHub Actions* once.

The `SITE_URL` environment variable controls canonical links and the sitemap. It defaults to
the Netlify domain, so both hosts point search engines at one address.

## Licence

Site code: MIT. The name, writing and project descriptions belong to tangydust.
