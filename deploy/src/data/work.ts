/**
 * The Work page: the headline, the line under it, and the slots in the
 * list (the owner's six, then the two roofs the company had documented
 * before, added 6 December 2026 so every project page is reachable from here). A slot holds the slug of a project from projects.ts, or null while it
 * waits for content; an empty slot renders as a blank frame with the fields it
 * will take (photo, work and year, name, town).
 */
export const workHero = {
  title: "Finished roofs across Alabama.",
  lead: "Replacements, metal roofs and storm work from around the state, each photographed from the air when the job was done and documented down to the shingle and the town.",
};

/** The slots, top to bottom. Put a project's slug in a slot to fill it, or add one. */
export const workSlots: (string | null)[] = [
  "prattville-certainteed-weathered-wood",
  "opelika-church-certainteed-landmark",
  "fairhope-fortified-certainteed-landmark-pewter",
  "montgomery-certainteed-landmark-charcoal-black",
  "chelsea-certainteed-weathered-wood",
  "pinson-certainteed-landmark-weathered-wood",
  "fairhope-fortified-roof-replacement",
  "pike-road-certainteed-weathered-wood",
];
