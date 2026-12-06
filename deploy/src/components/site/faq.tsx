import { ChevronDown } from "lucide-react";
import type { Faq as FaqItem } from "@/data/faqs";
import { cn } from "@/lib/utils";

/**
 * The FAQ list, built on native <details> so every answer is in the page's
 * HTML whether or not it is open: search and answer engines read the answers,
 * not only the FAQPage JSON-LD that repeats them. (The Radix accordion this
 * replaced unmounted closed answers.) Several can be open at once, it works
 * without script, and the chevron turns when an item opens.
 */
export function Faq({ items, tone = "paper", className }: { items: FaqItem[]; tone?: "paper" | "navy"; className?: string }) {
  const navy = tone === "navy";
  return (
    <div className={cn("rule-top", className)}>
      {items.map((item) => (
        <details key={item.q} className="group/faq rule-bottom">
          <summary
            className={cn(
              "flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-none py-4 text-left font-sans text-h4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden",
              navy ? "text-on-navy focus-visible:outline-khaki" : "text-navy focus-visible:outline-blue",
            )}
          >
            {item.q}
            <ChevronDown
              className={cn(
                "size-5 shrink-0 transition-transform duration-(--duration-micro) ease-(--ease-standard) group-open/faq:rotate-180 motion-reduce:transition-none",
                navy ? "text-khaki" : "text-blue",
              )}
              aria-hidden="true"
            />
          </summary>
          <p className={cn("measure pb-5 text-body", navy ? "text-on-navy-muted" : "text-ink-muted")}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
