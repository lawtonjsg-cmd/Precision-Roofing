import Link from "next/link";
import { business } from "@/data/business";
import { heroMedia } from "@/data/hero";
import { ButtonLink, CallLink } from "@/components/site/cta";
import { HeroVideo } from "./hero-video";
import { Slate } from "./slate";

/**
 * Composition A, "lower third": the footage fills the viewport under the
 * header; a solid navy slate panel rises from the bottom-left carrying the
 * title and both actions. The panel never covers more than half the width on
 * desktop so the film keeps the frame.
 *
 * Heights subtract the sticky header (4rem, 5rem at lg) and, on phones, the
 * fixed call bar (3.5rem), so the whole slate sits in the first viewport on
 * a 375x812 phone; on a 360x640 phone the call button meets the fold and the
 * call bar carries that action.
 */
export function HeroA() {
  return (
    <section
      aria-labelledby="hero-title"
      className="theme-navy relative flex min-h-[min(calc(100svh-7.5rem),900px)] flex-col justify-end md:min-h-[min(calc(100svh-4rem),1000px)] lg:min-h-[min(calc(100svh-5rem),1000px)]"
    >
      <HeroVideo
        desktopSrc={heroMedia.video.desktop}
        mobileSrc={heroMedia.video.mobile}
        poster={heroMedia.poster.src}
        mobilePoster={heroMedia.mobilePoster.src}
        posterAlt={heroMedia.poster.alt}
        controlClassName="right-(--spacing-gutter) top-4 lg:top-auto lg:bottom-6"
      >
        <div className="absolute inset-x-0 bottom-0 hidden lg:block">
          <div className="container-site flex justify-end pb-6">
            <Slate {...heroMedia.slate} className="mr-16" />
          </div>
        </div>
      </HeroVideo>

      <div className="container-site relative z-10 grid grid-cols-12 gap-x-(--spacing-col-gap) pt-16 md:pt-24 lg:pt-20 xl:pt-28">
        <div className="animate-slate col-span-12 bg-navy px-6 pt-6 pb-6 sm:px-8 sm:pt-8 sm:pb-8 lg:col-span-6 lg:px-8 xl:px-10 xl:pt-10 xl:pb-10 min-[1400px]:col-span-5">
          <h1 id="hero-title" className="font-display text-display text-on-navy">
            {heroMedia.headline}
          </h1>
          <p className="measure-narrow mt-4 text-small text-on-navy-muted sm:mt-5 sm:text-body lg:text-lead">{heroMedia.copy}</p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <ButtonLink href="/free-inspection" variant="khaki">
              Request a free inspection
            </ButtonLink>
            <CallLink href={business.phone.href} display={business.phone.display} variant="outline-light" />
          </div>
        </div>
        <div className="col-span-12 bg-navy px-6 pb-4 sm:px-8 lg:hidden">
          <Link
            href={heroMedia.slate.href}
            className="block border-l-2 border-khaki pl-3 text-caption text-on-navy-muted no-underline hover:text-on-navy focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-khaki"
          >
            On screen: {heroMedia.slate.title}, {heroMedia.slate.place}
          </Link>
        </div>
      </div>
    </section>
  );
}
