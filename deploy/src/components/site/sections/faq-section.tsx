import type { Faq as FaqItem } from "@/data/faqs";
import { Faq } from "@/components/site/faq";
import { SectionHeading } from "@/components/site/section-heading";
import { cn } from "@/lib/utils";

/**
 * A heading beside an accordion of questions. Interior pages keep the paper
 * ground and may pass a lead; the homepage passes the navy ground and the
 * small khaki `eyebrow` the owner asked for, with nothing under the heading.
 */
export function FaqSection({
  items,
  title = "Questions homeowners ask",
  lead,
  eyebrow,
  tone = "paper",
  id = "faq-title",
}: {
  items: FaqItem[];
  title?: string;
  lead?: string;
  eyebrow?: string;
  tone?: "paper" | "navy";
  id?: string;
}) {
  const navy = tone === "navy";
  return (
    <section aria-labelledby={id} className={navy ? "theme-navy bg-navy" : "bg-paper"}>
      <div className="container-site section-y grid gap-10 lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
        <div className="lg:col-span-4">
          {eyebrow ? <p className={cn("mb-3 text-small font-medium tracking-[0.04em]", navy ? "text-khaki" : "text-blue")}>{eyebrow}</p> : null}
          <SectionHeading id={id} title={title} lead={lead} tone={tone} />
        </div>
        <div className="lg:col-span-8">
          <Faq items={items} tone={tone} />
        </div>
      </div>
    </section>
  );
}
