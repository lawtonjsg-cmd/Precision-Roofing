import Link from "next/link";
import type { Metadata } from "next";
import { cityPagesForService } from "@/data/city-pages";
import { longPage } from "@/data/pages";
import { serviceBySlug } from "@/data/services";
import { photo } from "@/media";
import { absoluteUrl } from "@/lib/site";
import { faqJsonLd, pageMetadata, serviceJsonLd, serviceNodeJsonLd, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { ClosingInvite } from "@/components/site/sections/closing-invite";
import { FaqSection } from "@/components/site/sections/faq-section";
import { ProcessStepper } from "@/components/site/sections/process-stepper";
import { LinkRows } from "./link-rows";
import { Block, Figure, Opener, Rule } from "./navy-blocks";
import { Points } from "./points";
import { Paragraphs } from "./split";

/** Metadata for a long-form page, from its data entry. */
export function longPageMetadata(slug: string): Metadata {
  const page = longPage(slug);
  const img = photo(page.image);
  return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: page.path, image: img.src, imageAlt: img.alt });
}

/**
 * Renders a service page or guide from src/data/pages.ts on navy end to end
 * with the shared blocks in navy-blocks.tsx, in the pattern of the rest of the site: breadcrumb, H1, lead and the lead
 * photograph; the intro and each prose block as a heading beside its
 * paragraphs; the points as hairline rows; the steps as the pinned
 * one-at-a-time stepper; the FAQ; and the homepage's closing invitation with
 * the page's own question and line, linking to the contact page.
 */
export function LongPageView({ slug }: { slug: string }) {
  const page = longPage(slug);
  const img = photo(page.image);
  const service = page.serviceSlug ? serviceBySlug(page.serviceSlug) : undefined;
  const cities = service ? cityPagesForService(service.slug) : [];
  const crumbs =
    service || page.section === "services"
    ? [
        { name: "Roofing services", path: "/services" },
        { name: page.name, path: page.path },
      ]
    : [{ name: page.name, path: page.path }];

  return (
    <>
      <Opener crumbs={crumbs} title={page.h1} lead={page.lead} image={img} caption={page.caption} />

      <Block id="intro-title" eyebrow={page.name} title={page.intro.title}>
        <Paragraphs items={page.intro.paragraphs} tone="navy" />
        {page.guide ? (
          <p className="measure mt-6 text-body text-on-navy-muted">
            {page.guide.lead}{" "}
            <Link href={page.guide.href} className="text-on-navy underline decoration-khaki/60 underline-offset-4 hover:decoration-khaki focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki">
              {page.guide.label}
            </Link>
            .
          </p>
        ) : null}
      </Block>

      {page.points?.map((group, i) => (
        <Block key={group.title} id={`points-${i}-title`} eyebrow="In detail" title={group.title} lead={group.lead}>
          <Points items={group.items} tone="navy" />
        </Block>
      ))}

      {page.steps ? (
        <>
          <Rule />
          <ProcessStepper id="steps-title" eyebrow="How it works" title={page.steps.title} steps={page.steps.items} listLabel="Steps" />
        </>
      ) : null}

      {page.prose?.map((block, i) => (
        <Block key={block.title} id={`prose-${i}-title`} title={block.title}>
          {block.image ? (
            <div className="mb-8">
              <Figure image={photo(block.image)} caption={block.caption} sizes="(min-width: 1024px) 58vw, 100vw" />
            </div>
          ) : null}
          <Paragraphs items={block.paragraphs} tone="navy" />
        </Block>
      ))}

      {cities.length ? (
        <Block
          id="cities-title"
          eyebrow="By city"
          title={`${service?.name} by city`}
          lead="What we see on roofs in each metro, and the roofs we have finished nearby."
        >
          <LinkRows items={cities.map((c) => ({ href: `/${c.slug}`, label: c.place, text: c.lead.split(". ")[0] + "." }))} ariaLabel={`${service?.name} by city`} />
        </Block>
      ) : null}

      <Rule />
      <FaqSection items={page.faqs} tone="navy" eyebrow="FAQ" title={page.faqTitle ?? "Questions homeowners ask"} />

      <ClosingInvite heading={page.cta.title} line={page.cta.lead} />

      {service ? <JsonLd data={serviceJsonLd(service, page.path)} /> : null}
      {!service && page.serviceType ? <JsonLd data={serviceNodeJsonLd({ path: page.path, name: page.name, serviceType: page.serviceType, description: page.lead })} /> : null}
      <JsonLd data={webPageJsonLd({ path: page.path, name: page.metaTitle, description: page.metaDescription, image: absoluteUrl(img.src.src) })} />
      <JsonLd data={faqJsonLd(page.faqs)} />
    </>
  );
}
