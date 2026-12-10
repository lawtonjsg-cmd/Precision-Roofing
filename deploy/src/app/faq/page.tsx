import type { Metadata } from "next";
import Link from "next/link";
import { faqHub, faqHubAll } from "@/data/topic-pages";
import { photo } from "@/media";
import { faqJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs } from "@/components/site/page/breadcrumbs";
import { Rule } from "@/components/site/page/navy-blocks";
import { ClosingInvite } from "@/components/site/sections/closing-invite";
import { FaqSection } from "@/components/site/sections/faq-section";

// Social share image only; the page opens on text.
const img = photo("proj-fairhope-fortified-tamko-desert-sand");

export const metadata: Metadata = pageMetadata({
  title: faqHub.metaTitle,
  description: faqHub.metaDescription,
  path: "/faq",
  image: img.src,
  imageAlt: img.alt,
});

const deeper = [
  { href: "/roof-cost-alabama", label: "What a new roof costs in Alabama" },
  { href: "/insurance-claims", label: "How roof insurance claims work" },
  { href: "/fortified-roof-alabama", label: "FORTIFIED roofs, grants and discounts" },
  { href: "/repair-or-replace", label: "Repair or replace? How we decide" },
  { href: "/emergency-roof-repair", label: "What to do about a leak right now" },
  { href: "/metal-roofing", label: "Metal vs. shingles, explained straight" },
];

/**
 * The FAQ hub: every group as its own heading-beside-accordion section on
 * navy, the answers in the HTML (native details/summary) so search and answer
 * engines read them, one FAQPage node for the whole page, and the pages that
 * go deeper listed under the opener.
 */
export default function FaqPage() {
  return (
    <>
      <section className="theme-navy bg-navy">
        <div className="container-site pt-8 pb-12 sm:pt-12 lg:pt-20 lg:pb-16">
          <Breadcrumbs items={[{ name: "FAQ", path: "/faq" }]} tone="navy" className="animate-slate font-medium tracking-[0.04em] [&_[aria-current]]:text-khaki" />
          <h1 className="animate-slate mt-6 max-w-5xl font-display text-display text-on-navy lg:mt-8">{faqHub.title}</h1>
          <p className="animate-slate measure mt-6 text-body text-on-navy-muted lg:text-lead">{faqHub.lead}</p>
          <nav aria-label="Pages that go deeper" className="animate-slate mt-8">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-small">
              {deeper.map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className="inline-flex min-h-11 items-center text-on-navy underline decoration-khaki/60 underline-offset-4 hover:decoration-khaki focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki">
                    {d.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {faqHub.groups.map((g) => (
        <div key={g.id}>
          <Rule />
          <FaqSection id={`faq-${g.id}`} items={g.items} tone="navy" title={g.title} lead={g.lead} />
        </div>
      ))}

      <ClosingInvite heading="Still have a question?" line="Call (334) 318-7255 and a real person answers. The inspection is free, and so is the straight answer." />

      <JsonLd data={webPageJsonLd({ path: "/faq", name: faqHub.metaTitle, description: faqHub.metaDescription })} />
      <JsonLd data={faqJsonLd(faqHubAll)} />
    </>
  );
}
