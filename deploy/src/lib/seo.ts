import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { business } from "@/data/business";
import { serviceAreas } from "@/data/service-areas";
import { services, type Service } from "@/data/services";
import type { Project } from "@/data/projects";
import type { Faq } from "@/data/faqs";
import { absoluteUrl, isProduction, siteUrl } from "./site";
import { photo } from "@/media";

type PageMeta = {
  title: string;
  description: string;
  /** Route path starting with "/". */
  path: string;
  image?: StaticImageData | string;
  imageAlt?: string;
  type?: "website" | "article";
  noindex?: boolean;
};

/** Per-page metadata with canonical, Open Graph and Twitter tags. Titles stay under 60 characters. */
export function pageMetadata({ title, description, path, image, imageAlt, type = "website", noindex }: PageMeta): Metadata {
  const url = absoluteUrl(path);
  const img = image
    ? typeof image === "string"
      ? { url: image, alt: imageAlt ?? title }
      : { url: image.src, width: image.width, height: image.height, alt: imageAlt ?? title }
    : { url: "/brand/og-default.jpg", width: 1200, height: 630, alt: "Drone view of a completed FORTIFIED roof replacement in Fairhope, Alabama, by Precision Roofing Alabama" };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      locale: "en_US",
      type,
      images: [img],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img.url],
    },
    robots: noindex || !isProduction ? { index: false, follow: false } : { index: true, follow: true },
  };
}

const orgId = `${siteUrl}/#organization`;
const webSiteId = `${siteUrl}/#website`;
/** The `@id` of a Service node, so the OfferCatalog, the service page and the city pages all name the same thing. */
export const serviceId = (path: string) => `${absoluteUrl(path)}#service`;

/** Services beyond the four in src/data/services.ts that have their own page (added 9 December 2026). */
const extraOffers = [
  { name: "Commercial & church roofing", serviceType: "Commercial Roofing", path: "/commercial-roofing" },
  { name: "Emergency roof repair", serviceType: "Emergency Roof Repair", path: "/emergency-roof-repair" },
  { name: "FORTIFIED Roof replacement", serviceType: "FORTIFIED Roof Installation", path: "/fortified-roof-alabama" },
];

/** schema.org WebSite for the whole site; every WebPage node points at it. */
export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": webSiteId,
    url: siteUrl,
    name: business.name,
    inLanguage: "en-US",
    publisher: { "@id": orgId },
  };
}

/** schema.org WebPage (or a subtype) for one route, part of the WebSite and about the business. */
export function webPageJsonLd({ path, name, description, type = "WebPage", image }: { path: string; name: string; description: string; type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage"; image?: string }) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": webSiteId },
    about: { "@id": orgId },
    ...(image ? { primaryImageOfPage: { "@type": "ImageObject", contentUrl: image, url: image } } : {}),
  };
}

/** A Service node for a page that is not one of the four core services: a topic page, a service in one metro, a town. */
export function serviceNodeJsonLd({ path, name, serviceType, description, areaServed, parent }: { path: string; name: string; serviceType: string; description: string; areaServed?: unknown; parent?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(path),
    name,
    serviceType,
    description,
    url: absoluteUrl(path),
    provider: { "@id": orgId },
    areaServed: areaServed ?? { "@type": "State", name: "Alabama" },
    ...(parent ? { isRelatedTo: { "@id": parent } } : {}),
  };
}

/** schema.org RoofingContractor for the whole site. Facts come from src/data/business.ts only. */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    "@id": orgId,
    name: business.name,
    legalName: business.legalName,
    slogan: business.tagline,
    url: siteUrl,
    logo: absoluteUrl("/brand/favicon-512.png"),
    image: absoluteUrl(photo("proj-fairhope-fortified-tamko-desert-sand").src.src),
    telephone: business.phone.e164,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    areaServed: [
      { "@type": "State", name: "Alabama" },
      ...serviceAreas.map((a) => ({ "@type": "City", name: `${a.name}, AL` })),
    ],
    openingHoursSpecification: business.openingHoursSpecification,
    identifier: {
      "@type": "PropertyValue",
      name: business.license.label,
      value: business.license.number,
    },
    founder: business.owners.map((o) => ({ "@type": "Person", name: o.name, jobTitle: o.role })),
    knowsAbout: ["Roof replacement", "Roof repair", "Storm damage", "Hail damage", "Insurance claim documentation", "Metal roofing", "FORTIFIED Roof"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Roofing services",
      itemListElement: [
        ...services.map((s) => ({ name: s.name, serviceType: s.serviceType, path: s.href })),
        ...extraOffers,
      ].map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", "@id": serviceId(s.path), name: s.name, serviceType: s.serviceType, url: absoluteUrl(s.path) },
      })),
    },
    sameAs: Object.values(business.social),
    priceRange: "$$",
    // No aggregateRating or review here: Google treats ratings a business
    // publishes about itself as self-serving and never shows them, and marking
    // them up anyway is a structured-data violation. The reviews stay on the
    // page as text and the rating links to Google's own listing (removed
    // 6 December 2026).
  };
}

export function serviceJsonLd(service: Service, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(path),
    name: service.name,
    serviceType: service.serviceType,
    description: service.summary,
    url: absoluteUrl(path),
    provider: { "@id": orgId },
    areaServed: { "@type": "State", name: "Alabama" },
  };
}

/** schema.org ItemList of linked pages, for an index such as the Work page. */
export function itemListJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: absoluteUrl(it.path),
    })),
  };
}

/** schema.org AboutPage for the About route, pointing at the organization the whole site describes. */
export function aboutPageJsonLd({ path, name, description }: { path: string; name: string; description: string }) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": webSiteId },
    about: { "@id": orgId },
    mainEntity: { "@id": orgId },
  };
}

/** schema.org ContactPage: the page is about, and its main entity is, the business. */
export function contactPageJsonLd({ path, name, description }: { path: string; name: string; description: string }) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": webSiteId },
    about: { "@id": orgId },
    mainEntity: { "@id": orgId },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/**
 * Search title for a project page: the town, the service and the word
 * "Project", so the eight case studies stop competing with the service-by-city
 * pages for "roof replacement <town> al" (9 December 2026). Under 60
 * characters. A project's own `metaTitle` wins.
 */
export function projectMetaTitle(project: Project) {
  const service = project.service.replace(/\b[a-z]/g, (c) => c.toUpperCase());
  return project.metaTitle ?? `${project.city}, AL ${service} Project | Precision Roofing`;
}

/** schema.org CreativeWork for a finished roof: the title, the summary, every published photograph, the town and the service it illustrates. */
export function projectJsonLd(project: Project, images: { url: string; caption: string }[]) {
  const url = absoluteUrl(`/projects/${project.slug}`);
  const material = [project.manufacturer, project.shingleLine, project.color].filter(Boolean).join(" ");
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    name: project.title,
    headline: project.title,
    description: project.summary,
    url,
    image: images.map((i) => ({ "@type": "ImageObject", contentUrl: i.url, url: i.url, caption: i.caption })),
    inLanguage: "en-US",
    isPartOf: { "@id": webSiteId },
    creator: { "@id": orgId },
    about: { "@type": "Service", serviceType: project.service, provider: { "@id": orgId } },
    locationCreated: {
      "@type": "Place",
      name: `${project.city}, Alabama`,
      address: { "@type": "PostalAddress", addressLocality: project.city, addressRegion: "AL", addressCountry: "US" },
    },
    ...(material ? { material } : {}),
    keywords: [project.service, `${project.city}, AL`, project.manufacturer, project.color, ...(project.certifications ?? [])].filter(Boolean).join(", "),
  };
}
