import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo } from "@/media";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";

const label = "font-sans text-small font-medium tracking-[0.04em] text-khaki";

/**
 * The building blocks the interior pages share on navy (the service pages and
 * guides in long-page.tsx, the five metro pages in area-page.tsx): the opener,
 * the heading-beside-content block, a figure and a bare hairline.
 */

/** A khaki hairline between two navy sections that carry none of their own. */
export function Rule() {
  return <div className="theme-navy rule-top bg-navy" />;
}

/**
 * The opener: breadcrumbs in the label style, the H1, the lead and the lead
 * photograph with its slate caption, each sliding in once on load. Only
 * published facts in the caption.
 */
export function Opener({ crumbs, title, lead, image, caption }: { crumbs: Crumb[]; title: string; lead: string; image: Photo; caption: string }) {
  return (
    <section className="theme-navy bg-navy">
      <div className="container-site pt-8 pb-10 sm:pt-12 lg:pt-20 lg:pb-14">
        <Breadcrumbs items={crumbs} tone="navy" className="animate-slate font-medium tracking-[0.04em] [&_[aria-current]]:text-khaki" />
        <h1 className="animate-slate mt-6 max-w-5xl font-display text-h1 text-on-navy lg:mt-8">{title}</h1>
        <p className="animate-slate measure mt-6 text-body text-on-navy-muted lg:text-lead">{lead}</p>
      </div>
      <figure className="container-site pb-10 lg:pb-16">
        <div className="relative h-[50svh] overflow-hidden rounded-xs bg-navy-700 md:h-[70svh]">
          <Image src={image.src} alt={image.alt} fill sizes="100vw" quality={75} placeholder="blur" preload className="object-cover" />
        </div>
        <figcaption className="mt-3 border-l-2 border-khaki pl-3 text-caption text-on-navy-muted">{caption}</figcaption>
      </figure>
    </section>
  );
}

/**
 * The working rhythm on navy: an optional khaki label, the heading, an
 * optional lead and anything passed as `aside` in the left four columns, the
 * content in the right seven, a hairline above, both columns revealed on
 * scroll.
 */
export function Block({ id, eyebrow, title, lead, aside, children }: { id: string; eyebrow?: string; title: string; lead?: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="theme-navy bg-navy">
      <div className="container-site section-y rule-top grid gap-y-10 lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
        <Reveal className="lg:col-span-4">
          {eyebrow ? <p className={label}>{eyebrow}</p> : null}
          <h2 id={id} className={cn("max-w-md font-display text-h2 text-on-navy", eyebrow && "mt-3")}>
            {title}
          </h2>
          {lead ? <p className="measure-narrow mt-4 text-body text-on-navy-muted">{lead}</p> : null}
          {aside}
        </Reveal>
        <Reveal className="lg:col-span-7 lg:col-start-6" delay={120}>
          {children}
        </Reveal>
      </div>
    </section>
  );
}

/** A photograph at reading width with its slate caption. Only published facts in the caption. */
export function Figure({ image, caption, sizes }: { image: Photo; caption?: string; sizes: string }) {
  return (
    <figure>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xs bg-navy-700">
        <Image src={image.src} alt={image.alt} fill sizes={sizes} placeholder="blur" quality={75} className="object-cover" />
      </div>
      {caption ? <figcaption className="mt-3 border-l-2 border-khaki pl-3 text-caption text-on-navy-muted">{caption}</figcaption> : null}
    </figure>
  );
}
