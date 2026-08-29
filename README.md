# Harmony for Youth

Website for **Harmony for Youth**, a nonprofit youth music & arts charity in
Sarnia–Lambton, Ontario. Built with [Astro](https://astro.build) + Tailwind CSS,
deployed as a fast, fully-owned static site.

📋 **Read [`PROJECT.md`](./PROJECT.md) first** — it's the full project brief
(brand, sitemap, programs, forms, donations, domain, and open items).

## Getting started

```bash
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

## Project structure

```
src/
  layouts/   BaseLayout.astro   — <head>, fonts, header + footer wrapper
  components/ Header.astro       — primary nav + Donate button
              Footer.astro       — sponsor strip, contact, Facebook, Donate
  pages/     index.astro         — homepage (scaffold placeholder for now)
tailwind.config.mjs              — brand tokens: navy, mustard, cream + fonts
```

## Status

🚧 **Scaffold stage.** Brand system, navigation, and footer are in place. Real
pages come next — see the sitemap and open items in `PROJECT.md`.
