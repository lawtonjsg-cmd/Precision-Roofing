import Link from "next/link";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; path: string };

/** Visible breadcrumb trail plus the matching BreadcrumbList JSON-LD. */
export function Breadcrumbs({ items, tone = "paper", className }: { items: Crumb[]; tone?: "paper" | "navy"; className?: string }) {
  const navy = tone === "navy";
  const trail: Crumb[] = [{ name: "Home", path: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={cn("text-caption", className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-x-2">
              {i > 0 ? (
                <span aria-hidden="true" className={navy ? "text-on-navy-muted" : "text-ink-faint"}>
                  /
                </span>
              ) : null}
              {last ? (
                <span aria-current="page" className={navy ? "text-on-navy" : "text-ink"}>
                  {c.name}
                </span>
              ) : (
                <Link
                  href={c.path}
                  className={cn(
                    "inline-flex min-h-11 items-center no-underline hover:underline focus-visible:outline-2 focus-visible:outline-offset-2",
                    navy ? "text-on-navy-muted hover:text-on-navy focus-visible:outline-khaki" : "text-ink-muted hover:text-navy focus-visible:outline-blue",
                  )}
                >
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </nav>
  );
}
