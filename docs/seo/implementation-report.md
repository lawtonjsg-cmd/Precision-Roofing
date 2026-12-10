# Implementation report

Work done 9 December 2026 in the Next.js codebase, committed locally and **not deployed**. The pre-rebuild checkpoint is the git tag `pre-seo-rebuild-2026-12-09` (commit 1b7c075); `git diff pre-seo-rebuild-2026-12-09` shows every change.

## 1. What changed, by file

### New data
- `src/data/city-pages.ts`: 12 service-by-city pages and 2 town pages, each with its own H1, title, description, lead, caption, two local paragraphs and three local FAQs. Every local statement repeats something already published on the metro page or a project page.
- `src/data/topic-pages.ts`: `/insurance-claims`, `/roof-cost-alabama`, `/fortified-roof-alabama`, `/commercial-roofing`, `/emergency-roof-repair` as `LongPage` records, plus the FAQ hub (24 questions in six groups). FORTIFIED and grant facts are limited to what fortifiedhome.org and strengthenalabamahomes.com stated on 9 December 2026 and say so on the page.

### New routes and templates
- `src/app/[slug]/page.tsx` renders the 14 city and town pages (static params, prerendered at build). `src/components/site/page/city-page.tsx` is the template.
- `src/app/faq/page.tsx` is the FAQ hub; `src/app/{insurance-claims,roof-cost-alabama,fortified-roof-alabama,commercial-roofing,emergency-roof-repair}/page.tsx` are thin wrappers over the existing `LongPageView`.
- `src/components/site/page/finished-roofs.tsx` and `link-rows.tsx`: the documented-roof rows and link rows shared by metro, city and town pages. `AreaServiceLinks` in `service-links.tsx` sends each metro's service rows to the city-specific page where one exists.

### Revised pages
- Home: title "Roofers in Opelika, AL | Precision Roofing Alabama", hero eyebrow "Roofers in Opelika, AL, serving all of Alabama" (the tagline H1 is kept), WebPage JSON-LD.
- Metros: Montgomery, Birmingham, Huntsville and Baldwin County retitled "Roofers in <City>, AL" (title and H1) to match the volume data; service rows link the city pages; town lists link Prattville and Fairhope; a line links `/insurance-claims`; WebPage JSON-LD.
- `/storm-damage`: retitled "Storm Damage Roof Repair in Alabama"; the Alabama-law prose and four claim-process FAQs moved to `/insurance-claims`; a guide line points there; a repair-vs-claim prose block and a wind-repair FAQ added.
- Four service pages: a "By city" block linking their city variants; WebPage JSON-LD.
- `/services`: an "Also" block listing commercial, emergency, FORTIFIED, claims and cost; ItemList covers six services.
- About: title "About Us | Precision Roofing Alabama, Opelika" so `/auburn-opelika` owns "Opelika roofers".
- Project pages: default title "<Town>, AL <Service> Project | Precision Roofing"; a link to the metro's service-city page; ImageObject list in the CreativeWork.
- Footer: "Insurance claims" and "FAQ" added to the short navigation list.
- Descriptions on nine existing pages trimmed to 155 characters or fewer.

### Schema (`src/lib/seo.ts`)
- `WebSite` node (root layout), `webPageJsonLd` helper, `serviceNodeJsonLd` helper, `@id` on every Service node, OfferCatalog extended to seven services and pointing at the same `@id`s, AboutPage/ContactPage/CreativeWork `isPartOf` → the WebSite `@id`, project images as ImageObject with captions. Inventory in `schema-inventory.md`.

### Technical
- `next.config.ts`: the 301 from `/insurance-claims` to `/storm-damage` removed; `/insurance-claims.html` now points at the restored page. All other redirects unchanged (`redirect-map.csv`).
- `src/app/sitemap.ts`: 50 URLs, `lastModified` 2026-12-09 for new and revised pages and 2026-12-07 for untouched ones, as literals (Cache Components forbids reading the clock).
- `src/proxy.ts`: the matcher now covers single-segment paths. Unknown top-level paths return a real 404 status instead of the streamed 200 soft 404 that a root dynamic segment would otherwise produce. `staticRoutes` must be updated when a new top-level folder is added; the validation crawl checks it.
- `public/llms.txt`: new services, guides, FAQ, city-page pattern and town pages added.

## 2. What was deliberately not done
- No change to the header (four links, owner decision), the hero tagline, the homepage sections, the forms, the tracking IDs, the analytics or any `.env` value.
- No new photos: every new page uses a photograph already in `src/media` whose alt text and caption already describe it. Huntsville pages state that no Huntsville roof is documented yet.
- No prices, no customer names, no street addresses, no review markup, no 24/7 claim, no IBHS-listed-provider claim, no flat-roof claim.
- `services` stays at four entries so the homepage rail, the services stepper, the inspection form options and the OfferCatalog order are unchanged; the new services hang off `topicPages`.
- Suburb pages for Hoover, Trussville, Madison, Daphne, Foley and Phenix City were not created (no documented roof there yet; see `site-architecture.md` rule 4 and the roadmap).

## 3. Verification
See `validation-report.md`: type check, lint, production build, a crawl of all 50 URLs and every internal link, redirect and 404 checks, JSON-LD parsing, Lighthouse on five pages.

## 4. To deploy
1. Review the diff and the new copy in `src/data/city-pages.ts` and `src/data/topic-pages.ts`.
2. `git archive HEAD | tar -x -C ../Precision-Roofing-deploy/deploy`, commit there, and push to `lawtonjsg-cmd/Precision-Roofing` only on the owner's explicit go-ahead. Vercel builds `main`.
3. After the deploy: resubmit the sitemap in Search Console and Bing Webmaster, request indexing for the 20 new URLs, run the Rich Results Test on one page of each type, and update the Opelika Google Business Profile website link if it does not already point at the homepage.
