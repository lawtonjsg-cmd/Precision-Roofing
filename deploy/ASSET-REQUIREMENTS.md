# Asset requirements

What the finished site needs from Precision Roofing Alabama, what is in place today, and exactly where each file goes. Everything currently on the site is the company's own material; nothing was generated or taken from stock.

## Where today's media came from

| Source | What was taken | Date |
|---|---|---|
| www.precisionroofingalabama.com (live site) and its public source repository | Every photograph, the logo files, the CertainTeed badge, the 6-second aerial clip, business facts, review text | 2026-12-04 |

The `impeccable embed-prompt --scan` provenance check reports all 44 raster files as having no embedded generation prompt. That is expected: they are photographs and crops of photographs, not generated images. Two files were produced here from those photographs: `public/brand/og-default.jpg` (a 1200x630 crop of the Fairhope FORTIFIED roof photo) and the favicon PNGs (crops of the logo raster).

## Priority 1: the hero photograph

The homepage opens on one full-bleed aerial photograph under a flat navy dim, with the headline and both buttons over its left half. The Fairhope FORTIFIED aerial (1600x900) stands in until the company supplies the frame it wants.

| Deliver | Specification | What is there today |
|---|---|---|
| `src/media/brand/hero-still.jpg` | The camera original, 16:9 or 3:2, at least 2880x1620 (4000 px wide preferred). An oblique drone shot at low sun, the finished roof right of center and the left third of the frame quieter and darker (trees, shade, open ground), because the headline and buttons sit there. No faces, house numbers or license plates. | `proj-fairhope-fortified-tamko-desert-sand.jpg`, 1600x900 |

Register it in `src/media/index.ts`, point `still` in `src/data/hero.ts` at it, fill the slate with the roof's published facts, and check the white text still reads at 4.5:1 over the brightest part of the frame behind it (the dim is one class in `hero-cinematic.tsx`).

## Priority 2: the hero film

The film layer is built and switched off (`film: false` in `src/data/hero.ts`). The only clip the company has published is **temporary**: the only aerial film the company has published, 6 seconds at 1280x720, re-encoded for the web. It is flagged `temporary: true` in `src/data/hero.ts` and the slate under the film says only what the company has published about it ("A finished architectural shingle roof, Alabama").

### Deliverables

| File | Spec | Replaces |
|---|---|---|
| `public/video/hero-desktop.mp4` | 16:9, 1920x1080 minimum (deliver the 4K master too), H.264 High profile, 8 to 15 seconds, muted with the audio track removed, target 4 to 6 MB at 1080p, `faststart` flag set | `hero-temp-720.mp4` |
| `public/video/hero-desktop.webm` (optional) | Same cut, VP9 or AV1, usually 30 to 40 percent smaller | nothing yet; `hero-video.tsx` lists MP4 only, add a second `<source>` when supplied |
| `public/video/hero-mobile.mp4` | 9:16 portrait crop of the same shot, 1080x1920, same length, target 2 to 3 MB | `hero-temp-mobile.mp4` (today a 640x360 downscale, not a real portrait crop) |
| `src/media/brand/hero-poster.jpg` | First frame of the desktop cut, 1920x1080 JPG, quality 85 | `roof-animation-poster.jpg` (1280x720, upscaled on large displays) |
| `src/media/brand/hero-poster-mobile.jpg` | First frame of the portrait cut, 1080x1920 | nothing yet; the desktop poster is reused |

### Framing notes for the drone operator

- The headline panel sits in the lower left on desktop and across the full width on phones. Keep the roof and the most interesting detail right of center and in the upper two thirds of the frame so the panel never covers it.
- Slow, steady moves only: a slow push in, a gentle orbit, or a top-down rise. No whip pans, no speed ramps, no fast descents. The film loops, so start and end on similar framing and light.
- Golden-hour or overcast light reads best under the navy panel. Avoid blown-out white skies.
- Film completed Alabama roofs the company can name: town, shingle manufacturer, product line, and color. Each film becomes a slate caption ("FORTIFIED roof replacement in Fairhope. TAMKO Titan XT, Desert Sand."), and a slate with no facts is not used.
- Do not include street numbers, mailbox names, visible license plates, or neighbors' yards in tight framing. Crop or blur before delivery.

### Where it is wired

`src/data/hero.ts`: change `video.desktop`, `video.mobile`, `poster`, `mobilePoster`, set `film: true` and `temporary: false`, and fill the `slate` with the real roof's facts. Register the new posters in `src/media/index.ts` under `brand`. Nothing else changes.

## Priority 2: project films and galleries

Each documented project page (`/projects/<slug>`) can carry its own film and gallery. Three projects are documented today with the facts the company published; the other 25 finished roofs appear in the gallery with a caption only, because no specification was published for them.

Per project, deliver:

| Item | Spec |
|---|---|
| Hero aerial | 16:9, 2400x1350 minimum, JPG quality 85 or the camera original |
| Gallery | 4 to 8 photographs: aerial, front elevation, a ridge or valley detail, the finished edge or drip edge, the crew at work if available |
| Before photograph | Any size; it will be cropped to 4:3 |
| Film (optional) | 10 to 20 seconds, same specs as the hero film, 16:9 only |
| Facts | City and county, property type (home, church, commercial), work type, roof type, manufacturer, product line, color, completion month, certification earned (for example FORTIFIED), and whether the insurance carrier may be named |

Privacy rules apply to every image: no customer names, no house numbers, no license plates, no faces of customers. The company's own crew and owners may appear.

## Priority 3: brand files

