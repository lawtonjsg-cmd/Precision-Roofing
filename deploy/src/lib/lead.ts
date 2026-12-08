import { serviceOptions, type ServiceOption } from "@/data/services";

/**
 * Shared validation for the site's forms (client and server): the message
 * form's five fields plus a honeypot, and the Join our team form's three.
 * Written by hand so the form pages, which are also the ad landing pages,
 * ship no validation library.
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

/** The Join our team form: contact details and an optional message. */
export type Applicant = {
  fullName: string;
  phone: string;
  email: string;
  message: string;
  company: string;
};

export type ApplicantField = Exclude<keyof Applicant, "company">;
export type ApplicantErrors = Partial<Record<ApplicantField, string>>;
export type ApplicantParse = { ok: true; applicant: Applicant } | { ok: false; errors: ApplicantErrors; honeypot: boolean };

/** Practical email check (the pattern Zod 4 uses). */
const emailPattern = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
const phonePattern = /^[+()\d\s.-]+$/;

type Checked = { value: string; error?: undefined } | { value?: undefined; error: string };

/** A trimmed string, or undefined when the value is missing or not text. */
function text(value: unknown): string | undefined {
  return typeof value === "string" ? value.trim() : undefined;
}

function checkName(raw: unknown): Checked {
  const value = text(raw);
  if (value === undefined || value.length < 2) return { error: "Enter your full name." };
  if (value.length > 120) return { error: "That name is too long." };
  return { value };
}

function checkPhone(raw: unknown): Checked {
  const value = text(raw);
  if (value === undefined || value.length < 7) return { error: "Enter a phone number we can call." };
  if (value.length > 30) return { error: "That phone number is too long." };
  if (!phonePattern.test(value)) return { error: "Use digits, spaces, dashes or parentheses only." };
  return { value };
}

function checkEmail(raw: unknown): Checked {
  const value = text(raw);
  if (value === undefined || !emailPattern.test(value)) return { error: "Enter a valid email address." };
  if (value.length > 200) return { error: "That email is too long." };
  return { value };
}

/** An optional free-text field: missing counts as empty. */
function checkMessage(raw: unknown, tooLong: string): Checked {
  const value = raw === undefined ? "" : text(raw);
  if (value === undefined) return { error: "Enter the details as text." };
  if (value.length > 2000) return { error: tooLong };
  return { value };
}

function filled(raw: unknown): boolean {
  return raw !== undefined && raw !== "";
}

/** Validate a raw form or JSON body for the message form. Every field is trimmed; messages are the ones shown to the visitor. */
export function parseLead(raw: unknown): LeadParse {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const errors: LeadErrors = {};

  const fullName = checkName(input.fullName);
  if (fullName.error) errors.fullName = fullName.error;
  const phone = checkPhone(input.phone);
  if (phone.error) errors.phone = phone.error;
  const email = checkEmail(input.email);
  if (email.error) errors.email = email.error;
  const service = (serviceOptions as readonly string[]).includes(input.service as string) ? (input.service as ServiceOption) : undefined;
  if (!service) errors.service = "Choose the service you need.";
  const details = checkMessage(input.details, "Keep the details under 2,000 characters.");
  if (details.error) errors.details = details.error;
  const honeypot = filled(input.company);

  if (!honeypot && fullName.value !== undefined && phone.value !== undefined && email.value !== undefined && service && details.value !== undefined) {
    return { ok: true, lead: { fullName: fullName.value, phone: phone.value, email: email.value, service, details: details.value, company: "" } };
  }
  return { ok: false, errors, honeypot };
}

/** Validate the Join our team form: name, phone and email, plus an optional message. */
export function parseApplicant(raw: unknown): ApplicantParse {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const errors: ApplicantErrors = {};

  const fullName = checkName(input.fullName);
  if (fullName.error) errors.fullName = fullName.error;
  const phone = checkPhone(input.phone);
  if (phone.error) errors.phone = phone.error;
  const email = checkEmail(input.email);
  if (email.error) errors.email = email.error;
  const message = checkMessage(input.message, "Keep the message under 2,000 characters.");
  if (message.error) errors.message = message.error;
  const honeypot = filled(input.company);

  if (!honeypot && fullName.value !== undefined && phone.value !== undefined && email.value !== undefined && message.value !== undefined) {
    return { ok: true, applicant: { fullName: fullName.value, phone: phone.value, email: email.value, message: message.value, company: "" } };
  }
  return { ok: false, errors, honeypot };
}
