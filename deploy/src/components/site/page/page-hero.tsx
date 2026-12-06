import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo } from "@/media";
import { business } from "@/data/business";
import { ButtonLink, CallLink } from "@/components/site/cta";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";

/**
 * Opener for every page but the homepage: the editorial frame. Title and lead
 * in the left five columns, the photo inset on the right with its slate
 * caption. The homepage keeps the film; interior pages get the still.
 */
export function PageHero({
  crumbs,
  title,
  lead,
  image,
  caption,
  actions,
  children,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  lead?: ReactNode;
  image?: Photo;
  /** Slate caption under the photo. Only published facts. */
  caption?: string;
  /** Replace the default pair of actions. Pass null for none. */
  actions?: ReactNode | null;
  children?: ReactNode;
}) {
  const defaultActions = (
    <>
      <ButtonLink href="/free-inspection" variant="navy">
        Request a free inspection
      </ButtonLink>
      <CallLink href={business.phone.href} display={business.phone.display} variant="outline-dark" />
    </>
  );
  return (
    <section className="bg-warm">
      <div className="container-site pt-6 pb-12 lg:pt-8 lg:pb-16">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6 grid gap-10 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-x-(--spacing-col-gap)">
          <div className={image ? "lg:col-span-5" : "lg:col-span-8"}>
            <h1 className="font-display text-h1 text-navy">{title}</h1>
            {lead ? <p className="measure mt-5 text-lead text-ink-muted">{lead}</p> : null}
            {actions === null ? null : <div className="mt-8 flex flex-wrap gap-3">{actions ?? defaultActions}</div>}
            {children}
          </div>
          {image ? (
            <figure className="lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xs bg-paper">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" placeholder="blur" quality={75} preload className="object-cover" />
              </div>
              {caption ? <figcaption className="mt-2 border-l-2 border-khaki pl-3 text-caption text-ink-muted">{caption}</figcaption> : null}
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}
