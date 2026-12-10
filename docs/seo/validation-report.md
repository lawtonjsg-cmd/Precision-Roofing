# Validation report

Run 9 December 2026 against the production build (`VERCEL_ENV=production npx next build`, then `next start` on port 3100 on the development Mac). Nothing was deployed; the live site is unchanged until the owner approves a push.

## 1. Build and static checks

| Check | Result |
|---|---|
| `npx tsc --noEmit -p .` | passes |
| `npx eslint` on every changed and new file | passes, no warnings |
| `VERCEL_ENV=production npx next build` | passes; 43 routes, the 14 city and town pages prerendered under `/[slug]`, the 8 project pages under `/projects/[slug]` |
| Forms, tracking IDs, analytics, `.env` | untouched (no diff in `src/components/site/tracking.tsx`, `contact-panel.tsx`, `src/app/api/`, `src/data/business.ts`) |

## 2. Crawl of the built site (script `crawl.py`, Python standard library)

| Check | Result |
|---|---|
| Sitemap | 200, 50 URLs, each with a `lastmod` of 2026-12-09 (new and revised) or 2026-12-07 |
| Every sitemap URL | 50 of 50 return 200 |
| Every internal link found on those pages | 0 broken; every linked path is in the sitemap; every sitemap URL has at least one inbound link (no orphans) |
| Titles | 50 unique, all 60 characters or fewer |
| Meta descriptions | 50 unique, all 155 characters or fewer (`/terms` is 68, deliberately short) |
| H1 | exactly one on every page, all unique |
| Canonical | self-referencing on every page |
| Robots meta | `index, follow` on every page under `VERCEL_ENV=production` |
| Images without alt | 0 |
| JSON-LD | every block parses; 0 errors across 50 pages |
| Redirects | `/insurance-claims.html` → `/insurance-claims` (308), `/index.html` → `/` (308), `/project-spotlight` → `/projects` (308), legacy `.html` routes (308); `/insurance-claims` itself is a live 200 page |
| Unknown URLs | `/no-such-page-xyz`, `/roofers-hoover-al` and `/projects/nope` return a real 404 status with the site's not-found page |

The 404 check found a regression during the first build: a root dynamic segment under Cache Components streams a 200 shell before `notFound()` runs, so unknown single-segment paths answered 200 with a noindex tag (a soft 404). Fixed by extending `src/proxy.ts` to check single-segment paths against the static route list and the city slugs before the response starts, the same approach the project pages already used. Re-verified on the final build.

## 3. Structured data (script `schemacheck.py`)

41 pages checked (one of each type plus every city, town, metro, service and topic page): every `RoofingContractor`, `WebSite`, `WebPage`, `Service`, `FAQPage`, `BreadcrumbList`, `ItemList` and `CreativeWork` node carries its required properties; breadcrumb positions are sequential; no FAQPage repeats a question on the same page; every `@id` reference (`#organization`, `#website`, `#service`) resolves to a node on the site. Inventory in `schema-inventory.md`.

Not run: Google's Rich Results Test and the schema.org validator need a public URL. Run both on `/`, `/roof-repair-birmingham-al`, `/insurance-claims`, `/faq` and `/projects/fairhope-fortified-roof-replacement` after the deploy (roadmap, week 1).

