import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { business } from "@/data/business";
import { isProduction, siteUrl } from "@/lib/site";
import { localBusinessJsonLd, webSiteJsonLd } from "@/lib/seo";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { Tracking } from "@/components/site/tracking";
import { JsonLd } from "@/components/site/json-ld";
import "./globals.css";

/**
 * Fonts are self-hosted (latin subsets from Google Fonts, SIL Open Font
 * License) so the build never depends on fonts.googleapis.com.
 * Source Serif 4 (variable: weight 200 to 900 with an optical-size axis, so
 * it holds up at 60px and at 13px) carries the headlines; Plus Jakarta Sans
 * (variable, weight 200 to 800) carries labels, body, forms and navigation.
 */
const serif = localFont({
  src: [
    { path: "../fonts/source-serif-4-latin.woff2", weight: "200 900", style: "normal" },
    { path: "../fonts/source-serif-4-italic-latin.woff2", weight: "200 900", style: "italic" },
  ],
  display: "swap",
  variable: "--font-serif",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const sans = localFont({
  src: [
    { path: "../fonts/plus-jakarta-sans-latin.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/plus-jakarta-sans-italic-latin.woff2", weight: "200 800", style: "italic" },
  ],
  display: "swap",
  variable: "--font-sans-ui",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: business.name + " | Roof Replacement, Repair and Storm Damage",
    template: "%s | " + business.name,
  },
  description: "Licensed, insured, CertainTeed certified roofing across Alabama: roof replacement, repair, storm and hail damage and claim documentation. Free inspections.",
  applicationName: business.name,
  authors: [{ name: business.legalName }],
  creator: business.legalName,
  icons: {
    icon: [
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    siteName: business.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/brand/og-default.jpg", width: 1200, height: 630, alt: "Drone view of a completed FORTIFIED roof replacement in Fairhope, Alabama, by Precision Roofing Alabama" }],
  },
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
  verification: { google: "178ddfd16caa577f" },
};

export const viewport: Viewport = {
  themeColor: "#112840",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={serif.variable + " " + sans.variable + " h-full antialiased"}>
      <body className="flex min-h-full flex-col pb-14 md:pb-0">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <JsonLd data={localBusinessJsonLd()} />
        <JsonLd data={webSiteJsonLd()} />
        <Analytics />
        <Tracking />
      </body>
    </html>
  );
}
