# Design system

The visual rules behind precisionroofingalabama.com, as built. Tokens live in `src/app/globals.css` (the `@theme` block) and every component reads from them; this document explains what they are for and how to use them so new pages look like the rest of the site. A machine-readable record for design tooling is kept separately in `DESIGN.md`.

## The idea

The site is an aerial film of finished Alabama roofs with an editorial layer set over it. The company's own footage and photography carry the persuasion; the typography, color and layout stay quiet and precise around them, the way a well-set magazine spread stays out of the photograph's way. Nothing on the site is decorative: every rule, number and panel encodes a boundary, a sequence or a fact.

What that means in practice:

- **Film and photographs lead.** They run full-bleed or edge-to-edge in their column. Text sits beside or on a solid panel over them, never on a gradient scrim.
- **Navy is a material, not a tint.** The hero is one full-bleed photograph under a flat navy dim; the process stepper, the services rail, the featured project, the reviews, the service-area stepper, the FAQ and the footer are solid navy fields, and the closing invitation is a second full-bleed photograph under the same dim; everything between them alternates warm white and paper. The About page runs on navy end to end, its sections divided by khaki hairlines.
- **Source Serif speaks, Plus Jakarta Sans works.** Serif headlines carry the voice at semibold weight, never heavier; the sans does labels, body, forms and navigation. The pairing was chosen to read professional and trustworthy: a modern transitional serif with real authority, and a clean geometric sans with warmth.
- **Square corners, hairline rules, no shadows.** Depth comes from the color fields, not from elevation.
- **Left-aligned, asymmetric.** Headings sit in a narrow column beside wide content; the only centered elements on the site are the Alabama map, the service names on the homepage rail photographs and the homepage's closing invitation (the owner's request).
- **Scroll-driven only where the owner asked.** The hero text block settles upward once on load. The homepage process section pins while the visitor scrolls through its four steps, and the services rail under it pins while its four photographs slide sideways with the scroll. Everything else moves only in response to the visitor.

## Color

The brief pins five colors. The rest are derived from them.

| Token | Value | Use |
|---|---|---|
| `navy` | `#112840` | Primary field: the hero dim (65 percent) and the floating header (15 percent, then solid), footer, navy sections, body text on light grounds (`ink`) |
| `navy-deep` | `#0B1B2C` | Slate captions over film |
| `navy-700` / `navy-600` | `#1A3656` / `#23436A` | Hover state on navy buttons, cards on navy fields, menu panels |
| `blue` | `#284B70` | Links on light grounds, the map's active dot, focus rings on light grounds, form caret |
| `khaki` | `#D2C3A5` | Primary button on navy, hairline rules, borders, the slate's left bar |
| `khaki-light` / `khaki-deep` | `#E6DCC7` / `#8C7D64` | Khaki button hover; a darker khaki that passes 3:1 on light grounds for large display numbers |
| `warm` | `#F5F3ED` | Page background and text on navy (`on-navy`) |
| `paper` | `#ECE8DD` | Alternate section ground; placeholder blocks |
| `white` | `#FFFFFF` | Form fields and the few framed panels |

