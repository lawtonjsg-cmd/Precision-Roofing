import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { cityPageFor } from "@/data/city-pages";
import { projectBySlug, projects, projectsInRegion, type Project } from "@/data/projects";
import { processSteps } from "@/data/process";
import { serviceAreas } from "@/data/service-areas";
import { services } from "@/data/services";
import { photo } from "@/media";
import { absoluteUrl } from "@/lib/site";
import { pageMetadata, projectJsonLd, projectMetaTitle } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs } from "@/components/site/page/breadcrumbs";
import { Block } from "@/components/site/page/navy-blocks";
import { Points } from "@/components/site/page/points";
import { Reveal } from "@/components/site/reveal";
import { ClosingInvite } from "@/components/site/sections/closing-invite";

type Params = PageProps<"/projects/[slug]">["params"];

const label = "font-sans text-small font-medium tracking-[0.04em] text-khaki";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  const img = photo(project.heroImage);
  return pageMetadata({
    title: projectMetaTitle(project),
    description: project.metaDescription,
    path: `/projects/${project.slug}`,
    image: img.src,
    imageAlt: img.alt,
    type: "article",
  });
}

/** The specification: every fact the company has published about the roof, nothing inferred. */
const specsOf = (p: Project) =>
  [
    { label: "Location", value: `${p.city}, ${p.county}` },
    { label: "Property", value: p.propertyType },
    { label: "Work", value: p.work ?? p.service },
    p.manufacturer ? { label: "Shingle", value: [p.manufacturer, p.shingleLine].filter(Boolean).join(" ") } : null,
    p.color ? { label: "Color", value: p.color } : null,
    { label: "Roof type", value: p.roofType },
    p.certifications?.length ? { label: "Certification", value: p.certifications.join(", ") } : null,
    p.insurance?.published ? { label: "Insurance", value: p.insurance.carrier } : null,
    p.completed ? { label: "Completed", value: p.completed } : null,
  ].filter((s): s is { label: string; value: string } => s !== null);

/**
 * One project, on navy end to end like the Work page: the breadcrumb and the
 * service in the khaki label style, the full title, the town, and the lead
 * photograph; the one-line summary set large in serif; the job's paragraphs
 * beside the specification, with the other documented roofs in the same
 * metro named under it; the company's four steps beside the service this
 * roof belongs to (so every project page carries the process and links its
 * service page, added 6 December 2026); the rest of the photographs; and the
 * same closing invitation as the homepage. The page shell (header,
 * footer, closing invitation) is shared by every project and prefetched once;
 * everything that depends on the slug streams in inside the Suspense boundary,
 * so navigations stay instant.
 */
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <>
      <Suspense fallback={<ProjectFallback />}>
        <ProjectBody params={params} />
      </Suspense>
      <ClosingInvite />
    </>
  );
}

/** Placeholder with the same proportions as the loaded page, so nothing jumps when the project arrives. */
function ProjectFallback() {
  return (
    <div aria-busy="true" aria-label="Loading project" role="status" className="theme-navy bg-navy">
      <div className="container-site pt-8 pb-6 sm:pt-12 lg:pt-20 lg:pb-10">
        <div className="h-5 w-48 rounded-xs bg-navy-700" />
        <div className="mt-8 h-5 w-32 rounded-xs bg-navy-700 lg:mt-10" />
        <div className="mt-4 h-12 w-3/4 max-w-4xl rounded-xs bg-navy-700 lg:h-16" />
        <div className="mt-5 h-5 w-40 rounded-xs bg-navy-700" />
        <div className="mt-8 aspect-[4/3] rounded-xs bg-navy-700 md:aspect-[16/9] lg:mt-10" />
      </div>
      <div className="container-site rule-top py-12 lg:py-20">
        <div className="h-10 w-2/3 max-w-4xl rounded-xs bg-navy-700" />
      </div>
    </div>
  );
}

