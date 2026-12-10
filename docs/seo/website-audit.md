# Website audit: precisionroofingalabama.com

Audited 9 December 2026, before any change in this engagement. Method: a crawl of all 30 sitemap URLs (title, description, canonical, robots, headings, JSON-LD, images, internal links, word count), a read of the Next.js source (`src/app`, `src/data`, `src/lib/seo.ts`, `next.config.ts`), Lighthouse runs (see `validation-report.md` for the numbers), and Search Console as of 8 December. Git checkpoint before changes: tag `pre-seo-rebuild-2026-12-09`.

## 1. Architecture and URL structure

30 indexable URLs, all flat, all clean slugs, all canonical to `https://www.precisionroofingalabama.com/<slug>` (no trailing slash; the old `.html` URLs 308-redirect).

| Group | URLs | Notes |
|---|---|---|
| Home | `/` | |
| Services (statewide) | `/services`, `/roof-replacements`, `/roof-repairs`, `/storm-damage`, `/metal-roofing` | Every service page targets "in Alabama", none targets a city |
| Guides | `/repair-or-replace`, `/financing`, `/free-inspection` | |
| Service areas | `/service-area`, `/montgomery`, `/birmingham`, `/huntsville`, `/auburn-opelika`, `/baldwin-county` | One page per metro, rendered from one template with per-metro copy |
| Work | `/projects` + 8 project pages | Fairhope ×2 (FORTIFIED), Pike Road, Opelika church, Prattville, Montgomery, Chelsea, Pinson |
| Company | `/about`, `/reviews`, `/contact`, `/join-our-team` | |
| Legal | `/privacy-policy`, `/terms` | Indexable; harmless but no search value |

**Issues**

- No page exists for any service in any city. "roof repair montgomery al", "roof replacement birmingham al", "metal roofing auburn al" and their peers have nowhere to land except a statewide page or a metro overview.
- No FAQ hub; the questions are spread across page-level FAQ blocks (6 on the homepage, 4 to 10 per service page, 3 generated per metro page).
- `/insurance-claims` was folded into `/storm-damage` (301 in `next.config.ts`). The insurance-claim question cluster is large and distinct from storm repair; the two intents now share one URL.
- No cost page, no FORTIFIED or Strengthen Alabama Homes page, no emergency or tarping page, no commercial or church page, no resource or article section.
- Suburb towns (Prattville, Pike Road, Hoover, Trussville, Daphne, Fairhope, Madison and so on) appear only as list items on the metro pages.

## 2. Title tags and meta descriptions

All 30 titles are unique and 40 to 60 characters. All descriptions are unique; 28 are 105 to 158 characters, `/terms` is 68 and `/privacy-policy` 105 (acceptable for legal pages).

**Issues**

- Four of five metro titles use "Roofing Contractor in <City>, AL". Autocomplete and competitor data put "roofers <city> al" and "roofing companies <city> al" ahead of "roofing contractor" in every metro; only the Opelika and Auburn page (retitled 8 December) follows the stronger pattern.
- Service titles are statewide only ("Roof Replacement in Alabama"). Correct for the canonical service page, but there is no city variant to carry the city queries.
- Homepage title is brand-first ("Precision Roofing Alabama | Roofing Contractor, Opelika AL") and the H1 is the tagline with an eyebrow folded in ("Alabama roofing contractor Built with Precision. Protected for Years."). The homepage is the Opelika Google Business Profile landing page, so its title and H1 should carry the Opelika money phrase.
- Project page titles ("Roof Replacement in Montgomery, AL | Precision Roofing") are written like service-city titles. Harmless today; once real service-city pages exist they will compete. They should read as case studies ("CertainTeed Landmark roof replacement in Montgomery, AL: project").

## 3. Heading structure

Exactly one H1 per page, every H1 unique. Service and metro pages use a clean H1 > H2 > H3 rhythm (H2 per block, H3 per linked row). Footer contributes two H2s ("Navigation", "Contact") to every page; acceptable but they dilute the outline. Project pages stream their body inside a Suspense boundary, so in the raw HTML the closing section's H2 precedes "The job"; rendered order is correct and Google renders, but plain-HTML fetchers (some AI crawlers) see the closing invitation first.

## 4. Internal linking

- Header navigation is four links only (Home, Work, About, Contact) by the owner's decision. Services, metros, financing and the inspection page are reachable from the homepage rail and stepper, the two index pages and the footer's text links, so nothing is orphaned, but the money pages are two clicks from most pages.
- Metro pages link to all four services (ServiceLinks block) and to the other four metros. Service pages do not link to any metro page. Project pages link to their metro and their service. Nothing links to suburbs because no suburb pages exist.
- Body copy carries no contextual links; every internal link is a navigation row.
- Breadcrumbs exist on every interior page with BreadcrumbList JSON-LD.
- No broken internal links found in the crawl.

## 5. Keyword targeting and cannibalization

| Query family | Pages touching it | Verdict |
|---|---|---|
| Opelika roofers | `/` (title), `/auburn-opelika` (title, H1), `/about` (title "Opelika Roofers") | Three pages; `/auburn-opelika` should own it, `/about` should drop the phrase, `/` should own "roofing contractor Opelika" as the GBP landing page |
| Roof replacement + city | `/roof-replacements` (state), 7 project pages titled "Roof Replacement in <City>" | Projects are the only city signal; they are thin on the service and should be retitled as projects |
| Storm damage, insurance claims | `/storm-damage` only | One page for two intents |
| Metal roofing | `/metal-roofing` (state) | No city variants |

