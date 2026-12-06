import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Section opener: a heading and, optionally, one lead paragraph. No eyebrow
 * labels; the heading carries its own weight.
 */
export function SectionHeading({
  title,
  lead,
  tone = "paper",
  as: Tag = "h2",
  id,
  className,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  tone?: "paper" | "navy";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  children?: ReactNode;
}) {
  const navy = tone === "navy";
  return (
    <div className={cn("max-w-3xl", className)}>
      <Tag id={id} className={cn("font-display", Tag === "h1" ? "text-h1" : "text-h2", navy ? "text-on-navy" : "text-navy")}>
        {title}
      </Tag>
      {lead ? <p className={cn("measure mt-5 text-lead", navy ? "text-on-navy-muted" : "text-ink-muted")}>{lead}</p> : null}
      {children}
    </div>
  );
}
