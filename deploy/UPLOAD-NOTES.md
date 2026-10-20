# Upload notes - Oct 20, 2026 (round 3: new project photos + Project Spotlight page)

34 files. Copy into the repo root, keeping the assets/photos/ subfolder.
Nothing to delete. No CSS/JS change (the new page carries its own styles
inline), so no version bump needed.

## New page
- project-spotlight.html  -> live at /project-spotlight
  Three featured projects: Fairhope (FORTIFIED, TAMKO Titan XT Desert Sand,
  Alfa Insurance), Pike Road (CertainTeed Weathered Wood, five-dormer home),
  and Fresh Oil Full Gospel Church in Opelika (CertainTeed Landmark Burnt Sienna).

## Home page (index.html)
- Recent Projects grid: 12 new photos added. The four small 516px images
  (gal2-gal5) were swapped for new full-resolution photos; everything else
  stayed. Grid is now 22 photos / 8 rows.
- "See the Project Spotlight" button under the grid, and the section now has
  id="gallery" so /#gallery links land on it.

## Every other page (nav + footer only)
- "Projects" link added to the top nav (desktop + mobile menu) after About.
- "Project Spotlight" added to the footer Quick Links.
  Files: about, auburn-opelika, baldwin-county, birmingham, contact, financing,
  huntsville, insurance-claims, metal-roofing, montgomery, repair-or-replace,
  roof-repairs, roof-replacements, service-area, storm-damage.

## SEO files
- sitemap.xml   -> /project-spotlight added, home lastmod bumped to 2026-10-20
- llms.txt      -> Project Spotlight entry under Company
- llms-full.txt -> full Project Spotlight page content added

## New photos (assets/photos/, 14 files, all new filenames because assets are
## cached for a year)
- proj-fairhope-fortified-tamko-desert-sand.jpg   (spotlight: Fairhope)
- proj-pike-road-certainteed-weathered-wood.jpg   (spotlight: Pike Road)
- proj-church-brown-topdown.jpg                   (spotlight: Opelika + gallery)
- proj-church-front.jpg                           (gallery)
- proj-brick-gable-gray-aerial.jpg                (gallery, replaced gal2)
- proj-brick-ranch-tan-aerial.jpg                 (gallery, replaced gal3)
- proj-twostory-brick-driftwood-aerial.jpg        (gallery, replaced gal4)
- proj-brick-ranch-charcoal-aerial.jpg            (gallery, replaced gal5)
- proj-dormer-ranch-aerial.jpg                    (gallery)
- proj-white-cottage-gray-aerial.jpg              (gallery)
- proj-gray-topdown-boat.jpg                      (gallery)
- proj-charcoal-newbuild-aerial.jpg               (gallery)
- proj-hip-metal-porch-topdown.jpg                (gallery)
- proj-weathered-wood-topdown-deck.jpg            (gallery)

After it deploys: open /project-spotlight on the live site, then resubmit the
sitemap in Search Console so the new page gets picked up.
