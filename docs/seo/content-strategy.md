# Content strategy

## 1. Voice and rules

- Homeowner first: every page answers "what happens to me and my house", then shows proof, then asks for the free inspection. Plain English, short paragraphs, no roofing jargon without a one-line explanation.
- Facts only from `src/data/business.ts`, `projects.ts`, `reviews.ts` and the sources cited on the page. No invented counts, years, awards, certifications, neighbourhoods or storms. No customer names, street addresses or plates. No claim outcome is promised; "we document, you decide" is the insurance line everywhere, with the Alabama-law explanation on `/insurance-claims`.
- Every claim about FORTIFIED, grants or discounts is limited to what fortifiedhome.org and strengthenalabamahomes.com stated on 9 December 2026 and links to them.
- Answers before arguments: the first paragraph under each H2 answers the heading's question in one or two sentences (this is what AI Overviews and answer engines lift).

## 2. Page templates

**Service × city** (12 pages, ~600–800 words): H1 "<Service> in <City>, AL"; lead that names the metro and the service; "What we see on <City> roofs" (two paragraphs built from the metro's published climate and housing notes plus the service's failure points); "How it works" (the service's four rows, shared); "Roofs we have finished around <City>" (the documented projects in the metro with photo, shingle and town; omitted in Huntsville, where the page says so plainly); three local FAQs; closing invitation; links to the metro, the statewide service, the sibling city page, `/insurance-claims` and `/roof-cost-alabama`.

**Town page** (2 pages, ~500 words): H1 "Roofers in <Town>, AL"; the documented roof(s) in town first, with specification; what the company does there; what roofs there face (from the metro notes); three FAQs; links to the metro and its service-city pages.

**Topic page** (4 pages, 800–1,200 words): a definition paragraph that could stand alone as an answer; sections that mirror the People-also-ask questions observed on 9 December; a "what we do" section tied to a real project where one exists; FAQ; closing.

**FAQ hub**: the questions with measurable demand or PAA presence, grouped, each answered in 40–90 words, every answer linking the page that goes deeper.

## 3. Question-to-page map (from PAA and keyword demand)

| Question seen in search | Volume | Page that answers it |
|---|---|---|
| How much does a new roof cost / average cost in Alabama / 2000 sq ft | 100 – 1K; PAA on 7 of 10 SERPs | `/roof-cost-alabama` |
| How long does a roof last | 100 – 1K | `/faq`, `/roof-replacements` |
| Does insurance cover roof replacement / a 10- or 30-year-old roof | 10 – 100; PAA | `/insurance-claims` |
| What not to say to a roofing contractor | PAA on 4 of 10 | `/faq` ("Choosing a roofer") |
| Signs you need a new roof | 10 – 100 | `/faq`, `/repair-or-replace` |
| What qualifies for / cost of / is a FORTIFIED roof worth it | PAA | `/fortified-roof-alabama` |
| How soon after a storm, what to do after a storm | PAA | `/storm-damage`, `/emergency-roof-repair` |
| Can I get my roof repaired with no money | PAA | `/financing`, `/emergency-roof-repair` |
| Is a metal roof worth it / loud / hotter | 10 – 100 | `/metal-roofing` |

## 4. Cadence after launch (feeds the 90-day roadmap)

- One documented project a month, with photos, shingle, town and (where published) carrier. Each unlocks or strengthens a town page.
- One Google review request per finished roof; the review page and the metro FAQ sections quote them verbatim.
- One short homeowner article a month only once the owners commit; first three topics: what a hail-damaged shingle looks like (photos from inspections), how the Strengthen Alabama Homes grant worked on a real Fairhope job, repair vs replace on a 15-year-old Alabama roof.
- Video: the Montgomery profile video and one finished-roof walkaround per metro, embedded on the metro page with `VideoObject` markup once published.