| File | Today | Needed |
|---|---|---|
| Logo, primary | `src/media/brand/logo.png`, 1024x1024 raster | Vector (SVG or PDF) of the house-and-roof mark with the wordmark, navy on transparent |
| Logo, reversed | `src/media/brand/logo-white.png`, 1024x1024 raster | Vector of the white version |
| Horizontal lockup | none | Mark beside the wordmark for the header, which today scales the square lockup down to 56 px tall |
| Favicons | `src/app/favicon.ico` (16, 32 and 48 px), `public/brand/favicon-32.png`, `favicon-192.png`, `favicon-512.png` and `apple-touch-icon.png` (180 px): the navy roof mark on the logo's own cream background, cut from `src/media/brand/logo-opaque.jpg` (the owner's opaque logo file, supplied 7 December 2026) with the image library (`sharp`); the Create Next App placeholder `.ico` is gone | Regenerate from the vector when the company supplies one |
| Social share image | `public/brand/og-default.jpg`, 1200x630 crop of the Fairhope roof | Fine as is; optionally a composed card with the logo on the navy field |
| CertainTeed badge | `src/media/brand/certainteed-logo.png`, 1062x190 | The official credential artwork from CertainTeed's contractor portal, and confirmation of the exact credential level (the site says "CertainTeed certified contractor", nothing more specific) |

## Priority 4: people and crew

| File | Today | Needed |
|---|---|---|
| `src/media/owners/owner-cary.jpg` | 880x1100 | 2000 px on the long edge, 4:5 crop, on site |
| `src/media/owners/owner-will.jpg` | 880x1100 | Same |
| `src/media/owners/owners-team.jpg` | 1600x1067 | 2400 px wide or better |
| Crew at work | `proj-big-hiproof-crew.jpg`, `proj-crew-tearoff-aerial.jpg` | Three to five more: tear-off, decking, shingle installation, clean-up with the trailer |
| Trucks and yard signs | none | Two or three for the about page and area pages |

## Priority 5: one aerial per metro

The five area pages (`/montgomery`, `/birmingham`, `/huntsville`, `/auburn-opelika`, `/baldwin-county`) reuse finished-roof photographs and their captions say so. One named, finished roof filmed or photographed in each metro lets every area page show local work. Same specs as a project hero aerial.

## Inventory of every file on the site

Dimensions are pixels. "Keep" means production quality; "Replace" means it works but a better original is wanted; "Temporary" means it must be replaced before launch.

| File | Size | Status |
|---|---|---|
| `public/video/hero-temp-720.mp4` | 1280x720, 6 s, 2.1 MB | Temporary |
| `public/video/hero-temp-mobile.mp4` | 640x360, 6 s, 1.8 MB | Temporary |
| `src/media/brand/roof-animation-poster.jpg` | 1280x720 | Temporary (poster for the clip above) |
| `src/media/brand/hero.jpg` | 2048x1152 | Keep (alternate hero still) |
| `src/media/brand/logo.png` | 1024x1024 | Replace with vector |
| `src/media/brand/logo-white.png` | 1024x1024 | Replace with vector |
| `src/media/brand/certainteed-logo.png` | 1062x190 | Replace with official artwork |
| `public/brand/og-default.jpg` | 1200x630 | Keep |
| `public/brand/favicon-32.png`, `favicon-192.png`, `favicon-512.png`, `apple-touch-icon.png`, `src/app/favicon.ico` | 32, 192, 512, 180, 16/32/48 | Regenerate from vector |
| `src/media/owners/owner-cary.jpg` | 880x1100 | Replace |
| `src/media/owners/owner-will.jpg` | 880x1100 | Replace |
| `src/media/owners/owners-team.jpg` | 1600x1067 | Keep |
| `src/media/photos/city-birmingham.jpg` | 4000x2250, 3.3 MB | Keep (Next.js resizes it; the original is large but only served resized) |
| `src/media/photos/city-montgomery.jpg` | 1600x900 | Keep |
| `src/media/photos/gal7.jpg`, `gal8.jpg` | 1600x900 | Keep |
| `src/media/photos/proj-*.jpg` (26 files) | 1600x900, except `proj-brick-ranch-tan-aerial` 1440x810, `proj-white-cottage-gray-aerial` 1500x844, `proj-shingle-closeup` 1600x1200 | Keep; originals above 2400 px wide would sharpen the full-width project heroes |
| `src/media/photos/svc-insurance-photo2.jpg` | 1600x900 | Keep |

## Delivery format

- Photographs: the camera's original JPG or HEIC export, sRGB, no watermark, no filters. Minimum 2400 px on the long edge for anything that will run full width.
- Film: the edited master as ProRes or a high-bitrate H.264 MP4 at the source resolution. Web encodes can be made here from the master; delivering only a compressed phone export limits what can be done with it.
- Name files by what they show, lowercase with hyphens (`fairhope-fortified-aerial-01.jpg`). The site's media index uses those names as keys.
- With every roof, send the facts listed under Priority 2. Facts that are not supplied are left blank on the site; nothing is guessed.

## Adding a delivered asset

1. Copy the file into `src/media/photos/` (photographs), `src/media/brand/` (brand and posters), or `public/video/` (film).
2. Register photographs and posters in `src/media/index.ts` with an `alt` that describes the picture. Static imports give Next.js the dimensions and the blur placeholder.
3. Reference the key from `src/data/projects.ts`, `src/data/hero.ts`, `src/data/service-areas.ts`, or `src/data/services.ts`.
4. Run `npm run lint` and `npx tsc --noEmit`; an unknown key is a type error, so a typo cannot reach production.

See README-CONTENT.md for the full editing workflow.
