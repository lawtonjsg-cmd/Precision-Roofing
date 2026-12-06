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
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, serviceType: s.serviceType, url: absoluteUrl(s.href) },
      })),
    },
    sameAs: [business.social.facebook, business.social.instagram, business.social.bbb],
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
    isPartOf: { "@type": "WebSite", url: siteUrl, name: business.name },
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
    isPartOf: { "@type": "WebSite", url: siteUrl, name: business.name },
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

/** Search title for a project page: the service and the town first, the brand last, under 60 characters. A project's own `metaTitle` wins. */
export function projectMetaTitle(project: Project) {
  const service = project.service.replace(/\b[a-z]/g, (c) => c.toUpperCase());
  return project.metaTitle ?? `${service} in ${project.city}, AL | Precision Roofing`;
}

/** schema.org CreativeWork for a finished roof: the title, the summary, every published photograph, the town and the service it illustrates. */
export function projectJsonLd(project: Project, images: string[]) {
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
    image: images,
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", url: siteUrl, name: business.name },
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
