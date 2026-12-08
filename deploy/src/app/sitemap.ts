import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { serviceAreas } from "@/data/service-areas";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/site";

/** Date of the last content change. Update it when pages change materially. */
const lastModified = new Date("2026-12-07");

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Entry[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/free-inspection", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services", priority: 0.8, changeFrequency: "monthly" },
    ...services.map((s) => ({ path: s.href, priority: 0.9, changeFrequency: "monthly" as const })),
    { path: "/repair-or-replace", priority: 0.7, changeFrequency: "monthly" },
    { path: "/financing", priority: 0.7, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.8, changeFrequency: "weekly" },
    ...projects.map((p) => ({ path: `/projects/${p.slug}`, priority: 0.6, changeFrequency: "monthly" as const })),
    { path: "/service-area", priority: 0.7, changeFrequency: "monthly" },
    ...serviceAreas.map((a) => ({ path: a.href, priority: 0.8, changeFrequency: "monthly" as const })),
    { path: "/about", priority: 0.6, changeFrequency: "monthly" },
    { path: "/reviews", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
    { path: "/join-our-team", priority: 0.3, changeFrequency: "yearly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ];
  return entries.map((e) => ({ url: absoluteUrl(e.path), lastModified, changeFrequency: e.changeFrequency, priority: e.priority }));
}
