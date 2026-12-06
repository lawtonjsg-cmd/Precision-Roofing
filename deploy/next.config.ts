import type { NextConfig } from "next";

/** Routes that existed on the previous static site; `/page.html` forms redirect to the clean URL. */
const legacyRoutes = [
  "about",
  "financing",
  "roof-replacements",
  "roof-repairs",
  "storm-damage",
  "repair-or-replace",
  "metal-roofing",
  "montgomery",
  "birmingham",
  "huntsville",
  "auburn-opelika",
  "baldwin-county",
  "service-area",
  "contact",
];

const securityHeaders = [
  // Preserved from the previous site's vercel.json.
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Added.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    qualities: [60, 75, 85],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // The old project page is replaced by the project index; each old case study has its own URL now.
      { source: "/project-spotlight", destination: "/projects", permanent: true },
      { source: "/project-spotlight.html", destination: "/projects", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      // Insurance claim help was folded into the storm and hail damage page.
      { source: "/insurance-claims", destination: "/storm-damage", permanent: true },
      { source: "/insurance-claims.html", destination: "/storm-damage", permanent: true },
      ...legacyRoutes.map((slug) => ({
        source: `/${slug}.html`,
        destination: `/${slug}`,
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/video/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
