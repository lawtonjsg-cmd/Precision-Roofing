import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Faq } from "@/data/faqs";
import { longPages } from "@/data/pages";
import { topicPages } from "@/data/topic-pages";
import { guides, services } from "@/data/services";
import { photo } from "@/media";
import { faqJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs } from "@/components/site/page/breadcrumbs";
import { Reveal } from "@/components/site/reveal";
import { ContactPanel } from "@/components/site/sections/contact-panel";
import { FaqSection } from "@/components/site/sections/faq-section";
import { ProcessStepper } from "@/components/site/sections/process-stepper";
import { ServicesStepper } from "@/components/site/sections/services-stepper";

// Social share image only; the page itself opens on text.
const img = photo("proj-big-gray-topdown");

export const metadata: Metadata = pageMetadata({
  title: "Roofing Services in Alabama | Precision Roofing",
  description: "Roof replacement, repair, storm and hail damage with claim documentation, and metal roofing for Alabama homes. Licensed, insured, CertainTeed certified.",
  path: "/services",
  image: img.src,
  imageAlt: img.alt,
});

const label = "font-sans text-small font-medium tracking-[0.04em] text-khaki";

const before = [
  { ...guides.repairOrReplace, text: "Not every roof problem needs a new roof. How we decide, and our promise that the cheaper fix wins when it will do the job." },
  { ...guides.financing, text: "Payment plans for a range of credit situations, explained in plain terms during the free estimate. An option, not a requirement." },
  { ...guides.freeInspection, text: "A full roof inspection with photos of every finding and a written estimate. No charge, no obligation, no six follow-up calls." },
];

/**
 * One or two questions from each service page, verbatim, so the index answers
 * the first thing people ask about each service. The copy stays in
 * `src/data/pages.ts`; a question that is renamed there simply drops off here.
 */
/** The pages added 9 December 2026 that are services or decisions in their own right. One line each, from the page itself. */
const more = [
  { ...topicPages["commercial-roofing"], text: "Shingle and metal roofs on churches, small businesses and community buildings, with the Opelika church on record." },
  { ...topicPages["emergency-roof-repair"], text: "Active leak? Leaks go to the front of the line, with honest timing and a written repair quote." },
  { ...topicPages["fortified-roof-alabama"], text: "What the IBHS standard requires, the Strengthen Alabama Homes grant, the insurance discount, and our Fairhope FORTIFIED roofs." },
  { ...topicPages["insurance-claims"], text: "How a roof claim runs in Alabama, what the law lets a roofer do, and how we document damage for your adjuster." },
  { ...topicPages["roof-cost-alabama"], text: "What actually moves the price of a new roof here, and how a free itemized estimate replaces guesswork." },
];

const picked: [keyof typeof longPages, string][] = [
  ["roof-replacements", "How long does a roof replacement take?"],
  ["roof-repairs", "Will you try to sell me a whole new roof?"],
  ["roof-repairs", "Is storm or hail damage a repair or an insurance claim?"],
  ["storm-damage", "How soon after a storm should I get an inspection?"],
  ["metal-roofing", "What is the difference between standing seam and exposed fastener metal?"],
  ["roof-replacements", "Do you offer financing for a new roof?"],
];
const faqs: Faq[] = picked.flatMap(([slug, q]) => longPages[slug].faqs.filter((f) => f.q === q));

export default function ServicesPage() {
  return (
    <>
      <section className="theme-navy bg-navy">
        <div className="container-site pt-8 pb-12 sm:pt-12 lg:pt-20 lg:pb-20">
          <Breadcrumbs items={[{ name: "Roofing services", path: "/services" }]} tone="navy" className="animate-slate font-medium tracking-[0.04em] [&_[aria-current]]:text-khaki" />
          <h1 className="animate-slate mt-6 max-w-5xl font-display text-display text-on-navy lg:mt-8">Roofing services for Alabama homes.</h1>
          <p className="animate-slate measure mt-6 text-body text-on-navy-muted lg:text-lead">
            Replacement, repair, storm and hail work, insurance claim documentation and metal roofing, for homes, churches and small commercial buildings across
            the state. If a repair will do, that is what we quote.
          </p>
        </div>
      </section>

      <ServicesStepper />

      <section aria-labelledby="more-title" className="theme-navy bg-navy">
        <div className="container-site section-y rule-top grid gap-y-10 lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
          <Reveal className="lg:col-span-4">
            <p className={label}>Also</p>
            <h2 id="more-title" className="mt-3 max-w-md font-display text-h2 text-on-navy">
              Churches, emergencies, FORTIFIED, claims and cost.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={120}>
            <ul className="rule-top">
              {more.map((g) => (
                <li key={g.path} className="rule-bottom">
                  <Link
                    href={g.path}
                    className="group/row grid gap-1.5 py-5 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-khaki sm:grid-cols-[minmax(10rem,1fr)_2fr_auto] sm:gap-x-8"
                  >
                    <h3 className="font-display text-h4 text-on-navy group-hover/row:underline">{g.name}</h3>
                    <p className="measure text-small text-on-navy-muted">{g.text}</p>
                    <ArrowUpRight className="hidden size-5 self-start text-khaki sm:block" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="guides-title" className="theme-navy bg-navy">
        <div className="container-site section-y rule-top grid gap-y-10 lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
          <Reveal className="lg:col-span-4">
            <p className={label}>Before you decide</p>
            <h2 id="guides-title" className="mt-3 max-w-md font-display text-h2 text-on-navy">
              Three things worth reading first.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={120}>
            <ul className="rule-top">
              {before.map((g) => (
                <li key={g.href} className="rule-bottom">
                  <Link
                    href={g.href}
                    className="group/row grid gap-1.5 py-5 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-khaki sm:grid-cols-[minmax(10rem,1fr)_2fr_auto] sm:gap-x-8"
                  >
                    <h3 className="font-display text-h4 text-on-navy group-hover/row:underline">{g.name}</h3>
                    <p className="measure text-small text-on-navy-muted">{g.text}</p>
                    <ArrowUpRight className="hidden size-5 self-start text-khaki sm:block" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <div className="theme-navy rule-top bg-navy" />
      <ProcessStepper />

      <div className="theme-navy rule-top bg-navy" />
      <FaqSection items={faqs} tone="navy" eyebrow="FAQ" title="Questions homeowners ask about our services." />

      <ContactPanel />

      <JsonLd data={itemListJsonLd([...services.map((s) => ({ name: s.name, path: s.href })), ...more.slice(0, 2).map((m) => ({ name: m.name, path: m.path }))])} />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
