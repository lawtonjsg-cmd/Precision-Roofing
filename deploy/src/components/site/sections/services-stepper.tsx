"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/site/cta";
import { useScrollSteps } from "@/components/site/use-scroll-steps";
import { services } from "@/data/services";
import { photo } from "@/media";
import { cn } from "@/lib/utils";

/**
 * The services index's centerpiece: the four services read one at a time,
 * each over its own full-bleed photograph under the hero's flat navy dim.
 *
 * Same mechanics as the process stepper. The section is a navy track one
 * viewport tall per service with a viewport-height panel stuck inside it.
 * The label, heading and 1 to 4 index hold still at the top of the panel,
 * clear of the sticky site header;
 * the service whose share of the track the scroll has reached stands mid-left
 * over its photograph with a link to its page. Scrolling on rises the next
 * one in as the previous lifts away; under reduced motion they crossfade
 * without moving. Every service, photograph included, stays in the document,
 * so screen readers read the whole list in order.
 */
export function ServicesStepper({
  id = "services-title",
  eyebrow = "What we do",
  title = "Four services, done to spec.",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
}) {
  const count = services.length;
  const { trackRef, active, jump } = useScrollSteps(count);

  return (
    <section aria-labelledby={id} className="theme-navy bg-navy">
      <div ref={trackRef} className="relative" style={{ height: `${count * 100}svh` }}>
        <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
          <div className="container-site relative z-10 pt-24 lg:pt-28">
            <p className="text-small font-medium tracking-[0.04em] text-khaki">{eyebrow}</p>
            <h2 id={id} className="font-display mt-3 max-w-2xl text-h2 text-on-navy">
              {title}
            </h2>
            <ol className="mt-5 flex gap-3 sm:mt-8" aria-label="Services index">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    aria-current={i === active ? "step" : undefined}
                    className={cn(
                      "font-display tabular flex min-h-11 min-w-11 items-center justify-center text-h4 transition-colors duration-(--duration-micro) ease-(--ease-standard) motion-reduce:transition-none",
                      i === active ? "text-khaki" : "text-on-navy/45 hover:text-on-navy",
                    )}
                  >
                    <span className="sr-only">Go to service </span>
                    {i + 1}
                    <span className="sr-only">, {s.name}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <ol className="container-site grid flex-1 items-center pt-6 pb-16 lg:pb-20" aria-label="Services">
            {services.map((s, i) => {
              const img = photo(s.image);
              const state = i === active ? "active" : i < active ? "before" : "after";
              return (
                <li
                  key={s.slug}
                  data-state={state}
                  className={cn(
                    "col-start-1 row-start-1 transition-opacity duration-(--duration-entrance) ease-(--ease-out-expo) motion-reduce:transition-none",
                    state === "active" ? "opacity-100" : "pointer-events-none opacity-0",
                  )}
                >
                  {/* The photograph fills the pinned panel behind everything, under the same flat dim as the hero. */}
                  <Image src={img.src} alt={img.alt} fill sizes="100vw" quality={75} placeholder="blur" className="object-cover" />
                  <span aria-hidden="true" className="absolute inset-0 bg-navy/60" />
                  <div
                    className={cn(
                      "relative z-10 max-w-2xl transition-transform duration-(--duration-entrance) ease-(--ease-out-expo) motion-reduce:translate-y-0 motion-reduce:transition-none",
                      state === "before" && "-translate-y-8",
                      state === "after" && "translate-y-8",
                    )}
                  >
                    <span className="font-display tabular block text-[clamp(2.5rem,6vw,5.5rem)] leading-none text-khaki" aria-hidden="true">
                      {i + 1}
                    </span>
                    <h3 className="font-display mt-3 text-h2 text-on-navy sm:mt-5 lg:text-h1">
                      <span className="sr-only">Service {i + 1}: </span>
                      {s.name}
                    </h3>
                    <p className="measure-narrow mt-2 text-small text-on-navy sm:mt-4 sm:text-body lg:text-lead">{s.summary}</p>
                    <div className="mt-6 sm:mt-8">
                      <ButtonLink href={s.href} variant="translucent" className="rounded-full px-8">
                        {s.cta}
                      </ButtonLink>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
