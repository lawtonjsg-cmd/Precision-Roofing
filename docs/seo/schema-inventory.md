# Schema inventory

Structured data on precisionroofingalabama.com after the 9 December 2026 rebuild. Every node is JSON-LD rendered by `src/components/site/json-ld.tsx` from helpers in `src/lib/seo.ts`; facts come from `src/data/business.ts`, `projects.ts`, `services.ts`, `pages.ts`, `topic-pages.ts`, `city-pages.ts` and `service-areas.ts` only. No addresses beyond city, state and ZIP, no ratings, no awards, no counts and no credentials are marked up that the company has not published.

## 1. Entity graph and `@id`s

| Node | `@id` | Where rendered | Links to |
|---|---|---|---|
| `RoofingContractor` (also the LocalBusiness and Organization of the site) | `https://www.precisionroofingalabama.com/#organization` | every page (root layout) | `hasOfferCatalog` → 7 Service `@id`s; `sameAs` → the nine profiles in `business.social`; `founder` → two Person nodes; `identifier` → Alabama Home Builder license HB # 41012 |
| `WebSite` | `…/#website` | every page (root layout) | `publisher` → organization |
| `WebPage` / `AboutPage` / `ContactPage` | `<page URL>#webpage` | home, services index (not yet), four service pages, six topic pages, FAQ hub, five metros, 12 service-by-city pages, 2 town pages, about, contact | `isPartOf` → WebSite; `about` → organization; `primaryImageOfPage` ImageObject where the page opens on a photograph |
| `Service` (core) | `<service URL>#service` | `/roof-replacements`, `/roof-repairs`, `/storm-damage`, `/metal-roofing` | `provider` → organization; `areaServed` State Alabama. The same `@id` is the `itemOffered` in the OfferCatalog |
| `Service` (added) | `<URL>#service` | `/commercial-roofing`, `/emergency-roof-repair`, `/fortified-roof-alabama` | as above; also in the OfferCatalog |
| `Service` (metro and city) | `<URL>#service` | five metro pages; 12 service-by-city pages; 2 town pages | `provider` → organization; `areaServed` → the metro's towns as City nodes (town pages: the one town); city pages `isRelatedTo` → the statewide Service `@id` |
| `BreadcrumbList` | none (one per page) | every interior page, matching the visible trail with Home first | `item` → page URLs |
| `FAQPage` | none (one per page) | home, services index, four service pages, three guides, six topic pages, FAQ hub, five metros, 14 city and town pages | questions and answers that are also visible in HTML (`<details>`) |
| `ItemList` | none | `/services` (six services), `/projects`, `/service-area` | page URLs |
| `CreativeWork` | `<project URL>#project` | eight project pages | `creator` → organization; `isPartOf` → WebSite; `image` → ImageObject list with `contentUrl` and `caption` (the alt text); `locationCreated` Place with city and state only; `about` → Service by serviceType |

Deliberately absent:

- `aggregateRating` and `Review`: Google treats a business's self-published rating as self-serving and will not show it; the 4.8 from 18 reviews stays as text linking to Google's listing.
- `VideoObject`: no video is published yet. Add on the metro page when the Montgomery profile video goes live.
- `Article`/`BlogPosting`: no articles exist. The roadmap adds them with the first post.
- `GeoCoordinates` and street address: the company publishes a city and ZIP only, and Google Business Profile hides the address, so the markup matches.
- `OfferCatalog` prices: none published.
- `Event`, `Product`, `HowTo`: not applicable; the step lists are prose, not HowTo markup, because the steps describe the company's process rather than instructions for the reader.

## 2. Per-page summary

| Page group | Types present |
|---|---|
| `/` | RoofingContractor, WebSite, WebPage, FAQPage |
| `/services` | RoofingContractor, WebSite, ItemList, FAQPage, BreadcrumbList |
| Four core service pages | + Service (`@id`), WebPage, FAQPage, BreadcrumbList |
| `/commercial-roofing`, `/emergency-roof-repair`, `/fortified-roof-alabama` | + Service (`@id`), WebPage, FAQPage, BreadcrumbList |
| `/insurance-claims`, `/roof-cost-alabama` | + WebPage, FAQPage, BreadcrumbList (no Service node: they are guides) |
| `/faq` | + WebPage, FAQPage (one node, 24 questions), BreadcrumbList |
| `/repair-or-replace`, `/financing`, `/free-inspection` | + WebPage (financing/free-inspection: not yet), FAQPage, BreadcrumbList |
| Five metro pages | + Service (metro, towns as areaServed), WebPage, FAQPage, BreadcrumbList |
| 12 service-by-city pages, 2 town pages | + Service (city, `isRelatedTo` statewide), WebPage with primaryImageOfPage, FAQPage, BreadcrumbList |
| `/projects` | + ItemList, BreadcrumbList |
| Eight project pages | + CreativeWork with ImageObject list, BreadcrumbList |
| `/about` | + AboutPage (isPartOf WebSite `@id`) |
| `/contact` | + ContactPage (isPartOf WebSite `@id`) |
| `/reviews`, `/join-our-team`, `/privacy-policy`, `/terms` | RoofingContractor, WebSite only |

## 3. Validation

See `validation-report.md` for the Rich Results Test and schema.org validator runs on the built pages, and for the list of pages whose JSON-LD was parsed from the production build output.