## 4. Lighthouse (mobile, local `next start`, Chrome headless)

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` (existing) | 75 | 100 | 73 | 100 | 1.0 s | 1,300 ms | 0 |
| `/roof-repairs` (existing) | 61 | 100 | 73 | 100 | 4.2 s | 1,320 ms | 0 |
| `/montgomery` (existing) | 58 | 100 | 73 | 100 | 4.3 s | 1,830 ms | 0 |
| `/roof-repair-birmingham-al` (new) | 59 | 100 | 73 | 100 | 4.2 s | 1,810 ms | 0 |
| `/insurance-claims` (new) | 61 | 100 | 73 | 100 | 4.2 s | 1,330 ms | 0 |

Reading: the new pages score the same as the existing pages built on the same templates, so the rebuild adds no performance cost. The local numbers are well below the live site's PageSpeed Insights result (mobile 100 on 7 December) for environment reasons that do not exist in production: the Vercel Analytics script 404s locally (console error, best-practices hit), the Google Ads and Meta Pixel tags load against localhost, and the simulated 4G throttling on a laptop inflates TBT. Re-run PageSpeed Insights on the live URLs after the deploy; that is the number that counts.

## 5. Visual check

Opened `/roof-repair-birmingham-al`, `/roof-repairs`, `/faq` and `/insurance-claims` in the in-app browser at 800 and 1280 px wide: navy end-to-end layout, serif headings with khaki labels, the opener photograph and caption, hairline link rows, the FAQ accordion, and the closing invitation all render in the existing design; the "Roof repair by city" block on `/roof-repairs` lists the five city pages; the Montgomery metro page links its two city pages and the Prattville town page; the Chelsea project links the Birmingham replacement page; the FAQ hub has 24 answers in HTML.

## 6. Known limitations

- Search Console and Bing cannot see the new pages until the deploy; indexing and ranking effects are unmeasured.
- Lighthouse was run once per page, not the three-run median PageSpeed uses.
- The Huntsville pages have no documented local roof to show, and say so.
- `src/proxy.ts` keeps a hand-maintained list of top-level routes; a new top-level folder must be added there or it will 404. The crawl catches this because a 404 on a sitemap URL fails the check.

## 7. After the deploy (9 December 2026, evening)

Pushed as deploy-clone commit 480589e on the owner's "Yes, push it"; Vercel production deployment `dpl_BWj6u7uRLYGM1mGRj6LoFBZoCSLv` was live within a minute. Live checks: all 20 new URLs return 200 with `index, follow`; `/insurance-claims.html` 308s to the live page; `/no-such-page-xyz` returns 404; the sitemap lists 50 URLs; the home and Montgomery titles are the new ones. The schema.org validator on the live `/roof-repair-birmingham-al` reported 0 errors and 0 warnings on every detected block. Still owed (roadmap week 1): Search Console sitemap resubmission and indexing requests for the 20 new URLs, Bing resubmission, Google's Rich Results Test, PageSpeed Insights re-run, Google Business Profile services and links.

Search Console, 9 December evening: `sitemap.xml` resubmitted ("Sitemap submitted successfully", 50 discovered pages, up from 29). Indexing requested and accepted for `/roof-repair-birmingham-al` (status before the request: "Discovered, currently not indexed"). The second request, for `/insurance-claims` (which Google still holds as indexed from the old site), hit "Quota Exceeded": the property's daily URL-inspection request quota was spent by the ten requests on 8 December. The remaining 19 new URLs need requests on later days, about ten per day, in this order: /faq, /roof-repair-montgomery-al, /roof-replacement-birmingham-al, /roof-repair-huntsville-al, /roof-repair-auburn-al, /roofers-fairhope-al, /fortified-roof-alabama, /roof-cost-alabama, /roof-replacement-montgomery-al, /insurance-claims, then /roof-replacement-huntsville-al, /roof-replacement-auburn-al, /roof-repair-baldwin-county-al, /roof-replacement-baldwin-county-al, /metal-roofing-birmingham-al, /metal-roofing-baldwin-county-al, /roofers-prattville-al, /commercial-roofing, /emergency-roof-repair. The resubmitted sitemap already tells Google about all 50, so these requests only speed things up.

Search Console, 10 December: all 19 remaining new URLs inspected before spending quota. Seventeen already showed "URL is on Google / Page is indexed" (the resubmitted sitemap did the work overnight): /faq, /roof-replacement-birmingham-al, /roof-repair-huntsville-al, /roof-repair-auburn-al, /roofers-fairhope-al, /fortified-roof-alabama, /roof-cost-alabama, /roof-replacement-montgomery-al, /insurance-claims, /roof-replacement-huntsville-al, /roof-replacement-auburn-al, /roof-replacement-baldwin-county-al, /metal-roofing-birmingham-al, /metal-roofing-baldwin-county-al, /roofers-prattville-al, /commercial-roofing, /emergency-roof-repair. Indexing requested and accepted for the two that were not: /roof-repair-montgomery-al ("Discovered, currently not indexed", referred from /roofers-prattville-al) and /roof-repair-baldwin-county-al ("URL is unknown to Google" even though it is in the sitemap and returns 200). Eight requests of the daily quota unused. Next check: re-inspect those two and /roof-repair-birmingham-al in a few days; then the Pages report for the 12 "not indexed" legacy URLs.

Week-one checks, 10 December:

- Bing Webmaster Tools: `sitemap.xml` re-submitted (it still showed the 7 December crawl with 29 URLs); status "Processing", success toast shown.
- Rich Results Test, live URLs, zero errors on all six: `/` (Local businesses, Organization), `/roof-repairs`, `/roof-repair-birmingham-al`, `/faq`, `/projects/fairhope-fortified-roof-replacement` (each Breadcrumbs, Local businesses, Organization), `/services` (those plus Carousels from the ItemList). The one non-critical note everywhere is the optional `streetAddress` on the organization, which is intentional: the business publishes city and ZIP only. FAQPage is not listed because Google now limits FAQ rich results to government and health sites; the markup stays for answer engines.
- PageSpeed Insights (lab, no field data yet):

| Page | Mobile perf | Desktop perf | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|
| `/` | 98 | 94 | 100 | 100 | 100 |
| `/roof-repair-birmingham-al` | 95 | 99 | 100 | 100 | 100 |

  The keyless PageSpeed API returned 429 (shared daily quota spent), so these came from pagespeed.web.dev.

Week-one roadmap items now closed: sitemap resubmissions (Google and Bing), indexing requests, Rich Results Test, PageSpeed re-run, Google Business Profile. Open: the owner's answer on hours; the BuildZoom "Siding" line, which the marketer chose to leave.
