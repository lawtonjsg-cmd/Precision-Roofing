import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputBase = "w-full rounded-xs border px-3.5 py-3 text-body focus-visible:outline-2 focus-visible:outline-offset-2";
/** Fields take the ground they sit on: white on paper, a faint translucent wash on navy. */
export const inputTone = {
  paper: "bg-white text-ink placeholder:text-ink-faint focus-visible:outline-blue aria-invalid:border-error",
  navy: "bg-on-navy/6 text-on-navy placeholder:text-on-navy-muted focus-visible:outline-khaki aria-invalid:border-error-on-navy [&_option]:bg-navy [&_option]:text-on-navy",
} as const;

/** A label, the control and its error or hint, shared by the site's forms. */
export function Field({
  id,
  label,
  error,
  errorId,
  hint,
  navy,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  errorId: string;
  hint?: string;
  navy: boolean;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className={cn("text-small font-medium", navy ? "text-on-navy" : "text-ink")}>
        {label}
        {optional ? <span className={cn("ml-1 font-normal", navy ? "text-on-navy-muted" : "text-ink-muted")}>(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={errorId} className={cn("text-caption", navy ? "text-error-on-navy" : "text-error")}>
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className={cn("text-caption", navy ? "text-on-navy-muted" : "text-ink-muted")}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