Text roles: `ink` (#112840) and `ink-muted` (#45586E) on light grounds; `on-navy` (#F5F3ED) and `on-navy-muted` (#B5C0CE) on navy. `ink-faint` (#7A889A) is for disabled controls only, never for readable copy. Feedback colors: `error` (#B3261E) and `error-on-navy` (#F2B8B5); `success` and `success-on-navy` exist and are unused today.

All text pairings meet WCAG 2.2 AA (4.5:1 for body, 3:1 for large text); see the contrast table at the end.

**Navy fields.** Add the class `theme-navy` to a section and every shadcn primitive inside it (sheet, accordion, navigation menu, buttons) re-maps its semantic variables: primary becomes khaki, borders become translucent khaki, focus rings become khaki. Page components use the explicit tokens (`bg-navy`, `text-on-navy`) rather than the semantic ones so the intent reads in the markup.

**Do not** introduce gradients, glass effects, tinted blacks, or a sixth brand color. Terracotta, teal or green accents are off the table.

## Typography

| Role | Face | Token | Size |
|---|---|---|---|
| Display (reserved) | Source Serif 4 600 | `text-display` | clamp 40 to 84 px, line-height 1.02, tracking -0.02em. Not used today; the hero sets its headline at H1 so it holds two lines beside the photograph |
| H1 (incl. the hero headline) | Source Serif 600 | `text-h1` | clamp 36 to 68 px |
| H2 | Source Serif 600 | `text-h2` | clamp 30 to 50 px |
| H3 | Source Serif 600 | `text-h3` | clamp 22 to 28 px |
| H4 | Plus Jakarta Sans 500 | `text-h4` | 19 px |
| Hero label | Plus Jakarta Sans 500, khaki | `text-small` with 0.04em tracking | 15 px; the one label above a headline on the site, at the owner's request |
| Lead | Plus Jakarta Sans 400 | `text-lead` | clamp 18 to 22 px, line-height 1.5 |
| Body | Plus Jakarta Sans 400 | `text-body` | 17 px, line-height 1.6 |
| Small | Plus Jakarta Sans | `text-small` | 15 px |
| Caption | Plus Jakarta Sans | `text-caption` | 13 px, tracking 0.01em |

Both faces are self-hosted from `src/fonts/` through `next/font/local` (SIL Open Font License, Latin subsets): Source Serif 4 as a variable font (weight 200 to 900 with an optical-size axis, upright and italic) and Plus Jakarta Sans as a variable font (weight 200 to 800, upright and italic). `font-display` and `font-sans` map to them; headings are weight 600, H4 and labels 500.

Rules:

- `h1` to `h3` are Source Serif and `text-wrap: balance` by default; paragraphs are `text-wrap: pretty`.
- Line length: `measure` (66ch) for body, `measure-narrow` (52ch) for leads beside images, `measure-wide` (78ch) only for legal text.
- Numbers that line up (phone numbers, spec tables) use `tabular`.
- No eyebrow labels (the one exception is the "Roofing contractor" line above the hero headline, added at the owner's request), no all-caps tracking, no single accented word in a headline, no gradient text, no monospace.

## Spacing and layout

| Token | Value | Use |
|---|---|---|
| `container-site` | max 1440 px, side padding `gutter` | Every section's inner wrapper |
| `--spacing-gutter` | clamp 20 to 64 px | Page side padding |
| `--spacing-col-gap` | clamp 16 to 32 px | Gap between grid columns |
| `section-y` | clamp 64 to 120 px | Vertical padding of a full section |
| `section-y-sm` | clamp 48 to 80 px | Shorter sections such as related links |

Grids are twelve columns at `lg` and up. The interior page pattern (`Split`) puts the heading in columns 1 to 4 and the content in 5 to 12; the hero text block is capped at 46 rem on the left edge. Below `lg` everything stacks in one column with the heading first.

Breakpoints are Tailwind's defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280) plus a `min-[1400px]` step used only by the comparison hero A. The site is verified at 1440, 1280, 1024, 768, 390 and 360 px wide.

## Shape, rules and depth

- Radius: 2 px everywhere (`rounded-xs`), 3 to 4 px on the sheet and menu panels. No rounded cards. The pills are the hero's "Begin a conversation" button and the closing "Start a conversation" button, at the owner's request.
- Rules: `rule-top` and `rule-bottom` draw a 1 px khaki hairline. They mark the boundary between rows in a list or a table, or the edge of a navy field; they are never used in pairs around a block as a frame.
- Shadows: only the mobile action bar (`shadow-bar`) and the slide-in navigation sheet (`shadow-sheet`) cast one, because both float over content. Nothing in the page flow has a shadow.
- The hero dim is one flat `navy` layer at 65 percent over the whole photograph, never a gradient. Slates over film or photographs are solid `navy` or `navy-deep` at 80 to 100 percent, with a 2 px khaki left bar on captions.

## Components

All site components are in `src/components/site/`. The shadcn primitives in `src/components/ui/` (sheet, navigation menu, and the button the sheet's close control uses; the accordion is no longer used since the FAQ moved to native disclosures) are used only inside those components, restyled through the theme variables; site buttons come from `cta.tsx`.

| Component | File | Notes |
|---|---|---|
| Footer | `footer.tsx` | Deep navy, kept short at the owner's request: the logo, the tagline in H4 serif, one line (licensed and insured, based in Opelika, working across the state) on the left; the header's four links plus Services, Service area and Financing under a khaki "Navigation" label (the two indexes and the financing guide were added 6 December 2026 so every page links them) and the phone and email under "Contact" on the right, links in Body that turn khaki on hover, with Instagram and Facebook as 44 px outlined icon buttons and a "BBB" text button in the same style under the email; then a hairline and the Caption legal line with the two policies. No per-service or per-area link lists, no hours, no CertainTeed mark |
| Header | `header.tsx` | 64 px tall (80 px from `lg`). Sticky solid navy bar on interior pages; on the homepage it is fixed over the hero at 15 percent navy with no hairline and turns solid once the page scrolls 24 px. The logo on the left is the home link; Home, Work, About and Contact sit on the right, nothing in between and no button; the same four links open in a sheet on phones, where the fixed call bar carries the call and inspection actions |
| Hero | `hero/hero-cinematic.tsx` | Live: full-bleed photograph, flat 65 percent navy dim, headline and both actions over the left half, no caption. The small khaki label ("Alabama roofing contractor") is the H1's first line, a block span inside the heading, so the page's one H1 names the trade and the state before the tagline (6 December 2026). The earlier A (lower-third panel) and B (editorial frame) are kept at `/dev/hero-a` and `/dev/hero-b` |
| HeroVideo | `hero/hero-video.tsx` | Poster first, muted looping film when motion and data allow, one real pause and play button, pauses off-screen. Rendered by the hero only when `film` is on in `hero.ts` |
| Slate | `hero/slate.tsx` | The film caption naming the roof on screen |
| ProcessStepper | `sections/process-stepper.tsx` | Homepage process (also on the Services index), the About page values, the Contact page's "What happens after you reach out" and the Free Inspection page's "What the free inspection includes": a navy track one viewport tall per step with a viewport-height sticky panel inside it. The "Our process" label, the heading and a 1 to 4 index (buttons that scroll to each step) stay on the left; the step whose share of the track the scroll has reached stands on the right and swaps with a 600 ms rise and fade (crossfade only under reduced motion). All four steps stay in the document for screen readers. Copy lives in `src/data/process.ts`; interior pages list the same steps with `ProcessSection`. The scroll measuring lives in `use-scroll-steps.ts`, shared with AreasStepper and ServicesStepper; the About page reuses it for the four values (`noun="value"`, `listLabel="Values"`) |
| AreasStepper | `sections/areas-stepper.tsx` | Homepage service area, on navy, on the same pinned track as the process (one viewport of scroll per area, five in all): the "Service area" label, the heading, a 1 to 5 index and a quiet link to the area index hold still on the left; the area whose share of the track the scroll has reached stands in the middle (its name in display serif, then region and counties, the local note and a link to its page; only the visible link is in the tab order) and the map on the right tints that area's counties. On phones the area text and a label-free map share one row under the heading. Copy comes from `service-areas.ts`; the home area reads "Lee County" through its `mapName`. Takes `id`, `eyebrow`, `title` and `indexLink` (`null` hides the link): the Service Area page reuses it as "Where we work" / "Five metros, one standard." with no index link, since it is the index |
| ServicesRail | `sections/services-rail.tsx` | Homepage services as four photographs read sideways, full-bleed like the hero (viewport width and height, no gutters, gaps or corners): a navy track one viewport tall per photograph with a sticky viewport-height panel; the row slides left with the scroll so each photograph fills the screen in turn, its service name centered over a flat 45 percent navy dim, the whole photograph a link to the service page (hover lightens the dim to 35 percent and pushes the still in 2 percent). Uses each service's lead photo from `services.ts`. The `rail-*` rules in `globals.css` pin the row only when motion is allowed and script is running; otherwise the photographs stack |
| ServicesStepper | `sections/services-stepper.tsx` | The Services index's centerpiece: the four services on the process stepper's pinned track (one viewport of scroll per service), each over its own lead photograph filling the panel under a flat 60 percent navy dim. The "What we do" label, the heading and a 1 to 4 index hold still at the top of the panel, clear of the sticky header; the current service stands mid-left (khaki number, name in display serif, summary, a translucent pill to its page carrying the service's `cta` text from `services.ts`) and swaps with the process section's rise and fade (crossfade under reduced motion). Every service and photograph stays in the document for screen readers |
| Buttons | `cta.tsx` | `ButtonLink`, `Button`, `CallLink`. Variants are named for the ground they sit on: `khaki`, `white` (the hero's Contact button over the dimmed photograph) and `outline-light` on navy or film; `navy` and `outline-dark` on light grounds; `text-light` and `text-dark` for inline actions. Minimum height 48 px |
| PageHero | `page/page-hero.tsx` | Warm-white opener, now used only by the privacy policy and terms pages: breadcrumbs, H1 in a 5-column text block, lead, actions, 7-column photograph with a khaki-rule caption (the service pages, guides and metro pages open on navy through `Opener` in navy-blocks.tsx since 6 December 2026) |
| NavyBlocks | `page/navy-blocks.tsx` | The blocks the interior pages share on navy: `Opener` (breadcrumbs in the label style, H1, lead, the lead photograph at 50 to 70 svh with its slate caption, each sliding in on load), `Block` (optional khaki label, serif heading, optional lead and `aside` in the left four columns, content in the right seven, hairline above, both revealed on scroll), `Figure` (16:10 photograph with slate caption) and `Rule` (a bare hairline). Used by LongPageView, AreaPageView and the project pages |
| AreaPageView | `page/area-page.tsx` | The five metro pages (`src/data/service-areas.ts`) on navy end to end, reworked 6 December 2026: the Opener; "What roofs in [region] are up against" beside its two paragraphs; the four services as ServiceLinks rows; the documented roofs in the metro as hairline rows with a small aerial, the name, the town and the shingle (hidden where there are none); the towns in two or three columns between hairlines with the counties in the lead; the map tinted for the metro with the other four metros as hairline links under the heading; the FAQ; and the closing invitation with "Free roof inspections in [metro]" |
| ReviewsPage | `src/app/reviews/page.tsx` | `/reviews`, added 6 December 2026 for the branded review searches: breadcrumbs, H1 and lead in the Opener's style (no photograph), the rating with its date, khaki links to Google and the BBB, then ReviewsSection with every review on file and the closing invitation. No review structured data on purpose |
| ReviewsSection | `sections/reviews-section.tsx` | The reviews as serif quotations between hairlines with the author, the service and "Google review" under each; closes with the rating, its count and date, a link to the reviews page (`allHref`, default `/reviews`, null on that page) whenever `limit` cuts the list short, and the Google link |
| Split | `page/split.tsx` | Heading column plus content column (`ground` picks warm, paper or navy); no page uses it since the metro pages moved to navy on 6 December 2026, kept for a paper page if one is needed. `Paragraphs` (same file) is the reading-measure paragraph stack, with a navy tone for the long pages and metro pages |
| ProcessSection | `sections/process-section.tsx` | Numbered steps as a hairline list on the area pages; numbers are used because the content is a sequence. The service pages and guides use ProcessStepper for their own steps |
| FeaturedProject | `sections/featured-project.tsx` | Homepage, on navy: the "Featured project" label with a quiet link to all projects, then one project's photograph (the Fairhope aerial the hero opens on) at full container width, 16:9 (4:3 on phones), with the town as a slate caption. On devices with a pointer the title, summary, spec pairs (Location, Shingle, Color, Work) and a "See the project" line sit hidden over the photograph and fade in over a flat 65 percent navy dim on hover or keyboard focus, while the still pushes in 2 percent; on touch screens they sit under the photograph. The whole entry links to the project page. `homepageProject` in `projects.ts` picks the project |
| WorkList | `sections/work-list.tsx` | The Work page list on navy: six slots (`workSlots`), one project per row, photograph (4:3, 5:4 from `md`) beside the words, sides alternating; khaki label with the work and year, serif name, town, and "View project" that fades in on hover (always shown on touch) while the photograph pushes in 2 percent. The title's link is stretched over the row; rows use `Reveal` |
| AlabamaMap | `alabama-map.tsx` | Traced state outline over its 67 county lines (every shared border drawn once), four metro dots and a star on Lee County, labels with a halo in the ground color; `active` tints that area's counties and enlarges its marker; `compact` hides the labels below md |
| InspectionForm | `form/inspection-form.tsx` | The previous site's five fields (name, email, phone, service, message), hand-written validation (`src/lib/lead.ts`) shared with the API, delivery straight to Web3Forms from the browser (or to `/api/lead` without the public key), error summary that takes focus, inline errors tied with `aria-describedby`, honeypot. Fields take their ground: white on paper, a faint translucent wash with the khaki hairline on navy (`tone`). `stacked` is the contact card: one column, full-width button, fine print under it; otherwise the first four fields pair up and the phone number sits beside the button (`heading`, `intro`, `submitLabel`) |
| ContactPanel | `sections/contact-panel.tsx` | The previous site's contact section in the new theme, shared by the Contact and Free Inspection pages and closing the Services index: a khaki label, "Get in touch." (`title`; the H1 on both pages, which open on this section: `as`, `rule`; the Free Inspection page passes "Get in touch for a free roof inspection." so the two H1s differ), phone, email and hours with khaki icons, a khaki call button and an outline second action (`secondary`), and the stacked form in a navy-700 card with a khaki hairline (`eyebrow`) |
| Points | `page/points.tsx` | Named points between hairlines: the lead phrase on the left, the explanation on the right (the long-form service pages, and the four process steps on every project page, on navy) |
| LongPageView | `page/long-page.tsx` | The six service pages and guides (`src/data/pages.ts`) on navy end to end, reworked 6 December 2026: breadcrumb, H1, lead and the lead photograph with its slate caption; the intro under a khaki label (the page name) and each prose block under a bare serif heading, each beside its paragraphs and revealed on scroll, a prose photograph sitting over its paragraphs; the points as hairline rows under "In detail"; the steps as the pinned ProcessStepper under "How it works"; the FAQ under "FAQ"; and the homepage's closing invitation (ClosingInvite) carrying the page's own closing question and line over the full-bleed photograph, with the pill to the contact page in place of the inspection form. The earlier warm-white and paper alternation and the opener's buttons are gone |
| MobileActionBar | `mobile-action-bar.tsx` | Call and inspection buttons fixed to the bottom on phones |
| FaqSection | `sections/faq-section.tsx` | Heading in the left column, the questions as native `<details>` disclosures (`faq.tsx`: summary row with a chevron that turns when open, answer under it, hairline between items) over a khaki rule in the right, so every answer is in the server HTML for search and answer engines (the Radix accordion was dropped on 6 December 2026 because it left closed answers out of the HTML); interior pages on paper with an optional lead, the homepage on navy with the "FAQ" label and nothing under the heading (`eyebrow`, `tone`). The page emits the FAQ structured data |
| FinalCta | `sections/final-cta.tsx` | Navy field with a headline and the inspection form; no page uses it since the metro pages took the closing invitation on 6 December 2026 |
| ClosingInvite | `sections/closing-invite.tsx` | Closing section of the homepage, the About page, the project pages and, with each page's own `heading` and `line`, the six service pages and guides: a full-bleed aerial under the hero's flat 65 percent navy dim, most of a viewport tall, with one centered question in H1 serif, one line under it and one translucent pill (`translucent` variant, warm white at 10 percent with a 40 percent border) to the contact page. Copy and photograph in `src/data/closing.ts` |
| Reveal | `reveal.tsx` | Client wrapper that rises 16 px and fades in the first time it scrolls into view (About page blocks, Work rows, project page sections). The server HTML is fully visible; nothing is hidden until the script runs, anything already on screen stays put, and reduced motion never hides anything. `delay` staggers a second column by 120 ms |

## States and interaction

- Focus: 2 px outline in `blue` on light grounds and `khaki` on navy, offset 3 px, on `:focus-visible` only. Never removed.
- Hover: a color or border change over 160 ms (`duration-micro`); no movement, no scale.
- Touch targets: 44 px minimum, 48 px for primary actions.
- Reduced motion: the hero entrance and transitions are disabled, the process steps crossfade instead of moving, the film does not autoplay but can be started with its button, and smooth scrolling is turned off.
- Data saver and 2G connections: the film does not autoplay; the poster stays.

## Motion

| Token | Value |
|---|---|
| `duration-micro` | 160 ms, hover and focus changes |
| `duration-panel` | 280 ms, sheet and menu panels |
| `duration-entrance` | 600 ms, the hero entrance, the process-step swap and the About page reveals |
| `ease-standard` | cubic-bezier(0.2, 0, 0, 1) |
| `ease-out-expo` | cubic-bezier(0.16, 1, 0.3, 1), the entrance curve |

Three sections on the homepage are scroll-driven, all at the owner's request: the process section and the service-area section pin for one screen of scroll per item (four steps, five areas) and show one at a time, each rising 2 rem with a fade as the scroll crosses into its share of the track, the map's county tint fading with it; the services rail pins for four screens and slides its row of photographs sideways in step with the scroll (linear, no easing, so it never fights the visitor's hand). No parallax, no animated counters, no entrances on any other section.

## Writing

Sentence case everywhere, including buttons and navigation. Plain verbs: "Request a free inspection", "Call (334) 318-7255", "See our work". Captions state facts (town, manufacturer, product, color) and nothing a visitor could mistake for a claim the company has not made. Insurance language follows Alabama law: the company documents and meets the adjuster; the homeowner keeps control of the claim; nothing promises approval.

## Contrast table

Ratios computed from the token values above (WCAG 2.2 relative luminance). AA requires 4.5:1 for body text and 3:1 for large text and interface boundaries.

| Pairing | Ratio |
|---|---|
| ink on warm | 13.5 |
| ink on paper | 12.2 |
| ink on white | 15.0 |
| ink-muted on warm | 6.6 |
| ink-muted on paper | 6.0 |
| blue on warm | 8.1 |
| on-navy on navy | 13.5 |
| on-navy on navy-700 | 11.1 |
| on-navy-muted on navy | 8.1 |
| khaki on navy | 8.6 |
| navy on khaki (khaki button) | 8.6 |
| error on warm | 5.9 |
| error-on-navy on navy | 8.8 |
| white on blue | 9.0 |
| ink-faint on warm | 3.3 (fails for text; reserved for disabled controls, never for copy) |
| khaki-deep on warm | 3.6 (large text only: the process step numbers) |
