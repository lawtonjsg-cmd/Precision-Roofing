import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

/** The four services as linked rows with hairline rules. Shared by the services index and the area pages. */
export function ServiceLinks({ tone = "paper", className }: { tone?: "paper" | "navy"; className?: string }) {
  const navy = tone === "navy";
  return (
    <ul className={cn("rule-top", className)}>
      {services.map((s) => (
        <li key={s.slug} className="rule-bottom">
          <Link
            href={s.href}
            className={cn(
              "group/row grid gap-1.5 py-5 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 md:grid-cols-[minmax(11rem,1fr)_2fr_auto] md:gap-x-8",
              navy ? "focus-visible:outline-khaki" : "focus-visible:outline-blue",
            )}
          >
            <h3 className={cn("font-display text-h4 group-hover/row:underline", navy ? "text-on-navy" : "text-navy")}>{s.name}</h3>
            <p className={cn("measure text-small", navy ? "text-on-navy-muted" : "text-ink-muted")}>{s.summary}</p>
            <ArrowUpRight className={cn("hidden size-5 self-start md:block", navy ? "text-khaki" : "text-blue")} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
