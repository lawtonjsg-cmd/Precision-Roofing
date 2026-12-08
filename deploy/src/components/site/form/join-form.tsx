"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { business } from "@/data/business";
import { parseApplicant, type Applicant, type ApplicantErrors, type ApplicantField } from "@/lib/lead";
import { cn } from "@/lib/utils";
import { Button } from "@/components/site/cta";
import { Field, inputBase, inputTone } from "./field";

type Status = "idle" | "submitting" | "sent" | "not_configured" | "failed";

/** The company's Web3Forms account, the same one the message form uses; the key is public by design (see inspection-form.tsx). */
const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

async function send(applicant: Applicant, accessKey: string): Promise<boolean> {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Job application from ${applicant.fullName} (Join our team)`,
      from_name: `${business.name} Website`,
      form: "Join our team",
      name: applicant.fullName,
      phone: applicant.phone,
      email: applicant.email,
      message: applicant.message || "(none)",
    }),
  });
  const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
  return res.ok && data?.success === true;
}

const fieldOrder: ApplicantField[] = ["fullName", "phone", "email", "message"];
const labels: Record<ApplicantField, string> = {
  fullName: "Name",
  phone: "Phone",
  email: "Email",
  message: "About you",
};

const alert = "rounded-xs border px-4 py-3 text-small";
const phoneLink = "tabular font-medium text-on-navy";

/**
 * The Join our team form: name, phone, email and an optional message, posted
 * to the company's Web3Forms inbox with "Job application" in the subject so
 * it stands apart from customer messages. It is not a sales lead, so it
 * fires no ad conversion. Success is reported only once Web3Forms accepts
 * the message, and every other state carries the phone number.
 */
export function JoinForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ApplicantErrors>({});
  const summaryRef = useRef<HTMLDivElement>(null);
  const input = cn(inputBase, inputTone.navy);

  const fieldId = (f: ApplicantField) => `${id}-${f}`;
  const errorId = (f: ApplicantField) => `${id}-${f}-error`;
  const focusSummary = () => requestAnimationFrame(() => summaryRef.current?.focus());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = parseApplicant(data);
    if (!parsed.ok) {
      if (parsed.honeypot) {
        setStatus("sent"); // a bot filled the hidden field: pretend, send nothing
        return;
      }
      setErrors(parsed.errors);
      setStatus("idle");
      focusSummary();
      return;
    }
    setErrors({});
    if (!web3FormsKey) {
      setStatus("not_configured");
      focusSummary();
      return;
    }
    setStatus("submitting");
    try {
      setStatus((await send(parsed.applicant, web3FormsKey)) ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
    focusSummary();
  }

  const errorKeys = fieldOrder.filter((f) => errors[f]);

  if (status === "sent") {
    return (
      <div role="status" aria-live="polite" className="rounded-xs border border-khaki/40 bg-navy-700 p-6 text-on-navy">
        <h3 className="font-display text-h3">Thank you.</h3>
        <p className="mt-3 text-body">
          We have your details, and someone from the {business.name} team will be in touch. If you would rather talk now, call{" "}
          <a href={business.phone.href} className={phoneLink}>
            {business.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-describedby={`${id}-intro`}>
      <h3 className="font-display text-h3 text-on-navy">Send us your details</h3>
      <p id={`${id}-intro`} className="text-small text-on-navy-muted">
        Your name, phone and email. The message is optional.
      </p>

      <div ref={summaryRef} tabIndex={-1} className="outline-none">
        {errorKeys.length > 0 ? (
          <div role="alert" className={cn(alert, "border-error-on-navy text-error-on-navy")}>
            <p className="font-medium">Fix the following to send your details:</p>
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
          <div role="alert" className={cn(alert, "border-khaki/50 text-on-navy")}>
            <p className="font-medium">Our online form is not connected yet.</p>
            <p className="mt-1">
              Call{" "}
              <a href={business.phone.href} className={phoneLink}>
                {business.phone.display}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${business.email}`} className="font-medium">
                {business.email}
              </a>{" "}
              and we will take your details there.
            </p>
          </div>
        ) : null}
        {status === "failed" ? (
          <div role="alert" className={cn(alert, "border-error-on-navy text-error-on-navy")}>
            <p className="font-medium">Your details did not go through.</p>
            <p className="mt-1">
              Try again in a moment, or call{" "}
              <a href={business.phone.href} className={phoneLink}>
                {business.phone.display}
              </a>
              .
            </p>
          </div>
        ) : null}
      </div>

      <Field id={fieldId("fullName")} label={labels.fullName} error={errors.fullName} errorId={errorId("fullName")} navy>
        <input id={fieldId("fullName")} name="fullName" type="text" autoComplete="name" placeholder="Your full name" required className={input} aria-invalid={!!errors.fullName || undefined} aria-describedby={errors.fullName ? errorId("fullName") : undefined} />
      </Field>
      <Field id={fieldId("phone")} label={labels.phone} error={errors.phone} errorId={errorId("phone")} navy>
        <input id={fieldId("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(334) 555-1234" required className={cn(input, "tabular")} aria-invalid={!!errors.phone || undefined} aria-describedby={errors.phone ? errorId("phone") : undefined} />
      </Field>
      <Field id={fieldId("email")} label={labels.email} error={errors.email} errorId={errorId("email")} navy>
        <input id={fieldId("email")} name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" required className={input} aria-invalid={!!errors.email || undefined} aria-describedby={errors.email ? errorId("email") : undefined} />
      </Field>
      <Field id={fieldId("message")} label={labels.message} error={errors.message} errorId={errorId("message")} navy optional>
        <textarea id={fieldId("message")} name="message" rows={5} placeholder="Where you live, the roofing work you have done, and anything else you want us to know." className={cn(input, "resize-y")} aria-invalid={!!errors.message || undefined} aria-describedby={errors.message ? errorId("message") : undefined} />
      </Field>

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-3">
        <Button type="submit" variant="khaki" className="w-full" disabled={status === "submitting"} aria-busy={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send my details"}
        </Button>
        <p className="text-center text-caption text-on-navy-muted">We never share your information.</p>
      </div>
    </form>
  );
}
