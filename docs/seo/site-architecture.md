# Site architecture

Decided 9 December 2026 from `keyword-research.csv`, `competitor-analysis.md` and `website-audit.md`. The site goes from 30 indexable URLs to 50. No existing URL changes, so there is one redirect change (see `redirect-map.csv`) and no link equity to move.

## 1. Rules the architecture follows

1. **One page per distinct intent, one intent per page.** Storm damage (repair) and insurance claims (process and law) were sharing `/storm-damage`; they split. Cost, FORTIFIED, commercial and emergency each had nowhere to land; they get a page.
2. **A city page only where the data shows city demand.** Service × city pages exist for the five metros, where "roof repair <city> al" and "roof replacement <city> al" measure 10 – 100 or 100 – 1K. Metal roofing gets a city page only in Birmingham and Baldwin County, the two places it measures 100 – 1K under a city setting.
3. **No doorway pages.** Every city or town page carries content that is true only of that place: the storm and climate pattern the company already publishes for the metro, the housing stock it names, the documented roofs nearest to it with photos and specification, and a local FAQ. Shared process rows are allowed; swapped town names are not.
4. **A town page needs proof.** Prattville and Fairhope get pages because the company has documented roofs there. Hoover, Trussville, Madison, Daphne, Foley and Phenix City all measure 10 – 100 for "roofers <town> al" but have no documented roof or review from the town; they stay as sections on the metro page until one exists (roadmap item). Towns at 0 – 10 (Wetumpka, Pike Road, Millbrook, Homewood, Mountain Brook, Chelsea, Gulf Shores, Spanish Fort) stay in the metro town list; Pike Road and Chelsea are covered by their project pages.
5. **Flat URLs, descriptive slugs, no folders.** The existing site is flat and ranks; the new pages follow the same pattern: `/roof-repair-birmingham-al`, `/roofers-prattville-al`, `/roof-cost-alabama`.
6. **Three clicks to any money page.** Header stays at four links (owner decision). Metro pages link their service-city pages; service pages link their city variants; the FAQ hub, footer and homepage link the topic pages.

## 2. The 50 URLs

| Group | URLs | Action |
|---|---|---|
| Home | `/` | Revise title and H1 eyebrow |
| Service index | `/services` | Keep, add the two new services |
| Services, statewide | `/roof-replacements`, `/roof-repairs`, `/storm-damage`, `/metal-roofing` | Revise: city link blocks, storm page loses the claim content |
| Services, statewide, new | `/commercial-roofing`, `/emergency-roof-repair` | Create |
| Topic pages, new | `/insurance-claims`, `/roof-cost-alabama`, `/fortified-roof-alabama`, `/faq` | Create |
| Guides | `/repair-or-replace`, `/financing`, `/free-inspection` | Keep |
| Area index and metros | `/service-area`, `/montgomery`, `/birmingham`, `/huntsville`, `/auburn-opelika`, `/baldwin-county` | Revise titles to "Roofers in <City>, AL", add service-city and town links |
| Service × city, new | `/roof-repair-{montgomery,birmingham,huntsville,auburn,baldwin-county}-al`, `/roof-replacement-{same five}-al`, `/metal-roofing-{birmingham,baldwin-county}-al` | Create (12) |
| Town pages, new | `/roofers-prattville-al`, `/roofers-fairhope-al` | Create (2) |
| Work | `/projects` + 8 project pages | Revise project titles to "Project: …" |
| Company | `/about`, `/reviews`, `/contact`, `/join-our-team` | About title revised; rest kept |
| Legal | `/privacy-policy`, `/terms` | Keep |

## 3. Hierarchy and internal linking

```
/
├── /services ─── /roof-replacements ─┬─ /roof-replacement-<metro>-al ×5
│                 /roof-repairs ──────┼─ /roof-repair-<metro>-al ×5
│                 /storm-damage ──────┤   (links /insurance-claims, /emergency-roof-repair)
│                 /metal-roofing ─────┼─ /metal-roofing-{birmingham,baldwin-county}-al
│                 /commercial-roofing │
│                 /emergency-roof-repair
│                 /repair-or-replace, /financing, /free-inspection
├── /insurance-claims, /roof-cost-alabama, /fortified-roof-alabama, /faq
├── /service-area ── /montgomery ── /roofers-prattville-al, service-city pages, projects
│                    /birmingham, /huntsville, /auburn-opelika
│                    /baldwin-county ── /roofers-fairhope-al
├── /projects ── 8 project pages (each links its metro, its service and its service-city page)
└── /about, /reviews, /contact, /join-our-team, /privacy-policy, /terms
```

Link rules implemented in code, not by hand:

- Metro page → its service-city pages (service rows now point at the city variant where one exists), its town pages, its projects, the other metros.
- Statewide service page → a "by city" block listing its five (or two) city variants.
- Service-city page → its metro, its statewide service, its sibling service-city page, `/insurance-claims`, `/roof-cost-alabama`, the metro's projects.
- Project page → its metro, its service, and the service-city page for its metro.
- Topic pages → the services they support; FAQ hub → every page it answers for.
- Footer gains "FAQ" and "Insurance claims" (two links; the owner's short footer is otherwise unchanged).

## 4. Breadcrumbs, canonicals, sitemap

- Breadcrumbs: Home › Roofing services › <service> for statewide services; Home › Service areas › <Metro> › <Service in Metro> for service-city pages; Home › Service areas › <Metro> › <Town> for town pages; Home › <Topic> for topic pages. BreadcrumbList JSON-LD matches the visible trail.
- Every page canonicals to itself at `https://www.precisionroofingalabama.com/<slug>`; no parameters, no trailing slashes.
- Sitemap: the 50 URLs with a static `lastModified` per page group (the 20 new pages and the revised pages dated 2026-12-09; untouched pages keep 2026-12-07). Cache Components forbids `new Date()` at request time, so dates are literals.
- Robots unchanged: production allows all but `/api/` and `/dev/`; previews disallow everything and send `noindex`.

## 5. What was considered and rejected

- A `/blog` or `/resources` folder: no publishing cadence exists yet. The FAQ hub and the four topic pages carry the question demand; a resources section is a roadmap item once the owners commit to monthly articles.
- Service × suburb pages (`/roof-repair-hoover-al` and so on): volumes are 10 – 100 at most and there is no proof content; they would be doorways.
- Pages for Dothan, Tuscaloosa, Mobile, Cullman, Anniston: measurable demand but outside the five metros the company publishes; creating them would imply a local presence the company does not have. Listed under "outside service area" in the research.
- Renaming `/auburn-opelika` to `/opelika`: the page already ranks (organic 4 on 9 December); a URL change would reset that.
