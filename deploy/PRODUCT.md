# Product

<!-- impeccable:product-schema 1 -->

Source note: no interview was possible in this session (the brief instructs
autonomous execution). Every fact below comes from the written brief
(Precision_Roofing_Cinematic_Website_Brief.pdf, Dec 2026), the live site at
www.precisionroofingalabama.com, or its public source repository. Items marked
*(brief)* come from the brief only; items marked *(site)* were published by the
company on its current site. Nothing here is invented.

## Platform

web

## Stack

delegated: Next.js (App Router, TypeScript) + Tailwind CSS v4 + Radix
primitives via shadcn, deployed on Vercel. Chosen because the current site is
a hand-written static HTML site already hosted on Vercel (project
`precision-roofing`, custom domains attached), the brief requires per-page
metadata, sitemap, structured data, image/video optimization and a server-side
inspection form, and the installed shadcn / Magic UI registries target React.

## Users

Alabama homeowners (and occasionally churches and small commercial property
owners) who need a roof replaced, repaired, or inspected after storm or hail
damage, often while dealing with an insurance claim. Most arrive from Google
search, Google Ads, Google Business Profile, or a neighbor's referral, on a
phone, and want to know within seconds: is this company legitimate, local, and
worth a call. *(brief + site)*

Primary markets: Greater Montgomery, Greater Birmingham, Auburn/Opelika,
Huntsville, Baldwin County / Gulf Coast. The company serves the entire State of
Alabama. *(brief + site)*

## Product Purpose

The website is the company's digital flagship: it must earn trust fast and
convert visitors into free inspection requests (primary) and phone calls
(secondary). *(brief)*

Success = more inspection requests and calls from the five metro areas, a
recognizable statewide brand, and a site the company can keep updated with
every new build's drone photos and video without rewriting components.
*(brief)*

## Positioning

Precision Roofing Alabama captures drone photography and video of every build.
Real completed Alabama roofs, shown from the air, are the proof. No competitor
template can copy that footage. *(brief)*

Supporting claims published by the company *(site)*:
- Locally owned and operated by two co-owners, Cary Dean and Will Thornton,
  based in Opelika, AL 36804; both owners are on the jobs.
- Alabama Home Builder License HB # 41012; licensed and insured.
- CertainTeed certified contractor; installs architectural shingle and metal
  roofing systems; has completed a FORTIFIED Roof certified replacement
  (Fairhope).
- Free, no-pressure inspections; "if a repair will do, that is what we quote."
- Insurance help within Alabama law: the company documents damage and meets
  the adjuster on the roof; it never negotiates or takes over the claim
  (Alabama law does not allow contractors to negotiate claims). Never promise
  claim approval.

## Operating Context

- Current site: static HTML/CSS/JS on Vercel, deployed from the public GitHub
  repo `lawtonjsg-cmd/Precision-Roofing` by uploading files. Routes to
  preserve: `/`, `/about`, `/financing`, `/roof-replacements`, `/roof-repairs`,
  `/storm-damage`, `/repair-or-replace`,
  `/project-spotlight`, `/metal-roofing`, `/montgomery`, `/birmingham`,
  `/huntsville`, `/auburn-opelika`, `/baldwin-county`, `/service-area`,
  `/contact`. *(site)*
- Integrations on the current site: Google Ads tag `AW-18112449753`, Vercel
  Web Analytics, a lead form posting to `/api/lead` that emails via Resend
  (env: `RESEND_API_KEY`, `LEAD_TO_EMAIL`, `FROM_EMAIL`), Google Search
  Console verification file `google178ddfd16caa577f.html`, `llms.txt`. *(site)*
- Contact: (334) 318-7255, contact.precisionral@gmail.com. *(site)*
- Google reviews: 4.8 rating across 18 reviews as shown on the Google
  knowledge panel on 5 Dec 2026; 17 five-star reviews are quoted verbatim
  from the list the owner copied off the profile that day (one of the 18 is
  not in that list and is not quoted). *(owner, Google)*
