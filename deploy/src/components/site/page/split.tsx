import type { ReactNode } from "react";
import { SectionHeading } from "@/components/site/section-heading";
import { cn } from "@/lib/utils";

type Ground = "warm" | "paper" | "navy";

const grounds: Record<Ground, string> = {
  warm: "bg-warm",
  paper: "bg-paper",
  navy: "theme-navy bg-navy",
};

/**
 * The page's working rhythm: heading in the left four columns, content in the
 * right eight. Every long-form section on the site uses it, so the reader's
 * eye always knows where the heading lives.
 */
export function Split({
  id,
  title,
  lead,
  ground = "warm",
  aside,
  children,
  className,
}: {
  id: string;
  title: ReactNode;
  lead?: ReactNode;
  ground?: Ground;
  /** Extra content under the heading (a photo, a link). */
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const tone = ground === "navy" ? "navy" : "paper";
  return (
    <section aria-labelledby={id} className={cn(grounds[ground], className)}>
      <div className="container-site section-y grid gap-8 lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
        <div className="lg:col-span-4">
          <SectionHeading id={id} title={title} lead={lead} tone={tone} />
          {aside ? <div className="mt-6">{aside}</div> : null}
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

/** Paragraph stack at reading measure. */
export function Paragraphs({ items, tone = "paper", className }: { items: string[]; tone?: "paper" | "navy"; className?: string }) {
  return (
    <div className={cn("measure grid gap-4 text-body", tone === "navy" ? "text-on-navy-muted" : "text-ink-muted", className)}>
      {items.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
    </div>
  );
}
