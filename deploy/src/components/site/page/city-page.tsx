import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/data/business";
import { cityPageBySlug, cityPagesInArea, type CityPage } from "@/data/city-pages";
import { longPages } from "@/data/pages";
import { processSteps } from "@/data/process";
import { projectsInRegion } from "@/data/projects";
import { areaBySlug } from "@/data/service-areas";
import { serviceBySlug } from "@/data/services";
import { photo } from "@/media";
import { absoluteUrl } from "@/lib/site";
import { faqJsonLd, pageMetadata, serviceId, serviceNodeJsonLd, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { ClosingInvite } from "@/components/site/sections/closing-invite";
import { FaqSection } from "@/components/site/sections/faq-section";
import { FinishedRoofs } from "./finished-roofs";
import { LinkRows } from "./link-rows";
import { Block, Opener, Rule } from "./navy-blocks";
import { Paragraphs } from "./split";
import { Points } from "./points";

function page(slug: string): CityPage {
  const p = cityPageBySlug(slug);
  if (!p) throw new Error("Unknown city page: " + slug);
  return p;
}

export function cityPageMetadata(slug: string): Metadata {
  const p = page(slug);
  const img = photo(p.image);
  return pageMetadata({ title: p.metaTitle, description: p.metaDescription, path: `/${p.slug}`, image: img.src, imageAlt: img.alt });
}

/**
 * A service in one metro, or a town where the company has a documented roof,
 * on navy end to end in the pattern of the metro pages: breadcrumb through the
 * metro, H1, lead and photograph; what the company sees on roofs here; the
 * service's own steps (or, on a town page, the services in the metro); the
 * documented roofs in the metro; where to go next; the local FAQ; and the
 * closing invitation. Every local statement comes from src/data/city-pages.ts.
 */
export function CityPageView({ slug }: { slug: string }) {
  const p = page(slug);
  const area = areaBySlug(p.area);
  if (!area) throw new Error("Unknown area: " + p.area);
  const path = `/${p.slug}`;
  const img = photo(p.image);
  const service = p.service ? serviceBySlug(p.service) : undefined;
  const statewide = p.service ? longPages[p.service] : undefined;
  const finished = projectsInRegion(p.area);
  const siblings = cityPagesInArea(p.area).filter((o) => o.slug !== p.slug);
  const steps = statewide?.steps?.items ?? processSteps.map((s) => ({ title: s.title, text: s.text }));
  const crumbName = p.kind === "town" ? `${p.town}, AL` : `${service?.name ?? ""} in ${area.name}`;

  const next = [
    ...(service ? [{ href: service.href, label: `${service.name} across Alabama`, text: service.summary }] : []),
    { href: area.href, label: `Roofers in ${area.name}, AL`, text: `Every service, the towns we cover and the roofs we have finished around ${area.name}.` },
    ...siblings.map((s) => ({ href: `/${s.slug}`, label: s.h1, text: s.lead.split(". ")[0] + "." })),
    { href: "/free-inspection", label: "Free roof inspection", text: `What the inspection covers, with photos of every finding and a written estimate, and how to book one around ${area.name}.` },
    ...(p.service === "roof-repairs" || p.kind === "town"
      ? [{ href: "/emergency-roof-repair", label: "Emergency roof repair in Alabama", text: "What to do about an active leak or storm damage before we get there, and how fast we can." }]
      : []),
    ...(p.service === "roof-replacements" || p.kind === "town"
      ? [{ href: "/fortified-roof-alabama", label: "FORTIFIED Roof replacement in Alabama", text: "The wind-rated roof standard, the Strengthen Alabama Homes grant and the insurance discount that can follow." }]
      : []),
    { href: "/insurance-claims", label: "Roof insurance claims in Alabama", text: "How a claim runs, what the law lets a roofer do, and how we document damage for your adjuster." },
    { href: "/roof-cost-alabama", label: "What a new roof costs in Alabama", text: "The factors that move the number, and how a free itemized estimate replaces guesswork." },
  ];

  return (
    <>
      <Opener
        crumbs={[
          { name: "Service areas", path: "/service-area" },
          { name: `${area.name}, AL`, path: area.href },
          { name: crumbName, path },
        ]}
        title={p.h1}
        lead={p.lead}
        image={img}
        caption={p.caption}
      />

      <Block
        id="local-title"
        eyebrow="Local conditions"
        title={p.local.title}
        aside={
          <p className="mt-6 text-small text-on-navy-muted">
            {`${business.owners[0].name} or ${business.owners[1].name} comes out, photographs every finding, and tells you plainly whether you have a repair, a replacement or a claim worth filing. No trip charge, no obligation.`}
          </p>
        }
      >
        <Paragraphs tone="navy" items={p.local.paragraphs} />
      </Block>

      {p.kind === "service" ? (
        <Block
          id="steps-title"
          eyebrow="How it works"
          title={statewide?.steps?.title ?? "The same four steps on every roof."}
          aside={
            service ? (
              <p className="mt-4">
                <Link href={service.href} className="inline-flex min-h-11 items-center text-body text-on-navy underline decoration-khaki/60 underline-offset-4 hover:decoration-khaki focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki">
                  {service.cta}
                </Link>
              </p>
            ) : null
          }
        >
          <Points tone="navy" items={steps.map((s) => ({ lead: s.title, text: s.text }))} />
        </Block>
      ) : (
        <Block id="services-title" eyebrow="Services" title={`What we do in ${p.town}`}>
          <LinkRows
            items={cityPagesInArea(p.area)
              .filter((o) => o.kind === "service")
              .map((o) => ({ href: `/${o.slug}`, label: o.h1, text: o.lead.split(". ")[0] + "." }))}
          />
        </Block>
      )}

      {finished.length ? (
        <Block
          id="finished-title"
          eyebrow="Finished roofs"
          title={`Roofs we have finished around ${area.name}`}
          lead="Each one photographed from the air when the job was done, with the manufacturer, the shingle and the town on record."
        >
          <FinishedRoofs projects={finished} />
        </Block>
      ) : null}

      <Block id="next-title" eyebrow="Keep reading" title="Where to go from here">
        <LinkRows items={next} />
      </Block>

      <Rule />
      <FaqSection items={p.faqs} tone="navy" eyebrow="FAQ" title={`Questions from ${p.kind === "town" ? p.town : area.name} homeowners`} />
      <ClosingInvite heading={p.cta.title} line={p.cta.lead} />

      <JsonLd
        data={serviceNodeJsonLd({
          path,
          name: p.kind === "town" ? `Roofing services in ${p.town}, Alabama` : `${service?.name ?? "Roofing"} in ${area.name}, Alabama`,
          serviceType: service?.serviceType ?? "Roofing",
          description: p.lead,
          areaServed: p.kind === "town" ? [{ "@type": "City", name: `${p.town}, AL` }] : area.towns.map((t) => ({ "@type": "City", name: `${t}, AL` })),
          ...(service ? { parent: serviceId(service.href) } : {}),
        })}
      />
      <JsonLd data={webPageJsonLd({ path, name: p.metaTitle, description: p.metaDescription, image: absoluteUrl(img.src.src) })} />
      <JsonLd data={faqJsonLd(p.faqs)} />
    </>
  );
}
