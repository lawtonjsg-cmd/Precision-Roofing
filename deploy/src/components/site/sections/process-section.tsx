import { SectionHeading } from "@/components/site/section-heading";
import { processSteps, type Step } from "@/data/process";
import { cn } from "@/lib/utils";

export type { Step };
export const defaultSteps = processSteps;

/**
 * The steps are a real sequence, so they are numbered. Interior pages use this
 * hairline list; the homepage uses ProcessStepper, which pins the section and
 * shows the same steps one at a time.
 */
export function ProcessSection({
  title = "Four steps from first call to finished roof",
  lead = "No surprises, no pressure. Most homes are completed in a single day, and you can stay home the whole time.",
  steps = defaultSteps,
  ground = "warm",
  id = "process-title",
}: {
  title?: string;
  lead?: string;
  steps?: Step[];
  ground?: "warm" | "paper";
  id?: string;
}) {
  return (
    <section aria-labelledby={id} className={ground === "paper" ? "bg-paper" : "bg-warm"}>
      <div className="container-site section-y">
        <SectionHeading id={id} title={title} lead={lead} />
        <ol className={cn("rule-top mt-10 grid gap-x-(--spacing-col-gap) md:grid-cols-2", steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {steps.map((s, i) => (
            <li key={s.title} className="rule-bottom py-6 lg:border-b-0 lg:border-r lg:pr-6 lg:last:border-r-0">
              <span className="font-display tabular block text-h2 leading-none text-khaki-deep" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-4 font-sans text-h4 font-medium text-navy">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 text-small text-ink-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