- The company will supply final drone films, photographs and copy after the
  initial build. *(brief)*

## Capabilities and Constraints

- Services: roof replacement, roof repair, storm and hail damage restoration,
  insurance claim assistance, metal roofing, free inspections, financing;
  FORTIFIED roofing only where verified. *(brief + site)*
- Conversions: inspection request form (full name, phone, email, property
  address, service needed, details) with validation and honest submission,
  error and success states; click-to-call everywhere; optional mobile action
  bar. The form backend must never report success unless the request was
  accepted. *(brief)*
- Media: every project needs title, city, date, service, manufacturer,
  shingle/color, description, hero image, poster, video URL, gallery, alt
  text, optional insurance info (publish only with permission). Mobile hero
  crop and poster are separate fields. *(brief)*
- Privacy: no customer names, exact addresses, license plates or identifying
  details without permission. *(brief)*
- Undecided: final hero footage; owner/crew portraits beyond the two existing
  owner photos; financing partner name and terms; privacy policy and terms
  text; whether to publish insurance carrier names on project pages.

## Brand Commitments

- Name: Precision Roofing Alabama (legal: Precision Roofing Alabama LLC).
- Existing logo (navy script wordmark with roof mark) is used temporarily and
  must be easy to replace. *(brief)*
- Palette pinned by the brief: deep navy #112840, brand blue #284B70, khaki
  #D2C3A5, warm white #F5F3ED, white #FFFFFF ("proposed, refine with final
  brand assets"). *(brief)*
- Voice: confident without aggression, modern without trendiness, professional
  without sterility, friendly without childishness, premium without alienating
  homeowners. Plain English, honest, no hype. *(brief)*
- Working headline: "Built with Precision. Protected for Years." Working copy:
  "Locally owned. Professionally installed. Trusted roofing solutions for
  homeowners across Alabama." (improve as needed). *(brief)*
- Never invent certifications, counts, awards, partnerships, testimonials,
  projects, staff or customers. *(brief)*

## Evidence on Hand

- 30+ real drone and ground photos of completed Alabama roofs, two owner
  portraits, an owners-on-site photo, crew/tear-off aerials, a shingle close-up
  and a CertainTeed logo, all from the company's current site
  (`src/media/` in this project; provenance recorded in ASSET-REQUIREMENTS.md).
- One existing 6-second 1280x720 aerial clip (`roof-animation.mp4`) and its
  poster, usable only as clearly labeled temporary hero media.
- Three documented projects with specs: Fairhope (FORTIFIED, TAMKO Titan XT
  Desert Sand), Pike Road (CertainTeed Weathered Wood, five dormers), Fresh
  Oil Full Gospel Church in Opelika (CertainTeed Landmark Burnt Sienna).
- 17 Google review quotes, copied from the profile by the owner on 5 Dec 2026 (12 of them were on the old site).
- Full page copy of the current site (`llms-full.txt` in the source repo).
- Absent, do not fabricate: awards, crew count, years founded (site says
  "over 10 years of roofing experience", "more than 100 roofs"), BBB rating
  details, financing partner, exact Google review URL.

## Product Principles

1. Real work is the proof: lead with the company's own aerial footage and
   finished roofs, never stock or decoration.
2. Earn the call: every page makes it obvious how to get a free inspection or
   phone the owners, without pressure tactics.
3. Say only what is true and legal: honest repair-or-replace advice, insurance
   help within Alabama law, verified credentials only.
4. Built for the next build: adding a project is data and media, not code.
5. Mobile is the primary surface: fast, readable, one-thumb conversion.

## Accessibility & Inclusion

WCAG 2.2 AA target: 4.5:1 text contrast, keyboard navigation with visible
focus, accessible forms and accordions, 44px touch targets, reduced-motion and
data-saver support for the hero video, captions for any spoken video content.
*(brief)*
