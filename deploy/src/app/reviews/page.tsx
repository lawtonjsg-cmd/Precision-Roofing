import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { business } from "@/data/business";
import { reviews } from "@/data/reviews";
import { brand } from "@/media";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/page/breadcrumbs";
import { ClosingInvite } from "@/components/site/sections/closing-invite";
import { ReviewsSection } from "@/components/site/sections/reviews-section";

const { value, count, asOf, url } = business.rating;
const title = `${business.name} Reviews | ${value.toFixed(1)} on Google`;
const description = `Every Google review of ${business.name}, word for word: rated ${value.toFixed(1)} across ${count} reviews as of ${asOf}. Read them here or leave your own on Google.`;

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/reviews",
  image: brand.heroPoster.src,
  imageAlt: brand.heroPoster.alt,
});

const link =
  "inline-flex min-h-11 items-center gap-1 text-small font-medium text-khaki no-underline hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki";

/**
 * Every Google review the owner copied off the profile, quoted word for word
 * (`src/data/reviews.ts`), on navy: the rating and count with the date, the
 * links to Google and the BBB, the full list through ReviewsSection, and the
 * closing invitation. Added 6 December 2026 for the branded searches
 * ("precision roofing alabama reviews") Google shows under the listing. No
 * review structured data on purpose: Google treats a business's own review
 * markup as self-serving.
 */
export default function ReviewsPage() {
  return (
    <>
      <section className="theme-navy bg-navy">
        <div className="container-site pt-8 pb-12 sm:pt-12 lg:pt-20 lg:pb-16">
          <Breadcrumbs items={[{ name: "Reviews", path: "/reviews" }]} tone="navy" className="animate-slate font-medium tracking-[0.04em] [&_[aria-current]]:text-khaki" />
          <h1 className="animate-slate mt-6 max-w-5xl font-display text-display text-on-navy lg:mt-8">Precision Roofing Alabama reviews, in homeowners&rsquo; own words.</h1>
          <p className="animate-slate measure mt-6 text-body text-on-navy-muted lg:text-lead">
            Rated {value.toFixed(1)} on Google across {count} reviews as of {asOf}. The ones on file are quoted below exactly as written, newest first. Nothing here is edited.
          </p>
          <p className="animate-slate mt-6 flex flex-wrap gap-x-8 gap-y-2">
            <a href={url} target="_blank" rel="noopener noreferrer" className={link}>
              Leave a review on Google
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a href={business.social.bbb} target="_blank" rel="noopener noreferrer" className={link}>
              Our Better Business Bureau profile
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>

      <ReviewsSection ground="navy" limit={reviews.length} eyebrow="Every review" title="Word for word, newest first." allHref={null} />
      <ClosingInvite />
    </>
  );
}
