import type { Metadata } from "next";
import { projectBySlug } from "@/data/projects";
import { workHero, workSlots } from "@/data/work";
import { photo } from "@/media";
import { itemListJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs } from "@/components/site/page/breadcrumbs";
import { WorkList } from "@/components/site/sections/work-list";

const img = photo("proj-fairhope-fortified-tamko-desert-sand");

export const metadata: Metadata = pageMetadata({
  title: "Our Work | Finished Roofs Across Alabama | Precision Roofing",
  description: "Selected roof replacements, metal roofs and storm repairs across Alabama, photographed from the air, with manufacturer, shingle color and town for each.",
  path: "/projects",
  image: img.src,
  imageAlt: img.alt,
});

export default function ProjectsPage() {
  const listed = workSlots.flatMap((slug) => {
    const p = slug ? projectBySlug(slug) : undefined;
    return p ? [{ name: p.title, path: `/projects/${p.slug}` }] : [];
  });
  return (
    <>
      <section className="theme-navy bg-navy">
        <div className="container-site pt-8 pb-12 sm:pt-12 lg:pt-20 lg:pb-20">
          <Breadcrumbs items={[{ name: "Work", path: "/projects" }]} tone="navy" className="animate-slate font-medium tracking-[0.04em] [&_[aria-current]]:text-khaki" />
          <h1 className="animate-slate mt-6 font-display text-display text-on-navy lg:mt-8">{workHero.title}</h1>
          <p className="animate-slate measure mt-6 text-body text-on-navy-muted">{workHero.lead}</p>
        </div>
      </section>
      <WorkList />
      {listed.length ? <JsonLd data={itemListJsonLd(listed)} /> : null}
    </>
  );
}
