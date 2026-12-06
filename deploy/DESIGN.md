---
name: Precision Roofing Alabama
description: An aerial film of finished Alabama roofs with a quiet editorial layer set over it; navy as material, khaki as hairline, Source Serif speaking and Plus Jakarta Sans working.
colors:
  navy: "#112840"
  navy-deep: "#0b1b2c"
  navy-700: "#1a3656"
  navy-600: "#23436a"
  blue: "#284b70"
  blue-700: "#1f3c5b"
  khaki: "#d2c3a5"
  khaki-light: "#e6dcc7"
  khaki-deep: "#8c7d64"
  warm: "#f5f3ed"
  paper: "#ece8dd"
  white: "#ffffff"
  ink: "#112840"
  ink-muted: "#45586e"
  ink-faint: "#7a889a"
  on-navy: "#f5f3ed"
  on-navy-muted: "#b5c0ce"
  error: "#b3261e"
  error-on-navy: "#f2b8b5"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.5rem, 1.6rem + 3.4vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  h1:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.25rem, 1.5rem + 2.6vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.875rem, 1.35rem + 1.8vw, 3.125rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  h3:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  h4:
    fontFamily: "Plus Jakarta Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    lineHeight: 1.3
  lead:
    fontFamily: "Plus Jakarta Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.125rem, 1.02rem + 0.4vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Plus Jakarta Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Plus Jakarta Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Plus Jakarta Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.01em"
rounded:
  none: "0px"
  xs: "2px"
  lg: "3px"
  xl: "4px"
spacing:
  spec-row: "0.625rem"
  list-row: "1.25rem"
  stack: "2.5rem"
  col-gap: "clamp(1rem, 2vw, 2rem)"
  gutter: "clamp(1.25rem, 4vw, 4rem)"
  section-sm: "clamp(3rem, 4.5vw, 5rem)"
  section: "clamp(4rem, 6vw, 7.5rem)"
components:
  button-khaki:
    backgroundColor: "{colors.khaki}"
    textColor: "{colors.navy}"
    typography: "{typography.small}"
    rounded: "{rounded.xs}"
    padding: "12px 20px"
    height: "48px"
  button-khaki-hover:
    backgroundColor: "{colors.khaki-light}"
    textColor: "{colors.navy}"
  button-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    typography: "{typography.small}"
    rounded: "{rounded.xs}"
    padding: "12px 20px"
    height: "48px"
  button-navy-hover:
    backgroundColor: "{colors.navy-700}"
    textColor: "{colors.on-navy}"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.on-navy}"
    typography: "{typography.small}"
    rounded: "{rounded.xs}"
    padding: "12px 20px"
    height: "48px"
  button-outline-dark:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    typography: "{typography.small}"
    rounded: "{rounded.xs}"
    padding: "12px 20px"
    height: "48px"
  button-text-dark:
    backgroundColor: "transparent"
    textColor: "{colors.blue}"
    typography: "{typography.small}"
    padding: "12px 4px"
    height: "48px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xs}"
    padding: "12px 14px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-navy}"
    typography: "{typography.small}"
    rounded: "{rounded.xs}"
    padding: "0 8px"
    height: "44px"
  slate-caption:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    typography: "{typography.caption}"
    rounded: "{rounded.xs}"
    padding: "12px 16px"
  mobile-action-bar:
    backgroundColor: "{colors.navy-deep}"
    textColor: "{colors.on-navy}"
    typography: "{typography.small}"
    height: "56px"
---

# Design System: Precision Roofing Alabama

## Overview

**Creative North Star: "The Opening Slate"**

The site is the company's own aerial film of finished Alabama roofs, with the company's name set over it the way a film opens on its title. Everything else is the editorial layer that a well-set magazine puts around a photograph: quiet, precise, left-aligned, and out of the picture's way. The footage and the photographs do the persuading; type, color and layout stay still and encode facts. Nothing is decorative. Every hairline marks a boundary, every number marks a sequence or a measurement, every panel is solid.

Navy is a material, not a tint. The hero dim (one flat 65% layer over the photograph), the header, the process stepper, the services rail, the featured project, the reviews, the service-area stepper, the FAQ, the interior pages' closing form and the footer are solid navy fields, the About page runs on navy end to end with khaki hairlines between its sections, and the homepage closes on a second dimmed photograph; between them the editorial sections alternate warm white and paper. Khaki is rationed to structure: hairline rules, the caption's left bar, specification rows and the one solid primary button on navy. Brand blue appears only where something is interactive on a light ground. Depth comes from the color fields themselves; the page flow casts no shadows.

