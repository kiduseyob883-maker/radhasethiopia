# Radha's Indian Restaurant & Bar

Official website for **Radha's Indian Restaurant & Bar** (Bole Japan, Addis Ababa) — built with TanStack Start, React 19, Tailwind CSS v4, and shadcn/ui.

## Tech stack

- TanStack Start v1 (SSR React framework)
- Vite 7
- React 19
- Tailwind CSS v4
- shadcn/ui + Radix primitives
- TypeScript (strict)

## Local development

Requires Node.js 20+.

```bash
npm install
npm run dev
```

The dev server runs on http://localhost:8080 (or the next available port).

## Build

```bash
npm run build       # production build
npm run preview     # preview the production build
```

The production build outputs to `.output/` (server) and `.output/public/` (static assets), produced by TanStack Start's Nitro target.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository into Vercel — no manual configuration needed; `vercel.json` is included.
3. Vercel will run `npm install` then `npm run build` and serve from `.output/public`.

The TanStack Start build defaults to a Cloudflare-compatible Nitro preset, which Vercel serves correctly via its static + edge runtime.

## Project structure

```
src/
  routes/          # File-based routes (TanStack Router)
    __root.tsx     # Root layout (html/head/body shell)
    index.tsx      # Home page (full restaurant site)
  components/ui/   # shadcn/ui components
  data/menu.ts     # Full menu (35 categories, 235 items)
  config/site.ts   # Site metadata
  assets/          # Image assets
  styles.css       # Tailwind v4 entry + design tokens
  router.tsx
  server.ts
  start.ts
```

## Menu data

The menu in `src/data/menu.ts` is sourced from the restaurant's official takeaseat.io listing. Food images are served from the takeaseat public CDN. Drink categories (Beer, Cocktails, Shots, Wine, Whisky, Rum, Gin, Vodka, Champagne) intentionally do not display images.

## License

© Radha's Indian Restaurant & Bar. All rights reserved.
