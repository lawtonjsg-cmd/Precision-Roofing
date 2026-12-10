import { brand, photo } from "@/media";

/**
 * Homepage hero media.
 *
 * The homepage opens on one full-bleed aerial photograph with a flat navy dim
 * over it, the headline and both actions set over the left half, and the
 * header floating translucent on top. `still` is the photograph; replace it
 * with the final cinematic drone frame when the company supplies one (see
 * ASSET-REQUIREMENTS.md for the crop). The dim strength lives in
 * `src/components/site/hero/hero-cinematic.tsx` (one class, `bg-navy/65`).
 *
 * The drone film is optional. Set `film: true` once the final 16:9 and 9:16
 * clips are in `public/video/`; it then plays silently behind the same dim,
 * with `still` as its poster. The clip here today is TEMPORARY (6 seconds,
 * 1280x720), so the film stays off and the photograph carries the hero.
 */
export const heroMedia = {
  /** The hero photograph: a finished roof the company has published. */
  still: photo("proj-fairhope-fortified-tamko-desert-sand"),
  /** Play the drone film behind the dim. Off until the final footage arrives. */
  film: false,
  video: {
    /** 16:9, served at 768px and up. */
    desktop: "/video/hero-temp-720.mp4",
    /** Portrait crop for phones. Today this is a 640x360 downscale, not a true portrait crop. */
    mobile: "/video/hero-temp-mobile.mp4",
  },
  /** Poster for the film and the Open Graph image. */
  poster: brand.heroPoster,
  /** Separate portrait poster when the company supplies one; falls back to `poster`. */
  mobilePoster: brand.heroPoster,
  temporary: true,
  /** The roof on screen, for the record and the comparison heroes; the live hero shows no caption. */
  slate: {
    place: "Fairhope, Alabama",
    title: "FORTIFIED roof replacement",
    spec: "TAMKO Titan XT shingles in Desert Sand, photographed from the air by Precision Roofing Alabama",
    href: "/projects/fairhope-fortified-roof-replacement",
    linkLabel: "See this roof",
  },
  /** Small label above the headline. */
  eyebrow: "Roofers in Opelika, AL, serving all of Alabama",
  headline: "Built with Precision. Protected for Years.",
  copy: "A roofing contractor locally owned in the River Region. We treat every project like it is our own home. Licensed & insured.",
} as const;
