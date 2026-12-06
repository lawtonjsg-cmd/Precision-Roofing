import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Site actions. Square corners, Archivo medium, generous hit area (min 48px).
 * Variants are named for the ground they sit on so contrast is never a guess.
 */
export type CtaVariant =
  | "khaki" // primary on navy or over footage
  | "white" // primary over the dimmed hero photograph
  | "translucent" // over a dimmed photograph: warm white at 10% with a 40% border
  | "navy" // primary on warm white
  | "outline-light" // secondary over navy / footage
  | "outline-dark" // secondary on warm white
  | "text-light"
  | "text-dark";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xs px-5 py-3 text-[0.9375rem] font-medium leading-none tracking-[0.005em] transition-[background-color,color,border-color] duration-(--duration-micro) ease-(--ease-standard) focus-visible:outline-2 focus-visible:outline-offset-3 motion-reduce:transition-none";

export const ctaStyles: Record<CtaVariant, string> = {
  khaki: "bg-khaki text-navy hover:bg-khaki-light focus-visible:outline-khaki",
  white: "bg-white text-navy hover:bg-warm focus-visible:outline-khaki",
  translucent: "border border-on-navy/40 bg-on-navy/10 text-on-navy backdrop-blur-sm hover:border-on-navy/70 hover:bg-on-navy/20 focus-visible:outline-khaki",
  navy: "bg-navy text-on-navy hover:bg-navy-700 focus-visible:outline-blue",
  "outline-light": "border border-on-navy/70 text-on-navy hover:border-on-navy hover:bg-on-navy/10 focus-visible:outline-khaki",
  "outline-dark": "border border-navy/60 text-navy hover:border-navy hover:bg-navy/5 focus-visible:outline-blue",
  "text-light": "px-1 text-on-navy underline underline-offset-4 decoration-khaki/70 hover:decoration-khaki focus-visible:outline-khaki",
  "text-dark": "px-1 text-blue underline underline-offset-4 decoration-blue/40 hover:decoration-blue focus-visible:outline-blue",
};

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: CtaVariant; children: ReactNode };

export function ButtonLink({ variant = "navy", className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(base, ctaStyles[variant], className)} {...props}>
      {children}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: CtaVariant };

export function Button({ variant = "navy", className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(base, ctaStyles[variant], "disabled:cursor-not-allowed disabled:opacity-60", className)} {...props} />;
}

/** Click-to-call anchor styled as an action. */
export function CallLink({
  variant = "outline-light",
  className,
  label,
  href,
  display,
  ...props
}: ComponentProps<"a"> & { variant?: CtaVariant; label?: string; href: string; display: string }) {
  return (
    <a className={cn(base, ctaStyles[variant], "tabular", className)} href={href} {...props}>
      {label ?? `Call ${display}`}
    </a>
  );
}