## 6. Structured data

Present on every page: `RoofingContractor` (sitewide, `@id` `/#organization`, NAP, hours, license identifier, founders, `sameAs` to nine profiles, OfferCatalog of the four services, `areaServed`). Per page: `BreadcrumbList`; `Service` on the four service pages and five metro pages; `FAQPage` on home, services, each service page, each metro page, contact and free-inspection; `ItemList` on the two indexes and the Work page; `AboutPage`, `ContactPage`; `CreativeWork` on each project.

**Issues**

- No `WebSite` node and no `WebPage` node per page; `AboutPage` and `ContactPage` reference a `WebSite` inline rather than by `@id`, so the graph is not fully connected.
- `Service` nodes have no `@id` and metro `Service` nodes are not linked from the organization's OfferCatalog.
- Project images are plain URLs, not `ImageObject` with captions; no `VideoObject` anywhere (no video published yet).
- `FAQPage` is used on nine pages. Google shows FAQ rich results only for government and health sites now; the markup still helps answer engines, but the homepage, contact and free-inspection pages carry generic questions that would be better on a single FAQ hub.
- No `aggregateRating` (correct: self-serving ratings are a policy violation).
- No Google Maps or Google Business Profile URL in `sameAs` (the only known link is a `share.google` short URL).

## 7. Technical SEO and indexability

Good: production-only indexing (preview and local builds send `noindex` and a disallow-all robots), `robots.txt` allows everything but `/api/` and `/dev/`, `sitemap.xml` lists all 30 URLs with one `lastModified` date, canonical tags on every page, security headers, 308 redirects for every legacy `.html` route, a real 404 for unknown project slugs, Google site verification, Vercel Analytics, and the Google Ads and Meta Pixel tags load only in production.

**Issues**

- Search Console (8 December) showed 17 pages indexed and 10 old `.html` URLs as "Page with redirect"; indexing was requested for the 10 main pages. The sitemap `lastModified` is a single hard-coded date, so Google cannot tell which page changed.
- `/dev/hero-a` and `/dev/hero-b` exist in the source; they are disallowed in robots and not in the sitemap. Fine, but they should not ship to production at all.
- No `hreflang` (none needed), no pagination, no parameters. Nothing to fix.

## 8. Images and alt text

Every `<img>` has an alt attribute; decorative thumbnails use `alt=""`. Photos are served through `next/image` as AVIF or WebP with blur placeholders. Source filenames are descriptive (`proj-montgomery-charcoal-front-aerial.jpg`) but the served URLs are hashed `/_next/static/media/...`, so filenames carry no search value; alt text does the work and is good.

## 9. Sitemap and robots

Correct and reachable. The sitemap should split `lastModified` per page once content changes and should gain every new URL from this engagement. `join-our-team`, `privacy-policy` and `terms` can stay at low priority.

## 10. Mobile and performance

Lighthouse mobile scored 100 on 7 December after the heading and JavaScript trim. Fonts are self-hosted, the hero is a still photograph (no video yet), images are sized and lazy, the mobile call bar is fixed. Nothing to fix for Core Web Vitals; the constraint for this engagement is to add pages without adding client JavaScript.

## 11. Conversion

Every page ends on the closing invitation (one link to `/contact`). The inspection form sits on `/contact`, `/free-inspection`, `/services` and the metro pages. The phone number is in the footer and the mobile bar, not in the desktop header (owner's choice). Forms post through `/api/lead` to Web3Forms with Google Ads and Meta conversion events.

**Opportunities**: a phone link in the desktop header; an inline inspection form on service pages; a "what happens next" line under each form; a visible license number near each form.

## 12. Content gaps (from the autocomplete and Keyword Planner research)

Pages with demand and no home: roof repair per city; roof replacement per city; roofers in each suburb (Prattville, Wetumpka, Pike Road, Millbrook, Hoover, Trussville, Madison, Daphne, Fairhope, Foley, Gulf Shores, Phenix City); roof cost in Alabama; insurance claims (coverage, denial, depreciation, filing deadlines); FORTIFIED roofs and the Strengthen Alabama Homes grant; hail damage identification; emergency roof repair and tarping; commercial and church roofing; a FAQ hub; a glossary-level "how long does a roof last in Alabama".

## 13. E-E-A-T signals

Present: legal name, license number on every page, insurance statement, CertainTeed certification, two named owners with photos and biographies, every Google review quoted, eight documented projects with manufacturer, colour, carrier and county, BBB and other profile links, a privacy policy and terms.

Missing: founding date (BBB lists the business start as 10 November 2025), a Google Maps link, the CertainTeed credential tier by name, team photos beyond the owners, authorship on content pages, any press or association logos, a page that explains the FORTIFIED credential, and the FORTIFIED or CertainTeed locator listings linking back.

## 14. Priorities carried into the keyword map

1. Service-by-city pages for the demand that exists (see `keyword-map.csv`).
2. Retitle the four remaining metro pages and the homepage to the phrasing homeowners use.
3. Separate insurance claims from storm damage; add a FAQ hub, a cost guide and a FORTIFIED page.
4. Connect the schema graph (`WebSite`, `WebPage`, `@id` on every `Service`, `ImageObject` on projects).
5. Contextual internal links in body copy; service pages linking down to their city pages and up to the metros.
6. Per-URL `lastModified` in the sitemap; new URLs added as they ship.
