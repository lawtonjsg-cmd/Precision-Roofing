import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/data/projects";

/**
 * Project pages stream, so a `notFound()` inside the page would answer with a 200 and
 * a noindex "soft 404". Checking the slug here, before the response starts, lets an
 * unknown project return a real 404 status for crawlers and analytics.
 */
const projectSlugs = new Set(projects.map((p) => p.slug));

export const config = {
  matcher: "/projects/:slug",
};

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  if (!projectSlugs.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}
