import { NextRequest } from "next/server";
import { Resend } from "resend";
import { business } from "@/data/business";
import { leadSchema, type Lead, type LeadField, type LeadResponse } from "@/lib/lead";

/**
 * Inspection request endpoint.
 *
 * The form only reaches this endpoint when NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is
 * unset; with it set, the browser posts to Web3Forms directly (its edge turns
 * server-side requests away with a bot challenge, seen 6 December 2026).
 *
 * Delivery providers here, in order:
 *   1. Resend   — set RESEND_API_KEY (and optionally LEAD_TO_EMAIL, FROM_EMAIL).
 *   2. Web3Forms — set WEB3FORMS_ACCESS_KEY; kept for completeness, but blocked in testing.
 *   3. Neither  — responds 503 `not_configured`; the form tells the visitor to call.
 *
 * The response is 200 only when a provider accepted the message.
 */

const json = (body: LeadResponse, status = 200) => Response.json(body, { status });

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

function renderLead(lead: Lead) {
  const rows: [string, string][] = [
    ["Name", lead.fullName],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Service interest", lead.service],
    ["Message", lead.details || "(none)"],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<table style="font:15px/1.5 -apple-system,Segoe UI,Arial,sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><th align="left" style="padding:6px 12px 6px 0;vertical-align:top">${k}</th><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
    .join("")}</table>`;
  return { text, html };
}

async function sendWithResend(lead: Lead, apiKey: string) {
  const resend = new Resend(apiKey);
  const to = process.env.LEAD_TO_EMAIL ?? business.email;
  const from = process.env.FROM_EMAIL ?? "Precision Roofing Website <onboarding@resend.dev>";
  const { text, html } = renderLead(lead);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: lead.email,
    subject: `Free inspection request: ${lead.fullName} (${lead.service})`,
    text,
    html,
  });
  if (error) throw new Error(error.message);
}

async function sendWithWeb3Forms(lead: Lead, accessKey: string) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      // Identify the site honestly; Node's default agent is often refused by edge filters.
      "User-Agent": `${business.name} website (+${business.siteUrl})`,
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Free inspection request: ${lead.fullName} (${lead.service})`,
      from_name: "Precision Roofing Alabama Website",
      name: lead.fullName,
      phone: lead.phone,
      email: lead.email,
      service: lead.service,
      message: lead.details,
    }),
  });
  const text = await res.text();
  let data: { success?: boolean; message?: string } | null = null;
  try {
    data = JSON.parse(text) as { success?: boolean; message?: string };
  } catch {
    data = null;
  }
  if (!res.ok || !data?.success) {
    // The body is the provider's own words (never the visitor's), so it is safe to log.
    throw new Error(`Web3Forms responded ${res.status}: ${data?.message ?? text.slice(0, 300).replace(/\s+/g, " ")}`);
  }
}

export async function POST(request: NextRequest) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, reason: "bad_request" }, 400);
  }

  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: Partial<Record<LeadField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as LeadField | "company" | undefined;
      if (key === "company") return json({ ok: true }); // honeypot filled: swallow silently
      if (key && !errors[key]) errors[key] = issue.message;
    }
    return json({ ok: false, reason: "invalid", errors }, 400);
  }
  const lead = parsed.data;
  if (lead.company) return json({ ok: true });

  const resendKey = process.env.RESEND_API_KEY;
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
  if (!resendKey && !web3Key) {
    return json({ ok: false, reason: "not_configured" }, 503);
  }

  try {
    if (resendKey) await sendWithResend(lead, resendKey);
    else if (web3Key) await sendWithWeb3Forms(lead, web3Key);
    return json({ ok: true });
  } catch (err) {
    console.error("[lead] delivery failed:", err instanceof Error ? err.message : err);
    return json({ ok: false, reason: "provider_error" }, 502);
  }
}
