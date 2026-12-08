import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { business } from "@/data/business";
import { reviews } from "@/data/reviews";
import { cn } from "@/lib/utils";

/**
 * Reviews quoted verbatim from Google. The label and heading stand alone at
 * the top (nothing under them), a few reviews follow between hairlines, and
 * the section closes with the published rating, a link to the reviews page
 * when the list is cut short (`allHref`, null on that page) and the link to
 * the Google Business Profile.
 */
export function ReviewsSection({
  limit = 4,
  ground = "paper",
  eyebrow = "Feedback",
  title = "What Alabama homeowners say about our roofing work.",
  id = "reviews-title",
  allHref = "/reviews",
}: {
  /** How many reviews to show, from the top of the list. */
  limit?: number;
  ground?: "paper" | "navy";
  eyebrow?: string;
  title?: string;
  id?: string;
  /** The page with every review; null on that page itself. Shown only when `limit` cuts the list short. */
  allHref?: string | null;
}) {
  const list = reviews.slice(0, limit);
  const navy = ground === "navy";
  const { value, count, asOf, url } = business.rating;
  return (
    <section aria-labelledby={id} className={navy ? "theme-navy bg-navy" : "bg-paper"}>
      <div className="container-site section-y">
        <p className={cn("text-small font-medium tracking-[0.04em]", navy ? "text-khaki" : "text-blue")}>{eyebrow}</p>
        <h2 id={id} className={cn("font-display mt-3 max-w-3xl text-h2", navy ? "text-on-navy" : "text-navy")}>
          {title}
        </h2>
        <ul className="mt-10 grid gap-x-(--spacing-col-gap) gap-y-8 md:grid-cols-2 lg:mt-12">
          {list.map((r) => (
            <li key={r.id} className="rule-top pt-5">
              <figure>
                <blockquote className={cn("font-display text-body lg:text-lead", navy ? "text-on-navy" : "text-navy")}>
                  <p>&ldquo;{r.quote}&rdquo;</p>
                </blockquote>
                <figcaption className={cn("mt-3 text-caption", navy ? "text-on-navy-muted" : "text-ink-muted")}>
                  <span className={cn("font-sans font-medium", navy ? "text-on-navy" : "text-ink")}>{r.author}</span>
                  {r.service ? " · " + r.service : ""} · {r.source} review
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="rule-top mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-6">
          <p className={cn("text-small", navy ? "text-on-navy-muted" : "text-ink-muted")}>
            Rated {value.toFixed(1)} on Google across {count} reviews as of {asOf}.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {allHref && list.length < reviews.length ? (
              <Link href={allHref} className={cn("inline-flex min-h-11 items-center text-small font-medium no-underline hover:underline", navy ? "text-on-navy" : "text-navy")}>
                Read every review
              </Link>
            ) : null}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("inline-flex min-h-11 items-center gap-1 text-small font-medium", navy ? "text-khaki" : "text-blue")}
            >
              {list.length < reviews.length ? "All our reviews on Google" : "Read them on Google"}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
