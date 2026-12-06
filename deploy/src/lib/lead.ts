import { z } from "zod";
import { serviceOptions } from "@/data/services";

/** Shared validation for the message form (client and server): the previous site's five fields. */
export const leadSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120, "That name is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a phone number we can call.")
    .max(30, "That phone number is too long.")
    .regex(/^[+()\d\s.-]+$/, "Use digits, spaces, dashes or parentheses only."),
  email: z.string().trim().email("Enter a valid email address.").max(200, "That email is too long."),
  service: z.enum(serviceOptions, { message: "Choose the service you need." }),
  details: z.string().trim().max(2000, "Keep the details under 2,000 characters.").optional().default(""),
  /** Honeypot. Real visitors never see or fill this. */
  company: z.string().max(0).optional().default(""),
});

export type LeadInput = z.input<typeof leadSchema>;
export type Lead = z.output<typeof leadSchema>;
export type LeadField = Exclude<keyof Lead, "company">;

export type LeadResponse =
  | { ok: true }
  | { ok: false; reason: "invalid"; errors: Partial<Record<LeadField, string>> }
  | { ok: false; reason: "not_configured" | "provider_error" | "bad_request" };
