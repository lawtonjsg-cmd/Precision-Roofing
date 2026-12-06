"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { business } from "@/data/business";
import { serviceOptions } from "@/data/services";
import { leadSchema, type Lead, type LeadField, type LeadResponse } from "@/lib/lead";
import { trackLead } from "@/lib/tracking";
import { cn } from "@/lib/utils";
import { Button } from "@/components/site/cta";

type Status = "idle" | "submitting" | "sent" | "not_configured" | "failed";
type Errors = Partial<Record<LeadField, string>>;
type Outcome = { ok: true } | { ok: false; reason: "invalid"; errors: Errors } | { ok: false; reason: "not_configured" | "failed" };

/**
 * The company's Web3Forms account, the same one the previous site used. The
 * key is public by design (it was in the old site's script too) and the
 * service expects the visitor's browser to post directly: its edge turns a
 * server-side request away with a bot challenge.
 */
const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

async function sendToWeb3Forms(lead: Lead, accessKey: string): Promise<Outcome> {
  if (lead.company) return { ok: true }; // honeypot filled: pretend, send nothing
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Website message from ${lead.fullName} (${lead.service})`,
      from_name: `${business.name} Website`,
      name: lead.fullName,
      email: lead.email,
      phone: lead.phone,
      service: lead.service,
      message: lead.details || "(none)",
    }),
  });
  const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
  return res.ok && data?.success ? { ok: true } : { ok: false, reason: "failed" };
}

/** The site's own endpoint: Resend, or the "not connected" answer. */
async function sendToSite(lead: Lead): Promise<Outcome> {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  const body = (await res.json().catch(() => null)) as LeadResponse | null;
  if (res.ok && body?.ok) return { ok: true };
  if (body && !body.ok && body.reason === "invalid") return { ok: false, reason: "invalid", errors: body.errors };
  return { ok: false, reason: body && !body.ok && body.reason === "not_configured" ? "not_configured" : "failed" };
}

/** The previous site's five fields, in its order. */
const fieldOrder: LeadField[] = ["fullName", "email", "phone", "service", "details"];
const labels: Record<LeadField, string> = {
  fullName: "Name",
  email: "Email",
  phone: "Phone",
  service: "Service interest",
  details: "Message",
};

const inputBase = "w-full rounded-xs border px-3.5 py-3 text-body focus-visible:outline-2 focus-visible:outline-offset-2";
/** Fields take the ground they sit on: white on paper, a faint translucent wash on navy. */
const inputTone = {
  paper: "bg-white text-ink placeholder:text-ink-faint focus-visible:outline-blue aria-invalid:border-error",
  navy: "bg-on-navy/6 text-on-navy placeholder:text-on-navy-muted focus-visible:outline-khaki aria-invalid:border-error-on-navy [&_option]:bg-navy [&_option]:text-on-navy",
} as const;

/**
 * Message form. Validates in the browser with the same schema the API uses,
 * posts to Web3Forms when the public key is set and to /api/lead otherwise,
 * and reports success only when the provider accepted the message. Every
 * state has a phone fallback.
 *
 * `stacked` is the contact card: one column, a full-width button and the
 * fine print under it. Otherwise the first four fields pair up and the
 * phone number sits beside the button.
 */
export function InspectionForm({
  tone = "paper",
  heading,
  intro = "Free, no obligation. We never share your information.",
  submitLabel = "Request my free inspection",
  stacked = false,
}: {
  tone?: "paper" | "navy";
  heading?: string;
  /** The line under the heading. */
  intro?: string;
  /** The button's wording, matched to the heading above the form. */
  submitLabel?: string;
  stacked?: boolean;
}) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const summaryRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const navy = tone === "navy";
  const input = cn(inputBase, inputTone[tone]);

  const fieldId = (f: LeadField) => `${id}-${f}`;
  const errorId = (f: LeadField) => `${id}-${f}-error`;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const parsed = leadSchema.safeParse(data);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as LeadField;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      const outcome = web3FormsKey ? await sendToWeb3Forms(parsed.data, web3FormsKey) : await sendToSite(parsed.data);
      if (outcome.ok) {
        trackLead({ email: parsed.data.email, phone: parsed.data.phone });
        setStatus("sent");
        return;
      }
      if (outcome.reason === "invalid") {
        setErrors(outcome.errors);
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setStatus(outcome.reason);
    } catch {
      setStatus("failed");
    }
    // The message renders above the fields; move focus there so it is both seen and announced.
    requestAnimationFrame(() => summaryRef.current?.focus());
  }

  const errorKeys = fieldOrder.filter((f) => errors[f]);

  if (status === "sent") {
    return (
      <div role="status" aria-live="polite" className={cn("rounded-xs border p-6", navy ? "border-khaki/40 bg-navy-700 text-on-navy" : "border-khaki bg-white text-ink")}>
        <h3 className="font-display text-h3">Thank you.</h3>
        <p className="mt-3 text-body">
          A member of the {business.name} team will be in touch shortly. If water is coming in right now, call{" "}
          <a href={business.phone.href} className="tabular font-medium">
            {business.phone.display}
          </a>{" "}
          and we will move you to the front of the line.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5" aria-describedby={`${id}-intro`}>
      {heading ? <h3 className={cn("font-display text-h3", navy ? "text-on-navy" : "text-navy")}>{heading}</h3> : null}
      <p id={`${id}-intro`} className={cn("text-small", navy ? "text-on-navy-muted" : "text-ink-muted")}>
        {intro}
      </p>

      <div ref={summaryRef} tabIndex={-1} className="outline-none">
        {errorKeys.length > 0 ? (
          <div role="alert" className={cn("rounded-xs border px-4 py-3 text-small", navy ? "border-error-on-navy text-error-on-navy" : "border-error bg-white text-error")}>
            <p className="font-medium">Fix the following to send your message:</p>
            <ul className="mt-1 list-disc pl-5">
              {errorKeys.map((f) => (
                <li key={f}>
                  <a href={`#${fieldId(f)}`} className="underline">
                    {labels[f]}: {errors[f]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {status === "not_configured" ? (
          <div role="alert" className={cn("rounded-xs border px-4 py-3 text-small", navy ? "border-khaki/50 text-on-navy" : "border-khaki bg-white text-ink")}>
            <p className="font-medium">Our online form is not connected yet.</p>
            <p className="mt-1">
              Call{" "}
              <a href={business.phone.href} className="tabular font-medium">
                {business.phone.display}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${business.email}`} className="font-medium">
                {business.email}
              </a>{" "}
              and we will set up your free inspection.
            </p>
          </div>
        ) : null}
        {status === "failed" ? (
          <div role="alert" className={cn("rounded-xs border px-4 py-3 text-small", navy ? "border-error-on-navy text-error-on-navy" : "border-error bg-white text-error")}>
            <p className="font-medium">Your message did not go through.</p>
            <p className="mt-1">
              Try again in a moment, or call{" "}
              <a href={business.phone.href} className="tabular font-medium">
                {business.phone.display}
              </a>
              .
            </p>
          </div>
        ) : null}
      </div>

      <div className={cn("grid gap-5", !stacked && "sm:grid-cols-2")}>
        <Field id={fieldId("fullName")} label={labels.fullName} error={errors.fullName} errorId={errorId("fullName")} navy={navy}>
          <input id={fieldId("fullName")} name="fullName" type="text" autoComplete="name" placeholder="Your full name" required className={input} aria-invalid={!!errors.fullName || undefined} aria-describedby={errors.fullName ? errorId("fullName") : undefined} />
        </Field>
        <Field id={fieldId("email")} label={labels.email} error={errors.email} errorId={errorId("email")} navy={navy}>
          <input id={fieldId("email")} name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" required className={input} aria-invalid={!!errors.email || undefined} aria-describedby={errors.email ? errorId("email") : undefined} />
        </Field>
        <Field id={fieldId("phone")} label={labels.phone} error={errors.phone} errorId={errorId("phone")} navy={navy}>
          <input id={fieldId("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(334) 555-1234" required className={cn(input, "tabular")} aria-invalid={!!errors.phone || undefined} aria-describedby={errors.phone ? errorId("phone") : undefined} />
        </Field>
        <Field id={fieldId("service")} label={labels.service} error={errors.service} errorId={errorId("service")} navy={navy}>
          <div className="relative">
            <select id={fieldId("service")} name="service" required defaultValue="" className={cn(input, "appearance-none pr-10")} aria-invalid={!!errors.service || undefined} aria-describedby={errors.service ? errorId("service") : undefined}>
              <option value="" disabled>
                Select a service
              </option>
              {serviceOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <ChevronDown className={cn("pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2", navy ? "text-on-navy-muted" : "text-ink-muted")} aria-hidden="true" />
          </div>
        </Field>
      </div>
      <Field id={fieldId("details")} label={labels.details} error={errors.details} errorId={errorId("details")} navy={navy} optional>
        <textarea id={fieldId("details")} name="details" rows={4} placeholder="Tell us about your roof: leaks, a recent storm, a claim number, the roof's age, whatever you know." className={cn(input, "resize-y")} aria-invalid={!!errors.details || undefined} aria-describedby={errors.details ? errorId("details") : undefined} />
      </Field>

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {stacked ? (
        <div className="grid gap-3">
          <Button type="submit" variant={navy ? "khaki" : "navy"} className="w-full" disabled={status === "submitting"} aria-busy={status === "submitting"}>
            {status === "submitting" ? "Sending…" : submitLabel}
          </Button>
          <p className={cn("text-center text-caption", navy ? "text-on-navy-muted" : "text-ink-muted")}>No obligation. We never share your information.</p>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" variant={navy ? "khaki" : "navy"} disabled={status === "submitting"} aria-busy={status === "submitting"}>
            {status === "submitting" ? "Sending…" : submitLabel}
          </Button>
          <p className={cn("text-small", navy ? "text-on-navy-muted" : "text-ink-muted")}>
            Or call{" "}
            <a href={business.phone.href} className={cn("tabular font-medium", navy ? "text-on-navy" : "text-navy")}>
              {business.phone.display}
            </a>
          </p>
        </div>
      )}
    </form>
  );
}

function Field({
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
  children: React.ReactNode;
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
