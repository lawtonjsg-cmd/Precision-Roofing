# Precision Roofing Alabama website

The rebuilt marketing site for Precision Roofing Alabama LLC (Opelika, AL): Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4, built to the December 2026 cinematic website brief.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Lint with `npm run lint`, type-check with `npx tsc --noEmit`, and build with `npm run build`.

Copy `.env.example` to `.env.local` to connect the inspection form (one email provider key). Without it the form tells visitors to call and never reports a false success.

## Read next

| Document | What it covers |
|---|---|
| [IMPLEMENTATION-SUMMARY.md](IMPLEMENTATION-SUMMARY.md) | What was built, decisions, test results, what is still missing |
| [README-CONTENT.md](README-CONTENT.md) | How to change copy, facts, photos, projects and reviews |
| [ASSET-REQUIREMENTS.md](ASSET-REQUIREMENTS.md) | The drone footage, photographs and brand files still needed, with exact specs |
| [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) | Colors, type, spacing, components and the rules behind them |
| [PRODUCT.md](PRODUCT.md) | Product context: audience, markets, facts and their sources |

## Layout

```
src/app/            routes (one folder per page), sitemap, robots, the lead API
src/components/site homepage sections, interior page system, header, footer, form
src/components/ui   shadcn primitives (accordion, sheet, navigation menu, button)
src/data/           every fact and every line of copy
src/media/          photographs and brand files, indexed in src/media/index.ts
src/fonts/          self-hosted Source Serif 4 and Plus Jakarta Sans
src/lib/            metadata, structured data, validation, tracking helpers
src/proxy.ts        real 404s for unknown project URLs
public/video/       hero film (switched off until the drone footage arrives; the hero opens on a photograph)
```

Local and preview deployments are never indexable; only the production Vercel deployment sends indexable headers and loads the conversion tags. Deploying to the live domain is the company's decision.
