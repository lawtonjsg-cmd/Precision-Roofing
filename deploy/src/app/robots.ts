import type { MetadataRoute } from "next";
import { absoluteUrl, isProduction } from "@/lib/site";

/** Only the production deployment may be indexed. Previews and local dev disallow everything. */
export default function robots(): MetadataRoute.Robots {
  if (!isProduction) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dev/"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
