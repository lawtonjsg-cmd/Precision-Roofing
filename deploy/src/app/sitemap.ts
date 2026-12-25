import type { MetadataRoute } from "next";
import { cityPages } from "@/data/city-pages";
import { projects } from "@/data/projects";
import { serviceAreas } from "@/data/service-areas";
import { services } from "@/data/services";
import { topicPages } from "@/data/topic-pages";
import { absoluteUrl } from "@/lib/site";

/**
 * Last content change per page group. Cache Components forbids reading the
 * clock at request time, so the dates are literals: update the one for a group
 * when its pages change materially.
 */
const launched = new Date("2026-12-07");
/** 9 December 2026: the SEO rebuild (new topic, city and town pages; retitled home, metros, storm page, about and projects). */
const rebuilt = new Date("2026-12-09");

/** 24 December 2026: project pages rendered into the first HTML; inspection, emergency, FORTIFIED and commercial pages linked from every metro and city page; the inspection page names where it covers. */
const linked = new Date("2026-12-24");

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly"; lastModified: Date };

export default function sitemap(): MetadataRoute.Sitemap {
  const monthly = "monthly" as const;
  const entries: Entry[] = [
    { path: "/", priority: 1, changeFrequency: "weekly", lastModified: rebuilt },
    { path: "/free-inspection", priority: 0.9, changeFrequency: monthly, lastModified: linked },
    { path: "/services", priority: 0.8, changeFrequency: monthly, lastModified: rebuilt },
    ...services.map((s) => ({ path: s.href, priority: 0.9, changeFrequency: monthly, lastModified: rebuilt })),
    ...Object.values(topicPages).map((p) => ({ path: p.path, priority: 0.8, changeFrequency: monthly, lastModified: rebuilt })),
    { path: "/faq", priority: 0.7, changeFrequency: monthly, lastModified: rebuilt },
    { path: "/repair-or-replace", priority: 0.7, changeFrequency: monthly, lastModified: launched },
    { path: "/financing", priority: 0.7, changeFrequency: monthly, lastModified: launched },
    { path: "/projects", priority: 0.8, changeFrequency: "weekly", lastModified: launched },
    ...projects.map((p) => ({ path: `/projects/${p.slug}`, priority: 0.6, changeFrequency: monthly, lastModified: linked })),
    { path: "/service-area", priority: 0.7, changeFrequency: monthly, lastModified: launched },
    ...serviceAreas.map((a) => ({ path: a.href, priority: 0.8, changeFrequency: monthly, lastModified: linked })),
    ...cityPages.map((p) => ({ path: `/${p.slug}`, priority: p.kind === "town" ? 0.6 : 0.7, changeFrequency: monthly, lastModified: linked })),
    { path: "/about", priority: 0.6, changeFrequency: monthly, lastModified: rebuilt },
    { path: "/reviews", priority: 0.6, changeFrequency: monthly, lastModified: launched },
    { path: "/contact", priority: 0.7, changeFrequency: monthly, lastModified: launched },
    { path: "/join-our-team", priority: 0.3, changeFrequency: "yearly", lastModified: launched },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly", lastModified: launched },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly", lastModified: launched },
  ];
  return entries.map((e) => ({ url: absoluteUrl(e.path), lastModified: e.lastModified, changeFrequency: e.changeFrequency, priority: e.priority }));
}