The world refuses the contractor default (a darkened stock photo, centered text, three icon cards, a review carousel) and the generic SaaS surface (rounded cards, bento grids, pills, eyebrow labels, gradients, glass, scroll fades). Those refusals are pinned by the client brief and confirmed by the build.

**Key Characteristics:**
- Film and photographs run full-bleed or edge-to-edge in their column; text sits beside them or on a solid navy panel over them, never on a gradient scrim.
- Every image and video carries a slate caption naming where it is: a 2px khaki left bar and 13px Plus Jakarta Sans.
- Source Serif 4, semibold, sentence case and tight, for display and h1 to h3; Plus Jakarta Sans for everything else, including a spec-sheet voice for project data.
- Square corners (2px), 1px khaki hairline rules, no shadows in the page flow.
- A 12-column grid; headings own the left four columns, content the right eight; nothing is centered.
- Scroll-driven motion only where the owner asked: the hero text block settles upward 16px over 600ms; the homepage process and service-area sections, and the About page's values on the same stepper, pin for one screen of scroll per item and swap one for the next with a 32px rise and fade over 600ms (the map's county tint fades with it); the services rail under it pins for four screens and slides its photographs sideways in step with the scroll. On the About page, at the owner's request, each block rises 16px and fades in over 600ms the first time it scrolls into view (nothing is hidden before the script runs, anything already on screen stays put, and reduced motion gets no movement). Everything else moves only in response to the visitor.

## Colors

Five pinned brand colors and a short set of tints derived from them, grouped so every text pairing has a named ground and passes WCAG 2.2 AA.

### Primary
- **Navy** (`navy`, pinned by the brief): the primary field. Header, the hero dim, process stepper, services rail, featured project, reviews, service-area stepper, the homepage FAQ, the interior pages' closing form and footer are solid navy; it is also the body text color on light grounds (`ink` is the same value under a text-role name).
- **Deep Navy** (`navy-deep`, derived): the footer, the mobile action bar and the slide-in menu sheet. One step darker than the fields above it so a floating element reads as its own layer without a shadow doing the work.
- **Navy 700 / Navy 600** (`navy-700`, `navy-600`, derived): hover on the navy button, the dropdown menu panel, the image placeholder inside a navy field, and the "sent" panel of the form on navy. Navy 600 is the hover of a menu row.

### Secondary
- **Brand Blue** (`blue`, pinned by the brief): reserved for interactive elements on light grounds. Inline links and arrow links, the focus ring on warm white, the active dot on the Alabama map, the form caret and accent color. It never fills a surface.
- **Blue 700** (`blue-700`, derived): declared as the darker step of blue; not reached for in the shipped components.

