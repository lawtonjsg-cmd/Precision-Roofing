import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { homepageProject } from "@/data/projects";
import { photo } from "@/media";

/**
 * One featured project on navy: the label at the top, then the project's
 * photograph (the same Fairhope aerial the hero opens on) the full width of
 * the page. On a device with a pointer the details sit hidden over the
 * photograph and fade in with a flat navy dim when the visitor hovers or tabs
 * to it; on a touch screen they sit under the photograph instead. The whole
 * entry is a link to the project page, and the details are always in the
 * document for screen readers.
 */
export function FeaturedProject() {
  const project = homepageProject;
  const img = photo(project.heroImage);
  const specs = [
    { label: "Location", value: `${project.city}, Alabama` },
    project.manufacturer ? { label: "Shingle", value: [project.manufacturer, project.shingleLine].filter(Boolean).join(" ") } : null,
    project.color ? { label: "Color", value: project.color } : null,
    { label: "Work", value: project.work ?? (project.certifications?.length ? `${project.service}, ${project.certifications.join(", ")}` : project.service) },
  ].filter((s): s is { label: string; value: string } => s !== null);

  return (
    <section aria-labelledby="featured-title" className="theme-navy bg-navy">
      <div className="container-site section-y">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 id="featured-title" className="text-small font-medium tracking-[0.04em] text-khaki">
            Featured project
          </h2>
          <Link href="/projects" className="inline-flex min-h-11 items-center gap-1 text-small font-medium text-khaki">
            See all our work
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <article className="group/feature mt-4 sm:mt-6">
          <Link
            href={`/projects/${project.slug}`}
            className="relative block rounded-xs no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-khaki"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xs bg-navy-700 sm:aspect-[16/9]">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 90rem) 82rem, 100vw"
                placeholder="blur"
                quality={75}
                className="object-cover transition-transform duration-700 ease-(--ease-standard) motion-reduce:transition-none hoverable:group-hover/feature:scale-[1.02]"
              />
              <p
                aria-hidden="true"
                className="absolute bottom-0 left-0 bg-navy/85 px-3 py-1.5 text-caption text-on-navy transition-opacity duration-(--duration-panel) ease-(--ease-standard) motion-reduce:transition-none hoverable:group-hover/feature:opacity-0 hoverable:group-focus-visible/feature:opacity-0"
              >
                {project.city}, AL
              </p>
            </div>
            <div className="mt-5 transition-opacity duration-(--duration-panel) ease-(--ease-standard) motion-reduce:transition-none hoverable:absolute hoverable:inset-0 hoverable:mt-0 hoverable:flex hoverable:flex-col hoverable:justify-end hoverable:rounded-xs hoverable:bg-navy/65 hoverable:p-6 hoverable:opacity-0 hoverable:group-hover/feature:opacity-100 hoverable:group-focus-visible/feature:opacity-100 lg:hoverable:p-12">
              <h3 className="font-display max-w-3xl text-h3 text-on-navy sm:text-h2">{project.title}</h3>
              <p className="measure mt-3 text-body text-on-navy-muted">{project.summary}</p>
              <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 sm:mt-6">
                {specs.map((s) => (
                  <div key={s.label}>
                    <dt className="text-caption text-khaki">{s.label}</dt>
                    <dd className="mt-0.5 text-small text-on-navy">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <span className="mt-6 inline-flex items-center gap-1 text-small font-medium text-khaki">
                See the project
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </article>
      </div>
    </section>
  );
}
