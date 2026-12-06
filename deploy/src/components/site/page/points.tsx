import { cn } from "@/lib/utils";

/**
 * A list of named points with hairline rules: the lead phrase on the left,
 * the explanation on the right. Information, not icon cards.
 */
export function Points({ items, tone = "paper", className }: { items: { lead: string; text: string }[]; tone?: "paper" | "navy"; className?: string }) {
  const navy = tone === "navy";
  return (
    <ul className={cn("rule-top", className)}>
      {items.map((it) => (
        <li key={it.lead} className="rule-bottom grid gap-1.5 py-5 md:grid-cols-[minmax(12rem,1fr)_2fr] md:gap-x-8">
          <h3 className={cn("font-sans text-h4 font-medium", navy ? "text-on-navy" : "text-navy")}>{it.lead}</h3>
          <p className={cn("measure text-body", navy ? "text-on-navy-muted" : "text-ink-muted")}>{it.text}</p>
        </li>
      ))}
    </ul>
  );
}
