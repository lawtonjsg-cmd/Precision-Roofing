import { business } from "@/data/business";

/** Canonical site origin. Override with NEXT_PUBLIC_SITE_URL for previews. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? business.siteUrl).replace(/\/$/, "");

/** True only on the production Vercel deployment. Previews and local dev are never indexed. */
export const isProduction = process.env.VERCEL_ENV === "production";

export const absoluteUrl = (path: string) => new URL(path, `${siteUrl}/`).toString();

/** Year for the footer, resolved once at build time (not during render, which Cache Components flags). */
export const buildYear = new Date().getFullYear();