async function ProjectBody({ params }: { params: Params }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const hero = photo(project.heroImage);
  const service = services.find((s) => s.name === project.service);
  const region = serviceAreas.find((a) => a.slug === project.region);
  const nearby = projectsInRegion(project.region).filter((p) => p.slug !== project.slug);
  const specs = specsOf(project);
  const extra = project.gallery.filter((k) => k !== project.heroImage);
  const year = project.completed?.slice(0, 4);
  const images = [project.heroImage, ...extra].map((k) => ({ url: absoluteUrl(photo(k).src.src), caption: photo(k).alt }));
  const cityPage = service ? cityPageFor(project.region, service.slug) : undefined;

  const cols = extra.length === 1 ? "" : extra.length % 3 === 0 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
  const frame = extra.length === 1 ? "aspect-[16/9]" : "aspect-[4/3]";
  const sizes =
    extra.length === 1
      ? "(min-width: 90rem) 1344px, 100vw"
      : extra.length % 3 === 0
        ? "(min-width: 90rem) 440px, (min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"
        : "(min-width: 90rem) 660px, (min-width: 40rem) 50vw, 100vw";

  return (
    <>
      <article className="theme-navy bg-navy">
        <header>
          <div className="container-site pt-8 pb-8 sm:pt-12 lg:pt-20 lg:pb-10">
            <Breadcrumbs
              items={[
                { name: "Work", path: "/projects" },
                { name: project.shortTitle, path: `/projects/${project.slug}` },
              ]}
              tone="navy"
              className="animate-slate font-medium tracking-[0.04em] [&_[aria-current]]:text-khaki"
            />
            <p className={cn(label, "animate-slate mt-8 lg:mt-10")}>
              {service ? (
                <Link href={service.href} className="inline-flex min-h-11 items-center no-underline hover:underline">
                  {project.service}
                </Link>
              ) : (
                project.service
              )}
              {year ? `, ${year}` : null}
            </p>
            <h1 className="animate-slate mt-3 max-w-4xl font-display text-h1 text-on-navy">{project.title}</h1>
            <p className="animate-slate mt-4 text-body text-on-navy-muted">{project.city}, Alabama</p>
          </div>
          <figure className="container-site pb-6 lg:pb-10">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xs bg-navy-700 md:aspect-[16/9]">
              <Image src={hero.src} alt={hero.alt} fill sizes="(min-width: 90rem) 1344px, 100vw" placeholder="blur" quality={85} preload className="object-cover" />
            </div>
          </figure>
        </header>

        <div className="container-site rule-top py-12 lg:py-20">
          <Reveal>
            <p className="max-w-4xl font-display text-h3 text-on-navy lg:text-h2">{project.summary}</p>
          </Reveal>
        </div>

        <section aria-labelledby="job-title">
          <div className="container-site section-y rule-top grid gap-y-12 lg:grid-cols-12 lg:gap-x-12 xl:gap-x-24">
            <div className="lg:col-span-7">
              <Reveal>
                <h2 id="job-title" className={label}>
                  The job
                </h2>
                <div className="measure mt-5 grid gap-5 text-body text-on-navy-muted">
                  {project.description.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={120}>
                <h2 id="spec-title" className={label}>
                  The specification
                </h2>
                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-6">
                  {specs.map((s) => (
                    <div key={s.label}>
                      <dt className="text-caption text-khaki">{s.label}</dt>
                      <dd className="mt-1 font-display text-h4 text-on-navy">{s.value}</dd>
                    </div>
                  ))}
                </dl>
                {region ? (
                  <p className="mt-8 text-small text-on-navy-muted">
                    Part of our work in{" "}
                    <Link href={region.href} className="inline-flex min-h-11 items-center text-on-navy">
                      {region.name}, AL
                    </Link>
                    .
                    {nearby.length ? (
                      <>
                        {" "}
                        More roofs there:{" "}
                        {nearby.map((p, i) => (
                          <span key={p.slug}>
                            {i > 0 ? ", " : ""}
                            <Link href={`/projects/${p.slug}`} className="text-on-navy underline decoration-khaki/60 underline-offset-4 hover:decoration-khaki">
                              {p.name ?? p.shortTitle} in {p.city}
                            </Link>
                          </span>
                        ))}
                        .
                      </>
                    ) : null}
                    {cityPage ? (
                      <>
                        {" "}
                        <Link href={`/${cityPage.slug}`} className="text-on-navy underline decoration-khaki/60 underline-offset-4 hover:decoration-khaki">
                          {cityPage.h1}
                        </Link>
                        .
                      </>
                    ) : null}
                  </p>
                ) : null}
              </Reveal>
            </div>
          </div>
        </section>

        <Block
          id="process-title"
          eyebrow="How we work"
          title="The same four steps on every roof."
          lead={service?.summary}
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
          <Points items={processSteps.map((s) => ({ lead: s.title, text: s.text }))} tone="navy" />
        </Block>

        {extra.length ? (
          <section aria-labelledby="photos-title">
            <div className="container-site section-y rule-top">
              <h2 id="photos-title" className={label}>
                More photographs
              </h2>
              <ul className={cn("mt-6 grid gap-4 lg:gap-6", cols)}>
                {extra.map((k, i) => {
                  const img = photo(k);
                  return (
                    <li key={k}>
                      <Reveal delay={(i % 3) * 100}>
                        <figure className={cn("relative overflow-hidden rounded-xs bg-navy-700", frame)}>
                          <Image src={img.src} alt={img.alt} fill sizes={sizes} placeholder="blur" quality={75} className="object-cover" />
                        </figure>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        ) : null}
      </article>

      <JsonLd data={projectJsonLd(project, images)} />
    </>
  );
}
