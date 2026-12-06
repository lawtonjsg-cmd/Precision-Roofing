import Image from "next/image";
import Link from "next/link";
import { projectBySlug, type Project } from "@/data/projects";
import { workSlots } from "@/data/work";
import { photo } from "@/media";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";

const metaLine = (p: Project) => [p.service, p.completed?.slice(0, 4)].filter(Boolean).join(", ");
const label = "font-sans text-small font-medium tracking-[0.04em] text-khaki";

/** The same rows the homepage's featured project shows over its photograph. */
const specsOf = (p: Project) =>
  [
    { label: "Location", value: `${p.city}, Alabama` },
    p.manufacturer ? { label: "Shingle", value: [p.manufacturer, p.shingleLine].filter(Boolean).join(" ") } : null,
    p.color ? { label: "Color", value: p.color } : null,
    { label: "Work", value: p.work ?? (p.certifications?.length ? `${p.service}, ${p.certifications.join(", ")}` : p.service) },
    p.insurance?.published ? { label: "Insurance", value: p.insurance.carrier } : null,
  ].filter((s): s is { label: string; value: string } => s !== null);

/**
 * The Work page list: six slots, one project per row, photograph on one side
 * and the words on the other, sides alternating down the page. A filled slot
 * is one link (the title carries it, stretched over the row). On a device
 * with a pointer the photograph pushes in 2 percent on hover while its
 * details (location, shingle, color, work) fade in over it under a flat navy
 * dim, as on the homepage's featured project, and "View project" appears; on
 * a touch screen the details sit under the words and "View project" is
 * always there. The row carries no summary: that stays on the project page. An empty slot keeps the row's shape and names the fields it
 * will take. Each row rises in the first time it scrolls into view.
 */
export function WorkList({ slots = workSlots }: { slots?: (string | null)[] }) {
  return (
    <section aria-label="Selected projects" className="theme-navy bg-navy">
      <div className="container-site pb-28 lg:pb-40">
        <ol className="grid gap-y-16 md:gap-y-32">
          {slots.map((slug, i) => {
            const p = slug ? projectBySlug(slug) : undefined;
            const flip = i % 2 === 1;
            const frame = cn("relative aspect-[4/3] overflow-hidden rounded-xs bg-navy-700 md:aspect-[5/4]", flip && "md:order-2");
            const words = cn("flex flex-col justify-center", flip ? "md:pr-6" : "md:pl-6");
            return (
              <li key={slug ?? `slot-${i + 1}`}>
                <Reveal>
                  <article className={cn("group/work relative grid gap-6 md:gap-10", flip ? "md:grid-cols-[1fr_1.3fr]" : "md:grid-cols-[1.3fr_1fr]")}>
                    {p ? (
                      <>
                        <div className={frame}>
                          <Image
                            src={photo(p.heroImage).src}
                            alt={photo(p.heroImage).alt}
                            fill
                            sizes="(min-width: 90rem) 760px, (min-width: 768px) 56vw, 100vw"
                            placeholder="blur"
                            quality={75}
                            preload={i === 0 || undefined}
                            className="object-cover transition-transform duration-700 ease-(--ease-standard) motion-reduce:transition-none hoverable:group-hover/work:scale-[1.02]"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 hidden flex-col justify-end rounded-xs bg-navy/65 p-6 opacity-0 transition-opacity duration-(--duration-panel) ease-(--ease-standard) motion-reduce:transition-none hoverable:flex hoverable:group-hover/work:opacity-100 hoverable:group-focus-within/work:opacity-100 lg:p-8"
                          >
                            <div className="flex flex-wrap gap-x-8 gap-y-3">
                              {specsOf(p).map((s) => (
                                <div key={s.label}>
                                  <p className="text-caption text-khaki">{s.label}</p>
                                  <p className="mt-0.5 text-small text-on-navy">{s.value}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className={words}>
                          <p className={label}>{metaLine(p)}</p>
                          <h2 className="font-display mt-2 text-h3 text-on-navy">
                            <Link
                              href={`/projects/${p.slug}`}
                              className="no-underline after:absolute after:inset-0 after:rounded-xs after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-khaki"
                            >
                              {p.name ?? p.shortTitle}
                            </Link>
                          </h2>
                          <p className="mt-1 text-small text-on-navy-muted">
                            {p.city}, Alabama
                          </p>
                          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 hoverable:sr-only">
                            {specsOf(p).map((s) => (
                              <div key={s.label}>
                                <dt className="text-caption text-khaki">{s.label}</dt>
                                <dd className="mt-0.5 text-small text-on-navy">{s.value}</dd>
                              </div>
                            ))}
                          </dl>
                          <span
                            aria-hidden="true"
                            className="mt-5 inline-block self-start border-b border-on-navy/30 pb-0.5 text-caption text-on-navy transition-opacity duration-(--duration-panel) ease-(--ease-standard) motion-reduce:transition-none hoverable:opacity-0 hoverable:group-hover/work:opacity-100 hoverable:group-focus-within/work:opacity-100"
                          >
                            View project
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className={cn(frame, "flex items-center justify-center")} aria-hidden="true">
                          <span className="text-caption text-on-navy-muted/70">Photo {i + 1}</span>
                        </div>
                        <div className={words}>
                          <p className={label}>Project {i + 1}</p>
                          <h2 className="font-display mt-2 text-h3 text-on-navy/60">Project name</h2>
                          <p className="mt-1 text-small text-on-navy-muted/70">Town, Alabama</p>
                        </div>
                      </>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