### Tertiary
- **Khaki** (`khaki`, pinned by the brief): the material accent. Hairline rules and borders, the 2px left bar on every caption, the active-nav underline, the primary button and the focus ring on navy, and the "On screen" label in the film slate.
- **Khaki Light** (`khaki-light`, derived): hover of the khaki button; the shadcn `accent` hook on light grounds.
- **Deep Khaki** (`khaki-deep`, derived): the large Source Serif step numbers in the process section on light grounds (on the homepage's navy stepper they are plain khaki). The one khaki dark enough (3:1 on warm white) to carry display-size figures on a light ground.

### Neutral
- **Warm White** (`warm`, pinned by the brief): the page background and the text color on navy (`on-navy` is the same value under a text-role name).
- **Paper** (`paper`, derived): the alternating editorial ground (about, reviews, long-form interiors) and the placeholder block behind loading photographs.
- **White** (`white`, pinned by the brief): form fields, the form's "sent" and alert panels on light grounds, and the frame behind the CertainTeed mark in the footer. Never a page ground.
- **Ink Muted** (`ink-muted`, derived): secondary copy on light grounds: leads, body paragraphs, spec labels, captions, breadcrumbs.
- **Ink Faint** (`ink-faint`, derived): placeholder text and the breadcrumb separator only. Never readable copy.
- **On-Navy Muted** (`on-navy-muted`, derived): secondary copy on navy fields, the mirror of Ink Muted.
- **Error / Error on Navy** (`error`, `error-on-navy`): form validation text and borders, one value per ground. `success` and `success-on-navy` are declared in the stylesheet and unused today.

### Named Rules
**The Ground Names the Color Rule.** Every text and control color is chosen by the ground it sits on, and the token says so: `ink` and `blue` on warm or paper, `on-navy` and `khaki` on navy. Wrap a navy field in `theme-navy` and every shadcn hook (primary, border, ring, muted) remaps itself; page components still write the explicit token so the intent reads in the markup.

**The Khaki Ration Rule.** Khaki is structure, not decoration: a 1px rule, a 2px bar, an underline, one solid button per navy field. If khaki is filling an area larger than a button, it is wrong.

**The Blue Means Touch Rule.** Brand blue appears only on something the visitor can act on, and only on light grounds. Static text is never blue, and blue never fills a surface.

## Typography

**Display Font:** Source Serif 4 (with Georgia, Times New Roman, serif)
**Body Font:** Plus Jakarta Sans (with Helvetica Neue, Arial, sans-serif)

**Character:** Source Serif speaks; Plus Jakarta Sans works. Chosen to read professional and trustworthy: a modern transitional serif with real authority at semibold, and a clean geometric sans with warmth. The serif carries the voice in semibold (600), sentence-case headlines set tight (-0.02em at display size); the variable sans does every working part: navigation, body, leads, labels, forms, specification rows and the figures. Both are self-hosted Latin subsets through `next/font/local`: Source Serif 4 variable (weight 200 to 900, optical-size axis) and Plus Jakarta Sans variable (weight 200 to 800).

### Hierarchy
- **Display** (Source Serif 600, clamp 40 to 84px, line-height 1.02, -0.02em): reserved. The homepage hero headline is set at H1 size so it holds two lines over the left half of the photograph.
- **H1** (Source Serif 600, clamp 36 to 68px, line-height 1.05, -0.02em): the interior page title in the editorial opener, navy on warm white, in the left five columns.
- **H2** (Source Serif 600, clamp 30 to 50px, line-height 1.08, -0.015em): section headings in the left four columns; also the large process step numerals in Deep Khaki.
- **H3** (Source Serif 600, clamp 22 to 28px, line-height 1.2, -0.01em): service row titles, the lead project title, the form heading, legal section headings.
- **H4** (Plus Jakarta Sans 500, 19px, line-height 1.3): the working subheading. Point leads, process step titles, insurance column heads, FAQ questions, credibility figures, mobile menu items. The stylesheet's base rule sets `h4` to 600; shipped components set it to 500 with `font-medium`, and 500 is the value in use. It also serves as the Source Serif size for the footer tagline and the project entry title.
- **Lead** (Plus Jakarta Sans 400, clamp 18 to 22px, line-height 1.5): the one paragraph under a heading, in Ink Muted or On-Navy Muted, at 66ch (`measure`) or 52ch beside media (`measure-narrow`).
- **Body** (Plus Jakarta Sans 400, 17px, line-height 1.6): paragraphs and FAQ answers at 66ch; 78ch (`measure-wide`) only for legal text.
- **Small** (Plus Jakarta Sans 400 or 500, 15px, line-height 1.5): buttons, navigation, spec table rows, footer links, form labels, process step copy. Medium weight when it is an action or a value; regular when it is description.
- **Caption** (Plus Jakarta Sans 400, 13px, line-height 1.45, +0.01em): slate captions, breadcrumbs, spec captions under figures, form hints and errors, the live result count.

### Named Rules
**The Source Serif Speaks, Plus Jakarta Sans Works Rule.** Source Serif is for display and h1 to h3 and for a quotation (reviews are set in Source Serif at body size). Every label, control, figure and specification is Plus Jakarta Sans. No third face, no monospace.

**The Sentence Case Rule.** Every headline, button and navigation label is sentence case. No all-caps tracking, no eyebrow label above a heading (the exceptions are the small khaki labels the owner asked for: over the hero headline and the homepage sections, and over every section of the About page, where the two reading columns use them as their headings), no single accented word inside a headline. The heading carries its own weight.

**The Tabular Figures Rule.** Phone numbers, specification values, step numerals and counts use `tabular` (tabular lining numerals) so they line up and do not jitter.

## Layout

A 12-column grid at 1024px and up inside a 1440px (`90rem`) container with fluid side gutters (clamp 20 to 64px) and a fluid column gap (clamp 16 to 32px). Below 1024px everything stacks in one column, heading first.

The working rhythm is the `Split`: section heading and lead in columns 1 to 4, content in columns 5 to 8 (or 12). The homepage hero text block is capped at 46rem on the left edge; the interior opener (`PageHero`) sets the title and lead in the left five columns and the photograph in the right seven, aligned to the bottom. Areas and the final form invert the proportion (7/5 and 5/7) because the map and the form need the room. Nothing is centered; the Alabama map is the one block centered within its column on phones (`mx-auto`), and even there the text stays left.

Vertical rhythm has two section steps: `section` (clamp 64 to 120px) for a full section and `section-sm` (clamp 48 to 80px) for the footer and short related-link bands. Inside a section, blocks stack at 40px (`stack`); list rows (services, areas, points, FAQ) pad 20 to 28px and are separated by hairlines; spec rows pad 10px. The sticky header is 64px (80px from 1024px); on phones the fixed action bar is 56px and the body carries matching bottom padding.

Media is full-bleed in the hero and edge-to-edge in its column elsewhere, at 4:3 (photographs), 16:9 (the lead project) or 3:2 (the owners' portrait), always `object-cover` on a paper or navy placeholder.

Breakpoints are Tailwind's defaults (640, 768, 1024, 1280) plus a single `min-[1400px]` step used only by the comparison hero A.

### Named Rules
**The Left Four Columns Rule.** Headings live in the left four columns and content in the right eight, on every long-form section, so the reader always knows where the heading is.

## Elevation & Depth

This is a flat system. Depth is tonal: solid navy fields against warm white and paper, Deep Navy under floating bars, and translucent navy (70 to 85%) under captions and the pause control where they sit on footage or a photograph. No surface in the page flow casts a shadow, and no surface blurs what is behind it.

### Shadow Vocabulary
- **Bar** (`box-shadow: 0 -8px 24px rgba(17, 40, 64, 0.18)`): the fixed call/inspection bar on phones, which floats over page content.
- **Sheet** (`box-shadow: -16px 0 48px rgba(11, 27, 44, 0.35)`): the slide-in navigation sheet, which floats over the page from the right.

### Named Rules
**The Floating-Only Rule.** A shadow exists only on an element fixed over scrolling content (the phone bar, the menu sheet). Anything in the page flow, hovered or not, is flat.

**The Solid Panel Rule.** Text over film or photography sits on a solid or near-solid navy panel (captions at 80 to 85%) or over one flat navy dim covering the whole frame (the homepage hero, 65%), never on a gradient scrim and never on glass.

## Shapes

Square. Every corner is 2px (`xs`; `sm` and `md` are aliases of the same value), on buttons, inputs, image frames, panels and focus outlines. The slide-in sheet and the dropdown menu panel are allowed 3 to 4px (`lg`, `xl`) because they float; nothing else reaches past 2px. There are no pills and no rounded cards.

Boundaries are drawn with 1px khaki hairlines (`rule-top`, `rule-bottom`; on navy, khaki at 38% through the `border` hook). A hairline marks the edge between rows in a list, between rows in a specification table, above and below a filter bar, or between the footer body and its legal line. Captions carry a 2px khaki (or navy, on paper) left bar. Outlined buttons use a 1px border in the text color at 60 to 70% opacity, sharpening to 100% on hover.

Images are clipped to their aspect box with the same 2px corner; the hero film is unclipped and full-bleed.

### Named Rules
**The Hairline Encodes a Boundary Rule.** A rule is drawn only where two things meet: rows, sections, a caption and its image. Rules are never used in pairs to frame a block, and never as decoration.

## Components

### Buttons
Square, Plus Jakarta Sans medium at 15px, 48px minimum height, 12px by 20px padding; the label is sentence case. Variants are named for the ground they sit on so contrast is never a guess.
- **Shape:** square (2px radius).
- **Khaki** (primary on navy or over footage): khaki fill, navy text; hover to Khaki Light. Focus outline khaki.
- **Navy** (primary on warm white or paper): navy fill, warm white text; hover to Navy 700. Focus outline blue.
- **Outline Light** (secondary on navy): 1px warm-white border at 70%, warm-white text; hover sharpens the border and tints the fill to warm white at 10%.
- **Translucent** (over a dimmed photograph): warm white at 10% with a 1px warm-white border at 40% and a light backdrop blur, warm-white text; hover deepens both to 20% and 70%. Used once, as the closing pill.
- **Outline Dark** (secondary on light grounds): 1px navy border at 60%, navy text; hover sharpens the border and tints navy at 5%.
- **Text Light / Text Dark**: inline actions with a 1px underline (khaki at 70% on navy; blue at 40% on light) that sharpens on hover.
- **Arrow link**: the recurring "see more" action is a Small medium link in blue (khaki on navy) with a 16px arrow-up-right icon; no border, no fill.
- **Hover / Focus:** color and border changes only, 160ms standard ease. Focus is a 2px outline offset 3px on `:focus-visible` only. Disabled: 60% opacity, not-allowed cursor.
- **Call link**: any phone number set as an action also gets tabular figures.

### Slate Caption (signature)
The film grammar's caption: names the roof on screen. Over footage it is navy at 80% with a 13px khaki "On screen" label, the title and place in Small medium, and, on hover or focus, a specification line and an arrow link that unfold over 280ms. On paper it is text only with a 2px navy left bar and an "In the frame" label. Still photographs carry the same voice as a figcaption: a 2px khaki left bar, 12px indent, Caption in Ink Muted. Project thumbnails carry a city label in the lower-left corner on navy at 85%.

### Specification Table (signature)
A `dl` of hairline-separated rows (10px padding) in Small: label in Ink Muted on a 7rem-plus left column, value in Ink medium on the right. Used under every project entry (location, shingle, color, work) and for the owners' facts. On navy the same rows use On-Navy Muted and On-Navy.

### Rule List (Points, Services, Areas, Process)
Lists are editorial rows between hairlines, never cards. A row is a two-column grid at 768px and up: the lead phrase (H4 Plus Jakarta Sans medium, or H3 Source Serif for services) on the left in a minmax(11 to 12rem, 1fr) column, the explanation at reading measure on the right, an optional arrow icon at the far edge. Linked rows underline their title on hover. The process list is numbered because the content is a sequence: a Source Serif H2 numeral in Deep Khaki above each step, rows separated by hairlines on phones and by 1px khaki verticals from 1024px. The About page's four values are read on the homepage's pinned stepper, numbered 1 to 4 like the process steps at the owner's request, though they are not a sequence.

### Cards / Containers
There are no cards. A project entry is a photograph, a Source Serif title and a specification table, with no border and no fill. The only bordered panels are form feedback (1px khaki or error border, white fill on light grounds; translucent khaki border and Navy 700 fill on navy) with 24px padding for the "sent" state and 12px by 16px for alerts.

### Inputs / Fields
- **Style:** white fill, 1px khaki border, square (2px), 12px by 14px padding, Body text in Ink, placeholder in Ink Faint. Labels are Small medium above the field, hints and errors are Caption below. Selects hide the native arrow and draw a 20px chevron in Ink Muted; textareas resize vertically.
- **Focus:** 2px blue outline offset 2px (khaki on navy).
- **Error:** border turns `error`, the message in `error` is tied with `aria-describedby`, and an error summary above the fields takes focus.
- Fields sit in a two-column grid from 640px with 20px gaps; the submit button is the Navy variant on light grounds and Khaki on navy, with the phone number set beside it as the fallback.

### Navigation
- **Header:** 64px (80px from 1024px). On interior pages a sticky solid navy bar with a 1px khaki hairline under it; on the homepage it is fixed over the hero at 15% navy with no hairline and turns solid (with the hairline) once the page scrolls 24px, over 280ms. Links are Small medium in On-Navy at 85%, 44px tall, 8 to 12px side padding; hover brings them to 100%; the active page carries a 2px khaki underline offset 8px. A dropdown item, if one returns, renders a Navy 700 panel sized to its longest label (15rem minimum), square, no shadow, with label-only rows that hover to Navy 600. The logo on the left is the home link; Home, Work, About and Contact sit on the right with 4 to 8px between them, nothing in the middle and no button. No phone number in the bar: it lives in the fixed call bar on phones and in the footer.
- **Footer:** Deep Navy. Left: the logo, the tagline in H4 serif, one Small line in On-Navy Muted. Right, in two columns under Small khaki labels ("Navigation", "Contact"): the header's four links plus Service area, then the phone and email, all in Body On-Navy turning khaki on hover, with Instagram and Facebook as 44px Outline Light icon buttons and a "BBB" text button in the same style under the email. Under a hairline, the Caption legal line (copyright, license number) with the two policies. Kept short at the owner's request: no service or area lists, no hours, no CertainTeed mark.
- **Menu sheet (below 1024px):** slides from the right, Deep Navy, up to 24rem, with items in H4 medium separated by hairlines and children indented in Small On-Navy Muted; ends with the Khaki button, an Outline Light call link and the hours in Caption.
- **Mobile action bar:** fixed to the bottom on phones, two cells of 56px: a Deep Navy call cell and a Khaki inspection cell, separated by a 1px warm-white line at 20%.
- **Breadcrumbs:** Caption, slash separators in Ink Faint, links in Ink Muted that underline on hover, the current page in Ink.
- **Work list:** one project per row on navy, the photograph (4:3, 5:4 from 768px) beside the words with the sides alternating; the khaki label carries the work and the year, the serif name carries the link, stretched over the whole row so the row is clickable and the accessible name stays short. On hover the photograph pushes in 2% over 700ms and "View project" fades in over 280ms; on touch screens it is always shown. Rows rise in on first view like the About page blocks.

### Alabama Map (signature)
An SVG state outline (paper fill with a 40% navy stroke on light grounds; Navy 700 with a 60% khaki stroke on navy) over its 67 county lines (0.75px, navy at 15% on light grounds, khaki at 25% on navy, every shared border drawn once), with four metro dots and a star on Lee County: 6px navy dots (khaki on navy), 8px blue for the active metro with a 15% blue halo (khaki at 25% on navy), an 11px star for the home office in blue or khaki, the active area's counties filled blue at 10% (khaki at 15%), and 15px Plus Jakarta Sans medium labels with a 4px halo in the ground color that underline on hover.

### Accordion (FAQ)
Hairline-separated items; the trigger is the question in H4 Plus Jakarta Sans medium, 56px minimum, square, no border, with a 20px chevron in blue (khaki on navy); the answer is Body at measure in Ink Muted. Open and close runs 200 to 320ms.

## Do's and Don'ts

### Do:
- **Do** open every page with the company's own media: the aerial film on the homepage, a still in the editorial frame elsewhere, and give every image and video a slate caption naming where it is (2px khaki left bar, Caption).
- **Do** choose the button variant by its ground: Khaki and Outline Light on navy or film; Navy and Outline Dark on warm white or paper.
- **Do** build lists as hairline-separated rows with the lead phrase on the left and the explanation on the right; number them only when the content is a real sequence.
- **Do** put section headings in the left four columns and content in the right eight, and keep every line of copy at 66ch (52ch beside media, 78ch only for legal text).
- **Do** keep corners at 2px, rules at 1px khaki, touch targets at 44px (48px for primary actions), and focus as a 2px outline offset 3px in blue on light grounds and khaki on navy.
- **Do** let the authored motion stay the hero text block settling 16px over 600ms and the homepage process steps and service areas swapping with a 32px rise over 600ms as the scroll advances, and the About page's blocks rising 16px as they first scroll into view, all with `cubic-bezier(0.16, 1, 0.3, 1)` and only when motion is allowed; everything else moves in response to the visitor in 160ms (color) or 280ms (panels), and a still may push in 2% over 700ms on hover.
- **Do** wrap any navy field in `theme-navy` so shadcn primitives dropped inside remap to khaki primary, translucent khaki borders and khaki focus rings.

### Don't:
- **Don't** use rounded cards, bento grids, pills (the hero's "Begin a conversation" and the closing "Start a conversation" buttons are the exceptions, at the owner's request), badges, eyebrow or kicker labels (beyond the small khaki labels the owner asked for on the homepage: the hero's, "Our process", "Featured project", "Feedback", "Service area" and "FAQ", and on the About page "Values", "Owners", "Credentials" and the headings of its reading columns), or three-column icon cards; a list of facts is rows between hairlines, not tiles.
- **Don't** use gradients, glass or backdrop blur, darkened stock photography, or any scrim under text; text over media sits on a solid or 80 to 85% navy panel.
- **Don't** cast a shadow on anything in the page flow; only the fixed phone bar and the slide-in sheet float, and only they carry `bar` and `sheet`.
- **Don't** animate on scroll anywhere but the homepage process steps and services rail: no fades on other sections, no parallax or counters; no hover movement on controls (color and border changes only).
- **Don't** center text or compositions; the left edge is the anchor on every section, including the hero. The service names on the homepage rail photographs are the one centered exception, at the owner's request.
- **Don't** set anything in all-caps tracking, add a third typeface or a monospace, or put Source Serif on a label, control or figure.
- **Don't** fill a surface with khaki or blue, use blue for static text, introduce a sixth hue, or use Ink Faint for readable copy.
- **Don't** float the header translucent over anything but the homepage hero, whose flat 65% dim keeps the white links readable; interior pages keep the solid bar and hairline.
