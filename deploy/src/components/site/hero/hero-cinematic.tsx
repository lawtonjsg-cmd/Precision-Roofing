import Image from "next/image";
import { heroMedia } from "@/data/hero";
import { ButtonLink } from "@/components/site/cta";
import { HeroVideo } from "./hero-video";

/**
 * The homepage hero: one full-bleed aerial photograph under a flat navy dim,
 * the headline and both actions over the left half, and the header floating
 * translucent on top (the header handles that itself on "/"). No caption
 * names the roof here; the photograph's alt text and `src/data/hero.ts` do.
 *
 * The dim is a single solid layer, not a gradient scrim: it keeps the
 * photograph cinematic while on-navy text stays readable over the lighter
 * parts of the frame. Tune it in one place: the `bg-navy/65` class below.
 *
 * Heights: the section fills the first viewport (capped at 960px) on every
 * size. On phones the fixed call bar covers the bottom 3.5rem, so the content
 * keeps that much bottom padding and sits in the visible part of the frame.
 */
export function HeroCinematic() {
  const { still, film, video, eyebrow, headline, copy } = heroMedia;

  return (
    <section
      aria-labelledby="hero-title"
      className="theme-navy relative flex min-h-[min(100svh,960px)] flex-col justify-center"
    >
      {film ? (
        <HeroVideo
          desktopSrc={video.desktop}
          mobileSrc={video.mobile}
          poster={still.src}
          posterAlt={still.alt}
          controlClassName="right-(--spacing-gutter) bottom-20 md:bottom-6"
        />
      ) : (
        <div className="absolute inset-0 overflow-hidden bg-navy">
          <Image src={still.src} alt={still.alt} fill sizes="100vw" quality={75} preload className="object-cover" />
        </div>
      )}
      {/* The dim. One flat layer over the photograph or film. */}
      <div aria-hidden="true" className="absolute inset-0 bg-navy/65" />

      <div className="container-site relative z-10 w-full pt-24 pb-24 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24">
        <div className="animate-slate max-w-[46rem]">
          <h1 id="hero-title" className="font-display text-h1 text-on-navy">
            {/* The small label is the heading's first line, so the H1 names the trade and the state as well as the tagline. */}
            <span className="mb-3 block font-sans text-small font-medium tracking-[0.04em] text-khaki sm:mb-4">{eyebrow}</span>{" "}
            {headline}
          </h1>
          <p className="measure-narrow mt-5 text-body text-on-navy sm:mt-6 lg:text-lead">{copy}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-10">
            <ButtonLink href="/projects" variant="text-light">
              View work
            </ButtonLink>
            <ButtonLink href="/contact" variant="white" className="rounded-full px-8">
              Begin a conversation
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
