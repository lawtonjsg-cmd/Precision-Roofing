import { business } from "@/data/business";
import { heroMedia } from "@/data/hero";
import { ButtonLink, CallLink } from "@/components/site/cta";
import { HeroVideo } from "./hero-video";
import { Slate } from "./slate";

/**
 * Composition B, "editorial frame": warm white page, the title in the left
 * five columns at full scale, the footage inset in a tall frame on the right.
 */
export function HeroB() {
  return (
    <section aria-labelledby="hero-title" className="bg-warm">
      <div className="container-site grid grid-cols-12 gap-x-(--spacing-col-gap) gap-y-8 pt-10 pb-12 lg:min-h-[calc(100svh-5rem)] lg:items-end lg:pt-16 lg:pb-16">
        <div className="order-2 col-span-12 lg:order-1 lg:col-span-5 lg:pb-6">
          <h1 id="hero-title" className="font-display text-display text-navy">
            {heroMedia.headline}
          </h1>
          <p className="measure-narrow mt-5 text-lead text-ink-muted">{heroMedia.copy}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/free-inspection" variant="navy">
              Request a free inspection
            </ButtonLink>
            <CallLink href={business.phone.href} display={business.phone.display} variant="outline-dark" />
          </div>
          <Slate {...heroMedia.slate} tone="paper" className="mt-10 -ml-4" />
        </div>
        <div className="order-1 col-span-12 lg:order-2 lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xs sm:aspect-[4/3] lg:aspect-[5/6] xl:aspect-[4/3]">
            <HeroVideo
              desktopSrc={heroMedia.video.desktop}
              mobileSrc={heroMedia.video.mobile}
              poster={heroMedia.poster.src}
              mobilePoster={heroMedia.mobilePoster.src}
              posterAlt={heroMedia.poster.alt}
              controlClassName="right-4 bottom-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
