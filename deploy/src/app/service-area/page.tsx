import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/data/business";
import type { Faq } from "@/data/faqs";
import { serviceAreas } from "@/data/service-areas";
import { photo } from "@/media";
import { faqJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs } from "@/components/site/page/breadcrumbs";
import { Reveal } from "@/components/site/reveal";
import { AreasStepper } from "@/components/site/sections/areas-stepper";
import { ClosingInvite } from "@/components/site/sections/closing-invite";
import { FaqSection } from "@/components/site/sections/faq-section";

// Social share image only; the page itself opens on text and the map.
const img = photo("proj-big-topdown-truck");

export const metadata: Metadata = pageMetadata({
  title: "Service Area | Roofing Across Alabama | Precision Roofing",
  description: "Precision Roofing Alabama serves the whole state, with crews working regularly in Montgomery, Birmingham, Huntsville, Auburn and Opelika, and Baldwin County.",
  path: "/service-area",
  image: img.src,
  imageAlt: img.alt,
});

const label = "font-sans text-small font-medium tracking-[0.04em] text-khaki";

const faqs: Faq[] = [
  {
    q: "What areas of Alabama does Precision Roofing Alabama serve?",
    a: "We serve homeowners across the State of Alabama, with crews working regularly in five areas: the Montgomery region, the Birmingham metro, Huntsville and North Alabama, Auburn, Opelika and Lee County, and Baldwin County on the Gulf Coast. That covers the roughly 60 towns and communities listed on this page.",
  },
  {
    q: "Do you charge a travel fee for outlying areas?",
    a: "No. The roof inspection and the written estimate are free anywhere we serve, and we do not add a trip charge for driving out to you. If you are far enough outside our normal range that we cannot get to you properly, we will say so on the phone rather than waste your time.",
  },
  {
    q: "My town is not on the list. Can you still help?",
    a: `Most likely, yes. The communities on this page are the ones we work in most often, not a hard boundary. Call ${business.phone.display} and we will tell you straight away whether we cover your address.`,
  },
  {
    q: "How quickly can you get to my area after a storm?",
    a: "Storm damage and active leaks go to the front of the line everywhere we work. After a major hail or wind event we prioritize the hardest-hit areas first and tell you honestly when we can be there, so you are never left guessing.",
  },
  {
    q: "Are you licensed to work throughout Alabama?",
    a: `Yes. ${business.legalName} holds Alabama Home Builder license ${business.license.number}, carries liability and workers' compensation coverage, and is a CertainTeed certified contractor. The license is statewide, so the same credentials apply whether we are working in Huntsville or Gulf Shores.`,
  },
  {
    q: "Do you document insurance claims in every area you serve?",
    a: "We do. Wherever we work, we photograph the damage and meet your adjuster on site, and you keep control of the claim. Alabama sees hail inland and wind and water on the coast, so claim work is a large part of what we do in every one of these regions.",
  },
];

export default function ServiceAreaPage() {
  return (
    <>
      <section className="theme-navy bg-navy">
        <div className="container-site pt-8 pb-12 sm:pt-12 lg:pt-20 lg:pb-20">
          <Breadcrumbs items={[{ name: "Service areas", path: "/service-area" }]} tone="navy" className="animate-slate font-medium tracking-[0.04em] [&_[aria-current]]:text-khaki" />
          <h1 className="animate-slate mt-6 max-w-5xl font-display text-display text-on-navy lg:mt-8">Roofing contractor serving all of Alabama.</h1>
          <p className="animate-slate measure mt-6 text-body text-on-navy-muted lg:text-lead">
            We serve homeowners across the entire State of Alabama, with crews working regularly in five metros: Montgomery, Birmingham, Huntsville, Auburn and
            Opelika, and Baldwin County. The inspection and the written estimate are free anywhere we serve, with no trip charge.
          </p>
        </div>
      </section>

      <AreasStepper id="metros-title" eyebrow="Where we work" title="Five metros, one standard." indexLink={null} />

      <section aria-labelledby="towns-title" className="theme-navy bg-navy">
        <div className="container-site section-y rule-top grid gap-y-10 lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
          <Reveal className="lg:col-span-4">
            <p className={label}>Communities</p>
            <h2 id="towns-title" className="mt-3 max-w-md font-display text-h2 text-on-navy">
              Communities we serve.
            </h2>
            <p className="measure-narrow mt-4 text-body text-on-navy-muted">
              Do not see your town? Call{" "}
              <a href={business.phone.href} className="tabular text-on-navy no-underline hover:underline hover:decoration-khaki/60 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki">
                {business.phone.display}
              </a>
              . We serve the entire State of Alabama.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={120}>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {serviceAreas.map((a) => (
                <div key={a.slug}>
                  <h3 className="rule-bottom pb-3 font-display text-h4 text-on-navy">
                    <Link href={a.href} className="no-underline hover:underline hover:decoration-khaki/60 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki">
                      {a.name}
                    </Link>
                    <span className="mt-1 block font-sans text-caption font-normal text-on-navy-muted">
                      {a.region}
                      {a.home ? ", our home base" : ""}
                    </span>
                  </h3>
                  <ul className="mt-3 grid gap-1.5 text-small text-on-navy-muted">
                    {a.towns.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <div className="theme-navy rule-top bg-navy" />
      <FaqSection items={faqs} tone="navy" eyebrow="FAQ" title="Service area questions." />
      <ClosingInvite heading="Not sure we cover your address?" line="Call and we will tell you straight away. We work across the whole state, and the inspection is free anywhere we go." />

      <JsonLd data={itemListJsonLd(serviceAreas.map((a) => ({ name: `${a.name}, AL`, path: a.href })))} />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
