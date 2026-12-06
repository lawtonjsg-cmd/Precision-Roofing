"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AlabamaMap } from "@/components/site/alabama-map";
import { useScrollSteps } from "@/components/site/use-scroll-steps";
import { serviceAreas, type ServiceArea } from "@/data/service-areas";
import { cn } from "@/lib/utils";

/** "Lee, Russell, Chambers and Macon counties", or "Baldwin County". */
function countiesLine(counties: string[]) {
  if (counties.length === 1) return `${counties[0]} County`;
  return `${counties.slice(0, -1).join(", ")} and ${counties[counties.length - 1]} counties`;
}

/** Region and counties, leaving out whichever repeats the heading. */
function caption(a: ServiceArea) {
  const heading = a.mapName ?? a.name;
  const parts = [a.region, countiesLine(a.counties)].filter((part) => part !== heading);
  return parts.join(". ") + ".";
}

/**
 * The homepage service-area section, read one area at a time.
 *
 * Same pinned track as the process section: the label, heading and a 1 to 5
 * index hold still on the left while the areas rise through the middle, and
 * the map on the right tints the counties of whichever area is up. Every area
 * stays in the document; only the one on screen is in the tab order. The
 * Service Area page reuses it with its own label and heading and no index link.
 */
export function AreasStepper({
  id = "areas-title",
  eyebrow = "Service area",
  title = "Working across Alabama",
  indexLink = { label: "Every town we list, by region", href: "/service-area" },
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  /** The quiet link under the index. Pass null for none (on the area index itself). */
  indexLink?: { label: string; href: string } | null;
}) {
  const count = serviceAreas.length;
  const { trackRef, active, jump } = useScrollSteps(count);

  return (
    <section aria-labelledby={id} className="theme-navy bg-navy">
      <div ref={trackRef} className="relative" style={{ height: `${count * 100}svh` }}>
        <div className="sticky top-0 flex h-svh items-center-safe pt-16 pb-16 lg:pt-20 lg:pb-0">
          <div className="container-site grid w-full grid-cols-[3fr_2fr] gap-x-4 gap-y-6 sm:gap-y-10 lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
            <div className="col-span-2 lg:col-span-3">
              <p className="text-small font-medium tracking-[0.04em] text-khaki">{eyebrow}</p>
              <h2 id={id} className="font-display mt-3 text-h2 text-on-navy">
                {title}
              </h2>
              <ol className="mt-5 flex gap-3 sm:mt-8" aria-label="Areas">
                {serviceAreas.map((a, i) => (
                  <li key={a.slug}>
                    <button
                      type="button"
                      onClick={() => jump(i)}
                      aria-current={i === active ? "location" : undefined}
                      className={cn(
                        "font-display tabular flex min-h-11 min-w-11 items-center justify-center text-h4 transition-colors duration-(--duration-micro) ease-(--ease-standard) motion-reduce:transition-none",
                        i === active ? "text-khaki" : "text-on-navy/45 hover:text-on-navy",
                      )}
                    >
                      <span className="sr-only">Go to area </span>
                      {i + 1}
                      <span className="sr-only">, {a.mapName ?? a.name}</span>
                    </button>
                  </li>
                ))}
              </ol>
              {indexLink ? (
                <Link href={indexLink.href} className="mt-6 inline-flex min-h-11 items-center gap-1 text-small font-medium text-khaki max-lg:hidden">
                  {indexLink.label}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
            <ol className="grid self-center lg:col-span-4 lg:col-start-5">
              {serviceAreas.map((a, i) => {
                const state = i === active ? "active" : i < active ? "before" : "after";
                return (
                  <li
                    key={a.slug}
                    data-state={state}
                    className={cn(
                      "col-start-1 row-start-1 transition-[opacity,transform] duration-(--duration-entrance) ease-(--ease-out-expo) motion-reduce:translate-y-0 motion-reduce:transition-opacity",
                      state === "active" ? "opacity-100" : "pointer-events-none opacity-0",
                      state === "before" && "-translate-y-8",
                      state === "after" && "translate-y-8",
                    )}
                  >
                    <h3 className="font-display text-[clamp(2rem,4.5vw,4rem)] leading-none text-on-navy">{a.mapName ?? a.name}</h3>
                    <p className="mt-3 text-caption text-on-navy-muted sm:text-small">{caption(a)}</p>
                    <p className="measure-narrow mt-4 text-small text-on-navy-muted sm:mt-5 sm:text-body lg:text-lead">{a.note}</p>
                    <Link
                      href={a.href}
                      tabIndex={state === "active" ? undefined : -1}
                      className="mt-4 inline-block py-2.5 text-small font-medium text-khaki sm:mt-6"
                    >
                      Roofing in {a.name}
                      <ArrowUpRight className="ml-1 inline size-4 align-[-0.125em]" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ol>
            <div className="self-center lg:col-span-4 lg:col-start-9">
              <AlabamaMap tone="navy" compact active={serviceAreas[active].slug} className="mx-auto max-h-[calc(100svh-10rem)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
