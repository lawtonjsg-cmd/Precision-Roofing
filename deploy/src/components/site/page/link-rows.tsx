import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/** Linked rows with hairline rules on navy: a name, an optional line under it, and the arrow. */
export function LinkRows({ items, ariaLabel }: { items: { href: string; label: string; text?: string }[]; ariaLabel?: string }) {
  return (
    <ul className="rule-top" aria-label={ariaLabel}>
      {items.map((it) => (
        <li key={it.href} className="rule-bottom">
          <Link
            href={it.href}
            className="group/row grid gap-1.5 py-4 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-khaki md:grid-cols-[minmax(11rem,1fr)_2fr_auto] md:gap-x-8"
          >
            <span className="font-display text-h4 text-on-navy group-hover/row:underline">{it.label}</span>
            {it.text ? <span className="measure text-small text-on-navy-muted">{it.text}</span> : <span className="hidden md:block" />}
            <ArrowUpRight className="hidden size-5 self-start text-khaki md:block" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
