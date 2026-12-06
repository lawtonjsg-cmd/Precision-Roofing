import type { PhotoKey } from "@/media";

/**
 * Services offered by Precision Roofing Alabama. Names and claims come from the
 * company's current site. Route slugs are preserved from that site so existing
 * search rankings and links keep working.
 */

export type ServiceSlug =
  | "roof-replacements"
  | "roof-repairs"
  | "storm-damage"
  | "metal-roofing";

export type Service = {
  slug: ServiceSlug;
  href: `/${ServiceSlug}`;
  /** Short name used in navigation and lists. */
  name: string;
  /** Page H1. */
  h1: string;
  /** One-paragraph summary used on the homepage and in service lists. */
  summary: string;
  /** SEO title (kept under 60 characters). */
  metaTitle: string;
  /** SEO description (kept under 155 characters). */
  metaDescription: string;
  /** Key into the media index for the service's lead image. */
  image: PhotoKey;
  /** The schema.org serviceType. */
  serviceType: string;
  /** Link text where the service is introduced (the services index). */
  cta: string;
};

export const services: Service[] = [
  {
    slug: "roof-replacements",
    href: "/roof-replacements",
    name: "Roof replacement",
    h1: "Roof replacement in Alabama, done in a day",
    summary:
      "A full tear-off and rebuild to manufacturer spec, with the decking inspected board by board before a single shingle goes down. Most homes are finished in one day.",
    metaTitle: "Roof Replacement in Alabama | Precision Roofing",
    metaDescription:
      "Full roof replacement across Alabama by a CertainTeed certified contractor. Most homes done in a day. Free inspection, written estimate, financing available.",
    image: "proj-dormer-ranch-aerial",
    serviceType: "Roof Replacement",
    cta: "See how roof replacement works",
  },
  {
    slug: "roof-repairs",
    href: "/roof-repairs",
    name: "Roof repair",
    h1: "Roof repair in Alabama, done right the first time",
    summary:
      "Leaks, missing shingles, flashing failures and storm damage. We find the real source and fix it, and we will not sell you a replacement you do not need.",
    metaTitle: "Roof Repair in Alabama | Leaks and Storm Damage",
    metaDescription:
      "Roof leak and emergency repairs by a licensed, insured Alabama roofer. Free inspection with photos and a written estimate. Call (334) 318-7255.",
    image: "proj-gray-rear-patio",
    serviceType: "Roof Repair",
    cta: "See how roof repair works",
  },
  {
    slug: "storm-damage",
    href: "/storm-damage",
    name: "Storm & hail damage",
    h1: "Storm & hail damage repair and insurance claim help in Alabama",
    summary:
      "Hail bruising and wind-creased shingles are hard to see from the ground. We inspect for free, photograph every finding, and if it is worth a claim we document it and meet your adjuster on the roof. You keep control of the claim, as Alabama law requires.",
    metaTitle: "Storm & Hail Damage Roofing and Claim Help in Alabama",
    metaDescription:
      "Free storm and hail damage inspections in Alabama with photo documentation for your claim. We meet your adjuster on the roof. Call (334) 318-7255.",
    image: "svc-insurance-photo2",
    serviceType: "Storm Damage Roof Repair",
    cta: "See how storm damage repair works",
  },
  {
    slug: "metal-roofing",
    href: "/metal-roofing",
    name: "Metal roofing",
    h1: "Metal roofing in Alabama, explained straight",
    summary:
      "Standing seam and exposed-fastener systems installed to spec. We install shingles too, so the recommendation you get is based on your roof and your budget, not on what we happen to sell.",
    metaTitle: "Metal Roofing in Alabama | Metal vs. Shingles",
    metaDescription:
      "Thinking about a metal roof in Alabama? We install metal and architectural shingles, so you get an honest comparison of cost, lifespan, heat, hail and resale.",
    image: "proj-gray-hip-metal-breezeway-topdown",
    serviceType: "Metal Roofing",
    cta: "Compare metal and shingles",
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** Supporting pages that are not services but sit beside them in navigation. */
export const guides = {
  repairOrReplace: {
    href: "/repair-or-replace",
    name: "Repair or replace?",
    summary:
      "How we decide between a repair and a replacement, what each path costs in Alabama, and our promise that the cheaper fix wins when it will do the job.",
  },
  financing: {
    href: "/financing",
    name: "Financing",
    summary:
      "Payment plans for a range of credit situations, explained in plain terms during your free estimate. An option, not a requirement.",
  },
  freeInspection: {
    href: "/free-inspection",
    name: "Free inspection",
    summary: "A full roof inspection with photos of every finding and a written estimate. No charge, no obligation.",
  },
} as const;

/** Options offered in the inspection request form. */
export const serviceOptions = [
  "Roof replacement",
  "Roof repair",
  "Storm or hail damage / insurance claim",
  "Metal roofing",
  "Free inspection",
  "Not sure yet",
] as const;
export type ServiceOption = (typeof serviceOptions)[number];
