import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  place: string;
  title: string;
  spec: string;
  href: string;
  linkLabel: string;
  /** "film" sits over footage on navy; "paper" sits on warm white under an inset frame. */
  tone?: "film" | "paper";
  className?: string;
};

/**
 * The film slate: names the roof on screen. Hover or focus reveals its
 * specification and the link to the project. One link, one target.
 */
export function Slate({ place, title, spec, href, linkLabel, tone = "film", className }: Props) {
  const film = tone === "film";
  return (
    <Link
      href={href}
      className={cn(
        "group/slate block max-w-sm rounded-xs text-left no-underline focus-visible:outline-2 focus-visible:outline-offset-3",
        film ? "bg-navy/80 text-on-navy focus-visible:outline-khaki" : "text-navy focus-visible:outline-blue",
        className,
      )}
    >
      <span className={cn("block px-4 py-3", film ? "" : "border-l-2 border-navy")}>
        <span className={cn("block text-caption", film ? "text-khaki" : "text-ink-muted")}>
          {film ? "On screen" : "In the frame"}
        </span>
        <span className="mt-0.5 block text-small font-medium">
          {title}, {place}
        </span>
        <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-(--duration-panel) ease-(--ease-out-expo) group-hover/slate:grid-rows-[1fr] group-focus-visible/slate:grid-rows-[1fr] motion-reduce:transition-none">
          <span className="block overflow-hidden">
            <span className={cn("mt-2 block text-caption", film ? "text-on-navy-muted" : "text-ink-muted")}>{spec}</span>
            <span className={cn("mt-2 inline-flex items-center gap-1 text-small font-medium", film ? "text-khaki" : "text-blue")}>
              {linkLabel}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}
