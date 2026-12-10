import { NextResponse, type NextRequest } from "next/server";
import { cityPages } from "@/data/city-pages";
import { projects } from "@/data/projects";

/**
 * Project pages and the service-by-city pages (src/app/[slug]) stream, so a
 * `notFound()` inside the page would answer with a 200 and a noindex "soft
 * 404". Checking the slug here, before the response starts, lets an unknown
 * project or an unknown top-level path return a real 404 status for crawlers
 * and analytics.
 *
 * `staticRoutes` lists every top-level route folder in src/app; add a new
 * folder here when you create one, or the proxy will 404 it.
 */
const projectSlugs = new Set(projects.map((p) => p.slug));
const citySlugs = new Set(cityPages.map((p) => p.slug));
const staticRoutes = new Set([
  "about",
  "auburn-opelika",
  "baldwin-county",
  "birmingham",
  "commercial-roofing",
  "contact",
  "emergency-roof-repair",
  "faq",
  "financing",
  "fortified-roof-alabama",
  "free-inspection",
  "huntsville",
  "insurance-claims",
  "join-our-team",
  "metal-roofing",
  "montgomery",
  "privacy-policy",
  "projects",
  "repair-or-replace",
  "reviews",
  "roof-cost-alabama",
  "roof-repairs",
  "roof-replacements",
  "service-area",
  "services",
  "storm-damage",
  "terms",
]);

export const config = {
  matcher: ["/projects/:slug", "/:slug"],
};

export function proxy(request: NextRequest) {
  const parts = request.nextUrl.pathname.split("/");
  const notFound = () => NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });

  if (parts[1] === "projects" && parts.length === 3) {
    return projectSlugs.has(decodeURIComponent(parts[2] ?? "")) ? NextResponse.next() : notFound();
  }
  if (parts.length === 2) {
    const slug = decodeURIComponent(parts[1] ?? "");
    // Files (sitemap.xml, robots.txt, llms.txt, favicon.ico) and the dev previews pass through.
    if (slug === "" || slug.includes(".") || slug === "dev" || slug === "api") return NextResponse.next();
    return staticRoutes.has(slug) || citySlugs.has(slug) ? NextResponse.next() : notFound();
  }
  return NextResponse.next();
}
