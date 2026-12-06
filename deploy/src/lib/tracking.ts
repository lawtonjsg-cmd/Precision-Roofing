"use client";

import { business } from "@/data/business";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Fire the preserved Google Ads lead conversion and the Meta Lead event once a
 * form is accepted, the way the previous site's tracking.js did: the email and
 * phone go to Google first as enhanced-conversion user data, then the
 * conversion with the same value, then the pixel event. Phone-call clicks are
 * tracked by the document-level listener in `components/site/tracking.tsx` on
 * every tel: link, so nothing here binds them. No-ops when the tags are not
 * loaded (previews, local dev).
 */
export function trackLead(user: { email?: string; phone?: string } = {}) {
  const { googleAdsId, conversionLabels } = business.tracking;
  window.gtag?.("set", "user_data", { email: user.email ?? "", phone_number: user.phone ?? "" });
  window.gtag?.("event", "conversion", { send_to: `${googleAdsId}/${conversionLabels.lead}`, value: 1, currency: "USD" });
  window.fbq?.("track", "Lead");
}
