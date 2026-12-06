"use client";

import { useScrollSteps } from "@/components/site/use-scroll-steps";
import { processEyebrow, processSteps, processTitle, type Step } from "@/data/process";
import { cn } from "@/lib/utils";

/**
 * The homepage process section, read one step at a time. The About page
 * reuses it for the four values (`noun="value"`), at the owner's request.
 *
 * The section is a navy track one viewport tall per step. A viewport-height
 * panel sticks inside it, so the visitor scrolls through the track while the
 * panel holds still: the label, heading and a 1 to 4 index stay on the left,
 * and the step whose share of the track the scroll has reached stands on the
 * right. Scrolling on rises the next step in as the previous one lifts away;
 * under reduced motion they crossfade without moving. Every step stays in the
 * document, so screen readers read the whole list in order.
 */
export function ProcessStepper({
  eyebrow = processEyebrow,
  title = processTitle,
  steps = processSteps,
  id = "process-title",
  noun = "step",
  listLabel = "Steps",
}: {
  eyebrow?: string;
  title?: string;
  steps?: Step[];
  id?: string;
  /** What one item is called for screen readers ("step", "value"). */
  noun?: string;
  /** Accessible name of the index list. */
  listLabel?: string;
}) {
  const Noun = noun.charAt(0).toUpperCase() + noun.slice(1);
  const count = steps.length;
  const { trackRef, active, jump } = useScrollSteps(count);

  return (
    <section aria-labelledby={id} className="theme-navy bg-navy">
      <div ref={trackRef} className="relative" style={{ height: `${count * 100}svh` }}>
        <div className="sticky top-0 flex h-svh items-center-safe pt-16 pb-16 lg:pt-20 lg:pb-0">
          <div className="container-site grid w-full gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
            <div className="lg:col-span-4">
              <p className="text-small font-medium tracking-[0.04em] text-khaki">{eyebrow}</p>
              <h2 id={id} className="font-display mt-3 text-h2 text-on-navy">
                {title}
              </h2>
              <ol className="mt-5 flex gap-3 sm:mt-8" aria-label={listLabel}>
                {steps.map((s, i) => (
                  <li key={s.title}>
                    <button
                      type="button"
                      onClick={() => jump(i)}
                      aria-current={i === active ? "step" : undefined}
                      className={cn(
                        "font-display tabular flex min-h-11 min-w-11 items-center justify-center text-h4 transition-colors duration-(--duration-micro) ease-(--ease-standard) motion-reduce:transition-none",
                        i === active ? "text-khaki" : "text-on-navy/45 hover:text-on-navy",
                      )}
                    >
                      <span className="sr-only">Go to {noun} </span>
                      {i + 1}
                      <span className="sr-only">, {s.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <ol className="grid lg:col-span-7 lg:col-start-6">
              {steps.map((s, i) => {
                const state = i === active ? "active" : i < active ? "before" : "after";
                return (
                  <li
                    key={s.title}
                    data-state={state}
                    className={cn(
                      "col-start-1 row-start-1 transition-[opacity,transform] duration-(--duration-entrance) ease-(--ease-out-expo) motion-reduce:translate-y-0 motion-reduce:transition-opacity",
                      state === "active" ? "opacity-100" : "pointer-events-none opacity-0",
                      state === "before" && "-translate-y-8",
                      state === "after" && "translate-y-8",
                    )}
                  >
                    <span className="font-display tabular block text-[clamp(2.5rem,6vw,5.5rem)] leading-none text-khaki" aria-hidden="true">
                      {i + 1}
                    </span>
                    <h3 className="font-display mt-3 text-h3 text-on-navy sm:mt-5">
                      <span className="sr-only">{Noun} {i + 1}: </span>
                      {s.title}
                    </h3>
                    <p className="measure-narrow mt-2 text-small text-on-navy-muted sm:mt-4 sm:text-body lg:text-lead">{s.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
