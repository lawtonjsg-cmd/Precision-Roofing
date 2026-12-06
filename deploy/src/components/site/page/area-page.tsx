import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { areaBySlug, serviceAreas, type AreaSlug } from "@/data/service-areas";
import { business } from "@/data/business";
import { projectsInRegion } from "@/data/projects";
import type { Faq } from "@/data/faqs";
import { photo } from "@/media";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { AlabamaMap } from "@/components/site/alabama-map";
import { ClosingInvite } from "@/components/site/sections/closing-invite";
import { FaqSection } from "@/components/site/sections/faq-section";
import { Block, Opener, Rule } from "./navy-blocks";
import { Paragraphs } from "./split";
import { ServiceLinks } from "./service-links";

function area(slug: AreaSlug) {
  const a = areaBySlug(slug);
  if (!a) throw new Error("Unknown service area: " + slug);
  return a;
}

export function areaPageMetadata(slug: AreaSlug): Metadata {
  const a = area(slug);
  const img = photo(a.image);
  return pageMetadata({ title: a.metaTitle, description: a.metaDescription, path: a.href, image: img.src, imageAlt: img.alt });
}

function areaFaqs(name: string): Faq[] {
  return [
    {
      q: `Do you charge a travel fee in ${name}?`,
      a: "No. The roof inspection and the written estimate are free anywhere we serve, and we do not add a trip charge for driving out to you. If you are far enough outside our normal range that we cannot get to you properly, we will say so on the phone rather than waste your time.",
    },
    {
      q: "My town is not on the list. Can you still help?",
      a: `Most likely, yes. The communities listed here are the ones we work in most often around ${name}, not a hard boundary. Call ${business.phone.display} and we will tell you straight away whether we cover your address. We work across most of Alabama.`,
    },
    {
      q: "How quickly can you get here after a storm?",
      a: "Storm damage and active leaks go to the front of the line everywhere we work. After a major hail or wind event we prioritize the hardest-hit areas first and tell you honestly when we can be there, so you are never left guessing.",
    },
  ];
}

/**
 * A metro page on navy end to end, in the pattern of the service pages:
 * breadcrumb, H1, lead and the lead photograph; what roofs here are up
 * against; the four services as hairline rows; the documented roofs in this
 * metro, when there are any; the towns; the map with the other four metros
 * beside it; the FAQ; and the closing invitation.
 */
export function AreaPageView({ slug }: { slug: AreaSlug }) {
  const a = area(slug);
  const img = photo(a.image);
  const faqs = areaFaqs(a.name);
  const others = serviceAreas.filter((o) => o.slug !== slug);
  const finished = projectsInRegion(slug);
  const counties = `${a.counties.length > 1 ? "Counties" : "County"}: ${a.counties.join(", ")}.`;

  return (
    <>
      <Opener
        crumbs={[
          { name: "Service areas", path: "/service-area" },
          { name: `${a.name}, AL`, path: a.href },
        ]}
        title={a.h1}
        lead={a.intro[0]}
        image={img}
        caption={a.caption}
      />

      <Block id="roofs-title" eyebrow="Local conditions" title={`What roofs in ${a.region} are up against`}>
        <Paragraphs
          tone="navy"
          items={[
            a.intro[1],
            `The free inspection and written estimate work the same way here as everywhere else we serve: ${business.owners[0].name} or ${business.owners[1].name} comes out, photographs every finding, and tells you plainly whether you have a repair, a replacement or a claim worth filing. No trip charge, no obligation.`,
          ]}
        />
      </Block>

      <Block id="services-title" eyebrow="Services" title={`What we do in ${a.name}`}>
        <ServiceLinks tone="navy" />
      </Block>

      {finished.length ? (
        <Block
          id="finished-title"
          eyebrow="Finished roofs"
          title={`Roofs we have finished around ${a.name}`}
          lead="Each one photographed from the air when the job was done, with the manufacturer, the shingle and the town on record."
        >
          <ul className="rule-top">
            {finished.map((p) => {
              const img = photo(p.heroImage);
              const shingle = [p.manufacturer, p.shingleLine].filter(Boolean).join(" ");
              return (
                <li key={p.slug} className="rule-bottom">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group/row grid grid-cols-[5.5rem_1fr] items-center gap-x-5 py-4 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-khaki sm:grid-cols-[8rem_1fr_auto]"
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-xs bg-navy-700">
                      <Image src={img.src} alt="" fill sizes="8rem" placeholder="blur" quality={60} className="object-cover" />
                    </span>
                    <span>
                      <span className="block font-display text-h4 text-on-navy group-hover/row:underline">{p.name ?? p.shortTitle}</span>
                      <span className="mt-1 block text-small text-on-navy-muted">
                        {p.city}, AL.{shingle ? ` ${shingle}` : ""}
                        {p.color ? ` in ${p.color}` : ""}
                        {shingle || p.color ? "." : ""}
                      </span>
                    </span>
                    <ArrowUpRight className="hidden size-5 text-khaki sm:block" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Block>
      ) : null}

      <Block
        id="towns-title"
        eyebrow="Communities"
        title={`Towns we work in around ${a.name}`}
        lead={`${counties} If your town is not listed, call ${business.phone.display}; the list is where we work most, not a boundary.`}
      >
        <ul className="columns-2 gap-x-8 text-body text-on-navy sm:columns-3">
          {a.towns.map((t) => (
            <li key={t} className="rule-bottom break-inside-avoid py-2">
              {t}
            </li>
          ))}
        </ul>
      </Block>

      <Block
        id="map-title"
        eyebrow="Coverage"
        title="Where this sits in our coverage"
        lead="Crews work regularly in five metros and the inspection is free anywhere we serve."
        aside={
          <ul className="rule-top mt-8" aria-label="The other metros">
            {others.map((o) => (
              <li key={o.slug} className="rule-bottom">
                <Link
                  href={o.href}
                  className="inline-flex min-h-11 w-full items-center justify-between gap-3 text-small font-medium text-on-navy no-underline hover:underline hover:decoration-khaki/60 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki"
                >
                  {o.name}, AL
                  <ArrowUpRight className="size-4 text-khaki" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        }
      >
        <AlabamaMap tone="navy" active={slug} className="mx-auto max-w-md lg:max-w-lg" />
      </Block>

      <Rule />
      <FaqSection items={faqs} tone="navy" eyebrow="FAQ" title={`Questions from ${a.name} homeowners`} />
      <ClosingInvite heading={`Free roof inspections in ${a.name}`} line="A real person answers the phone, the inspection is free, and the estimate is written with photos." />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Roofing services in ${a.name}, Alabama`,
          serviceType: "Roofing",
          url: absoluteUrl(a.href),
          provider: { "@id": `${siteUrl}/#organization` },
          areaServed: a.towns.map((t) => ({ "@type": "City", name: `${t}, AL` })),
        }}
      />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
