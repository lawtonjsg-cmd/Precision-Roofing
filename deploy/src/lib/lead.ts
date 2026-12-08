import { serviceOptions, type ServiceOption } from "@/data/services";

/**
 * Shared validation for the message form (client and server): the previous
 * site's five fields plus a honeypot. Written by hand so the form pages,
 * which are also the ad landing pages, ship no validation library.
 */
export type Lead = {
  fullName: string;
  phone: string;
  email: string;
  service: ServiceOption;
  details: string;
  /** Honeypot. Real visitors never see or fill this. */
  company: string;
};

export type LeadField = Exclude<keyof Lead, "company">;
export type LeadErrors = Partial<Record<LeadField, string>>;

export type LeadResponse =
  | { ok: true }
  | { ok: false; reason: "invalid"; errors: LeadErrors }
  | { ok: false; reason: "not_configured" | "provider_error" | "bad_request" };

export type LeadParse =
  | { ok: true; lead: Lead }
  /** `honeypot` is true when the hidden field was filled in: treat the sender as a bot. */
  | { ok: false; errors: LeadErrors; honeypot: boolean };

/** Practical email check (the pattern Zod 4 uses). */
const emailPattern = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
const phonePattern = /^[+()\d\s.-]+$/;

/** A trimmed string, or undefined when the value is missing or not text. */
function text(value: unknown): string | undefined {
  return typeof value === "string" ? value.trim() : undefined;
}

/** Validate a raw form or JSON body. Every field is trimmed; messages are the ones shown to the visitor. */
export function parseLead(raw: unknown): LeadParse {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const errors: LeadErrors = {};

  const fullName = text(input.fullName);
  if (fullName === undefined || fullName.length < 2) errors.fullName = "Enter your full name.";
  else if (fullName.length > 120) errors.fullName = "That name is too long.";

  const phone = text(input.phone);
  if (phone === undefined || phone.length < 7) errors.phone = "Enter a phone number we can call.";
  else if (phone.length > 30) errors.phone = "That phone number is too long.";
  else if (!phonePattern.test(phone)) errors.phone = "Use digits, spaces, dashes or parentheses only.";

  const email = text(input.email);
  if (email === undefined || !emailPattern.test(email)) errors.email = "Enter a valid email address.";
  else if (email.length > 200) errors.email = "That email is too long.";

  const service = (serviceOptions as readonly string[]).includes(input.service as string) ? (input.service as ServiceOption) : undefined;
  if (!service) errors.service = "Choose the service you need.";

  const details = input.details === undefined ? "" : text(input.details);
  if (details === undefined) errors.details = "Enter the details as text.";
  else if (details.length > 2000) errors.details = "Keep the details under 2,000 characters.";

  const honeypot = input.company !== undefined && input.company !== "";

  if (!honeypot && fullName !== undefined && phone !== undefined && email !== undefined && service && details !== undefined && Object.keys(errors).length === 0) {
    return { ok: true, lead: { fullName, phone, email, service, details, company: "" } };
  }
  return { ok: false, errors, honeypot };
}
