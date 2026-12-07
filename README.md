# Marvin Veliz — Portfolio

Personal portfolio site for Marvin Veliz, WordPress Developer. Built with [Astro](https://astro.build) as a fully static site: no CMS, no tracking scripts, no client-side framework.

## Requirements

- Node.js 22.12+ (or any version supported by the installed Astro release)
- npm

## Install

```bash
npm install
```

## Develop

```bash
npm run dev        # http://0.0.0.0:8080 with hot reload
```

## Build

```bash
npm run build      # outputs the static site to dist/
```

Set your real domain at build time so canonical URLs, Open Graph tags, `robots.txt` and the sitemap point to the right place:

```bash
SITE_URL=https://your-domain.com npm run build
```

(Or change the default `SITE_URL` in `astro.config.mjs`.)

## Preview the production build

```bash
npm run preview    # serves dist/ on http://0.0.0.0:8080
```

### Google Cloud Shell

Both `dev` and `preview` listen on `0.0.0.0:8080`, and `astro.config.mjs` allows `*.cloudshell.dev` hosts, so **Web Preview → Preview on port 8080** works out of the box. If your preview URL uses a different domain, add it to the `allowedHosts` array in `astro.config.mjs`.

## Editing content

Almost all text lives in **`src/data/site.ts`**: services, process steps, AI workflow, case studies, toolkit and contact links.

- **Contact links** are placeholders: update `contact.email`, `contact.linkedin` and `contact.github`.
- Section layouts are in `src/components/`, global styles and design tokens in `src/styles/global.css` (change `--accent` to re-theme).
- Favicon and Open Graph image: edit `public/favicon.svg` or `scripts/generate-images.mjs`, then run `node scripts/generate-images.mjs` to regenerate the PNGs.

## Deploy

`dist/` is plain static HTML/CSS/JS, so it can be hosted anywhere:

- **Netlify**: build command `npm run build`, publish directory `dist`.
- **Vercel**: framework preset "Astro" (auto-detected), output `dist`.
- **Cloudflare Pages**: build command `npm run build`, output directory `dist`.
- **GitHub Pages**: use the official [`withastro/action`](https://github.com/withastro/action) workflow.
- **Any web server / cPanel**: run `npm run build` and upload the contents of `dist/` to the web root (e.g. `public_html/`).

Remember to set the `SITE_URL` environment variable on your host to your production domain.

## Project structure

```
├── astro.config.mjs        # site URL, static output, sitemap, server/preview host + port
├── public/                 # favicon, og.png, static assets
├── scripts/                # image generation helper
└── src/
    ├── components/         # one component per section
    ├── data/site.ts        # all editable content
    ├── layouts/Base.astro  # <head>, SEO / Open Graph tags, reveal-on-scroll script
    ├── pages/              # index.astro, robots.txt
    └── styles/global.css   # design tokens + shared styles
```
