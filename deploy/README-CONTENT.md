# Editing the site's content

Every word, fact, photo and link on the site lives in a small set of data files under `src/data/` and `src/media/`. Page components read from them; nothing is hard-coded in the page files. Change the data, and every page that uses it updates. The type checker (`npx tsc --noEmit`) refuses a misspelled photo key, service name or area slug, so a typo cannot reach production.

## Running the site

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint
npx tsc --noEmit   # type check
npm run build      # production build; must pass before deploying
```

Local and preview deployments send `noindex` and a disallow-all `robots.txt`. Only the production Vercel deployment (`VERCEL_ENV=production`) is indexable, loads the Google Ads and Meta tags, and fires conversion events.

## Where things live

| To change | Edit |
|---|---|
| Phone, email, hours, license, owners, social links, tracking IDs, star rating | `src/data/business.ts` |
| Header and footer menus | `src/data/nav.ts` (service and area items are generated from the files below) |
| The four services and the repair-or-replace guide: names, summaries, lead photo (also the photograph on the homepage rail and behind the Services page's stepper), the Services page's link text (`cta`), URL | `src/data/services.ts` |
| Long-form page copy for the six service and guide pages (`/roof-replacements`, `/roof-repairs`, `/storm-damage`, `/metal-roofing`, `/financing`, `/repair-or-replace`) | `src/data/pages.ts` |
| The five area pages: towns, counties, local weather notes, lead photo and caption, and the name the map and homepage use when it differs (`mapName`) | `src/data/service-areas.ts` |
| Documented projects and the photo gallery | `src/data/projects.ts` |
| Homepage questions and the shared Alabama claim-law answer | `src/data/faqs.ts` (other pages keep their questions in `pages.ts` or in the page file) |
| Google reviews | `src/data/reviews.ts` |
| Hero photograph, film switch, slate caption and headline | `src/data/hero.ts` |
| Process section: the "Our process" label, its heading and the four steps (shown one at a time on the homepage and the Services index; the area pages list them) | `src/data/process.ts` |
| Closing invitation: the question, the button and the photograph it sits on | `src/data/closing.ts` |
| About page: the headline, the aerial under it, the reading columns, the values, the owners' paragraphs and the credentials paragraphs | `src/data/about.ts` |
| Work page: the headline, the line under it and the slots in the list (`workSlots`: a project slug per slot, or `null` while it waits; eight today) | `src/data/work.ts` |
| The one-line guide link under a service page's intro (`guide`: lead, label, href; set on roof repair and roof replacement) | `src/data/pages.ts` |
| Google Business Profile: fields, description, services, photo, review and post plan for the owner to apply, with the audit of the live listing | `GOOGLE-BUSINESS-PROFILE.md` |
| The owner's ordered checklist for going live and for the profile (decisions, go-live steps, the weekly routine) | `MORNING-PLAN.md` |
| Alabama map outline, county lines and hub positions (the county data is generated from Census boundaries; see the file comment) | `src/data/alabama-map.ts` |
| Photos and brand files | `src/media/index.ts` (the index) plus the files in `src/media/` |
| Page titles and descriptions | the `metadata` export at the top of each `src/app/**/page.tsx`, or the `metaTitle` / `metaDescription` fields in `pages.ts` and `service-areas.ts` |
| Old URLs that must keep working | `redirects()` in `next.config.ts` |
| Sitemap "last modified" date | `lastModified` in `src/app/sitemap.ts` |
| The plain-text summary answer engines read (facts, services, areas, pages) | `public/llms.txt`; keep its rating and review count in step with `src/data/business.ts` |
| Which metro a project belongs to (`region`), which decides the metro page it is listed on and the "more roofs there" links between project pages | `src/data/projects.ts` |
| Privacy policy and terms (drafts) | `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx` |

## Rules that are not negotiable

- **Only published facts.** No invented customer names, project counts, years in business, awards, certifications or review quotes. If the company has not said it, the site does not say it. Reviews are copied from Google exactly, never paraphrased.
- **Insurance claims.** Never promise that a claim will be approved or paid, and never say "we handle your claim". Alabama law does not let a contractor negotiate a homeowner's claim. The approved wording is in `faqs.ts` (`alabamaLawFaq`) and throughout `pages.ts`: we document, we meet the adjuster, the homeowner keeps control.
- **Privacy in photographs.** No customer names, house numbers, visible license plates or customers' faces. Insurance carriers are named on a project page only when `insurance.published` is `true` in `projects.ts`, which means the company confirmed permission.
- **Heading structure.** One `<h1>` per page. The page templates provide it; do not add another in body copy.

## Adding a project

Documented projects get their own page at `/projects/<slug>` and appear in the sitemap automatically and on the Work page once their slug is placed in a slot of `workSlots` in `src/data/work.ts`. The homepage shows one project, chosen by slug in `homepageProject` at the bottom of `src/data/projects.ts`.

1. Put the photographs in `src/media/photos/` named by what they show, lowercase with hyphens, for example `prattville-landmark-moire-black-aerial.jpg`.
2. Register each one at the bottom of the `photos` object in `src/media/index.ts`:

   ```ts
   "prattville-landmark-moire-black-aerial": {
     src: prattvilleAerial,   // add the matching import at the top of the file
     alt: "Drone view of a new CertainTeed Landmark roof in Moire Black on a brick ranch in Prattville, Alabama",
   },
   ```

   The alt text describes the picture. It names a town only when the company has published it.
3. Add an entry to the `projects` array in `src/data/projects.ts`. The fields:

   | Field | Notes |
   |---|---|
   | `slug` | The URL, lowercase with hyphens. Never change it after launch; add a redirect instead. |
   | `title`, `shortTitle` | The page's H1 (say the shingle, the work and the town) and the short name used in breadcrumbs, the hero slate and the Work page's ItemList |
   | `city`, `county`, `region` | `region` is one of the five area slugs (`montgomery`, `birmingham`, `huntsville`, `auburn-opelika`, `baldwin-county`) |
   | `completed` | ISO month such as `"2026-09"`; omit when not published |
   | `service` | `Roof replacement`, `Roof repair`, `Storm & hail damage` or `Metal roofing` |
   | `propertyType` | `Home`, `Church` or `Commercial` |
   | `manufacturer`, `shingleLine`, `color` | Exactly as the manufacturer names them; omit any that are unknown |
   | `roofType` | Plain words: "Architectural asphalt shingle", "Standing-seam metal" |
   | `summary` | One sentence, set large in serif under the lead photograph on the project page (the Work rows show no summary) |
   | `description` | An array of paragraphs; what was done and why |
   | `heroImage`, `gallery` | Photo keys. The hero is listed first in the gallery and shown large on the page; the rest appear under "More photographs" (three in a row when there are three, otherwise two) |
   | `name` | Short display name on the Work page, where the town sits under it on its own line. Falls back to `shortTitle` |
   | `beforeImage`, `videoUrl`, `poster` | Optional; the video is an MP4 under `public/video/` |
   | `certifications` | For example `["FORTIFIED Roof"]`; only when earned |
   | `insurance` | `{ carrier: "...", published: true }` only with the homeowner's permission |
   | `work` | Optional. How the work reads in the spec rows (for example "FORTIFIED certified roof replacement"); without it the rows show the service, plus any certifications |
   | `featured` | Not used by any page at the moment; the homepage shows the one project named in `homepageProject` |
   | `metaTitle` | Optional search title under 60 characters. Without it the page uses the service and the town: "Roof Replacement in Pinson, AL \| Precision Roofing". Set it when two projects would otherwise share a title |
   | `metaDescription` | 140 to 160 characters for search results |

4. Run `npx tsc --noEmit` and `npm run dev`, then open `/projects/<slug>` and `/projects`.
5. Update `lastModified` in `src/app/sitemap.ts`.

## Adding a gallery photo without a full write-up

The gallery is not shown anywhere at the moment: the Work page lists the documented projects alone, and the owner is supplying the projects to add. The entries below are kept for when it returns.

Finished roofs with no published specification go in the `gallery` array in `src/data/projects.ts`. Each entry needs the photo key and the type of work, and optionally the `region`. The index page captions it with the service and area only, so nothing is claimed that is not known.

## Changing the hero photograph or film

The homepage opens on one full-bleed aerial photograph under a flat navy dim, with the headline and both buttons over its left half and the header floating translucent on top. `src/data/hero.ts` holds everything about it:

- `still` is the photograph, a key from `src/media/index.ts`. Register the new file there first (see "Adding a project"), then point `still` at it. The Fairhope aerial is a stand-in until the company supplies the frame it wants.
- The dim strength is one class, `bg-navy/65`, in `src/components/site/hero/hero-cinematic.tsx`. Lower it for a darker photograph, raise it for a lighter one; keep white text at 4.5:1 or better over the brightest part of the frame behind it.
- `film: true` switches the drone film on. It plays silently behind the same dim with `still` as its poster, and the pause button appears. Leave it `false` until the final 16:9 and 9:16 clips are in `public/video/` and `video.desktop` / `video.mobile` point at them; then set `temporary: false`. Specs are in ASSET-REQUIREMENTS.md.
- The slate records the roof on screen for the comparison heroes; the live hero shows no caption, but keep the slate true all the same: town, shingle and color only when published.

The two earlier compositions are kept for comparison at `/dev/hero-a` (navy panel, lower third) and `/dev/hero-b` (editorial frame); neither is served in production. To switch, pass a `variant` to `<Hero>` in `src/app/page.tsx`.

## Adding a town to an area page

In `src/data/service-areas.ts` add the town to that area's `towns` array. It appears in the area page's town list and in the area's structured data.

## Adding a review

Every review in `src/data/reviews.ts` appears word for word on `/reviews`; the homepage shows the newest four. Keep `business.rating` (value, count, date) current at the same time, because both pages and `llms.txt` print it.

Copy the review text from Google exactly into `src/data/reviews.ts` with the reviewer's name as shown on Google, the service if they said what it was, `source: "Google"` and `rating: 5`. Update `rating.count` and `rating.asOf` in `business.ts` when the Google total changes. The homepage shows the first four reviews in the array and closes with the rating and the Google Business Profile link.

## The inspection form

Delivery needs one environment variable in Vercel:

- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`: the company's existing Web3Forms account, the same key the previous site used, so messages land in the same inbox. The visitor's browser posts to Web3Forms directly, as the old site did (Web3Forms turns server-side requests away), so the key is public by design. It is set locally in `.env.local` (never committed); copy it into the Vercel project's environment variables before launch. Or
- `RESEND_API_KEY` (with optional `LEAD_TO_EMAIL` and `FROM_EMAIL`) if the company moves to Resend; then the form posts to `/api/lead` and the server sends the email.

With neither set the visitor sees "Our online form is not connected yet" with the phone number. The form never shows a success message unless a provider accepted the message. See `.env.example`.

## Checking a change before it goes live

- `npm run lint`, `npx tsc --noEmit`, `npm run build` all pass.
- The page has exactly one `<h1>`, a unique title and description, and renders at 390 px wide without horizontal scrolling.
- Any new photo has alt text and no private details.
- No new claim went in that the company has not published.

The site has been live on the production domain since 7 December 2026; previews on Vercel are safe to share because they cannot be indexed.

## Deploying a change

The GitHub repo the Vercel project builds from is cloned at `/Users/coopdaddy/Desktop/Precision-Roofing-deploy`, with the site inside its `deploy` folder (the project's Root Directory on Vercel). To release a change: commit it in this folder, copy the committed tree into the clone with `git archive HEAD | tar -x -C /Users/coopdaddy/Desktop/Precision-Roofing-deploy/deploy`, commit there and push `main` (the GitHub CLI is signed in on this Mac, so no password is asked). Vercel builds production from `main` in under a minute; any other branch gives a preview, and a failed build leaves the live site untouched. Form delivery uses `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, which is set in the Vercel project. The Deploying section of `IMPLEMENTATION-SUMMARY.md` has the detail.
