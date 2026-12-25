import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cityPageFor } from "@/data/city-pages";
import type { AreaSlug } from "@/data/service-areas";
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

/**
 * The four services on a metro page: each row links the service's page for
 * this metro where one exists (roof repair and replacement everywhere, metal in
 * Birmingham and Baldwin County) and the statewide page otherwise.
 */
/** Statewide pages every metro page links under its four services, so none of them hangs off the Services index alone. */
const statewide = [
  { href: "/emergency-roof-repair", label: "Emergency roof repair", text: "An active leak or storm damage: what to do first, and how we get a roof made safe." },
  { href: "/commercial-roofing", label: "Commercial and church roofing", text: "Steep-slope shingle and metal roofs on churches and commercial buildings." },
  { href: "/fortified-roof-alabama", label: "FORTIFIED Roof replacement", text: "The wind-rated roof standard, the Strengthen Alabama Homes grant and the insurance discount that can follow." },
  { href: "/free-inspection", label: "Free roof inspection", text: "The whole roof checked, a photo of every finding and a written, itemized estimate." },
];

export function AreaServiceLinks({ area, className }: { area: AreaSlug; className?: string }) {
  return (
    <ul className={cn("rule-top", className)}>
      {services.map((s) => {
        const city = cityPageFor(area, s.slug);
        return (
          <li key={s.slug} className="rule-bottom">
            <Link
              href={city ? `/${city.slug}` : s.href}
              className="group/row grid gap-1.5 py-5 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-khaki md:grid-cols-[minmax(11rem,1fr)_2fr_auto] md:gap-x-8"
            >
              <h3 className="font-display text-h4 text-on-navy group-hover/row:underline">{city ? city.h1 : s.name}</h3>
              <p className="measure text-small text-on-navy-muted">{city ? city.lead.split(". ")[0] + "." : s.summary}</p>
              <ArrowUpRight className="hidden size-5 self-start text-khaki md:block" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
      {statewide.map((s) => (
        <li key={s.href} className="rule-bottom">
          <Link
            href={s.href}
            className="group/row grid gap-1.5 py-5 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-khaki md:grid-cols-[minmax(11rem,1fr)_2fr_auto] md:gap-x-8"
          >
            <h3 className="font-display text-h4 text-on-navy group-hover/row:underline">{s.label}</h3>
            <p className="measure text-small text-on-navy-muted">{s.text}</p>
            <ArrowUpRight className="hidden size-5 self-start text-khaki md:block" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
