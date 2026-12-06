/**
 * Business facts for Precision Roofing Alabama.
 * Every value here was published by the company on its current site
 * (www.precisionroofingalabama.com, crawled 2026-12-04) unless noted.
 * Nothing in this file is invented. Change it here and it changes everywhere.
 */

export const business = {
  name: "Precision Roofing Alabama",
  legalName: "Precision Roofing Alabama LLC",
  tagline: "Built with Precision. Protected for Years.",
  siteUrl: "https://www.precisionroofingalabama.com",
  phone: {
    display: "(334) 318-7255",
    e164: "+13343187255",
    href: "tel:+13343187255",
  },
  email: "contact.precisionral@gmail.com",
  address: {
    // No street address is published. Only locality, region and ZIP appear in the
    // company's own structured data.
    locality: "Opelika",
    region: "AL",
    regionLong: "Alabama",
    postalCode: "36804",
    country: "US",
  },
  license: {
    label: "Alabama Home Builder License",
    number: "HB # 41012",
    short: "HB #41012",
  },
  insured: "Licensed and insured, with liability and workers' compensation coverage",
  certifications: ["CertainTeed certified contractor"],
  hours: [
    { days: "Monday to Saturday", hours: "8 AM to 6 PM" },
    { days: "Sunday", hours: "By appointment" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  owners: [
    { name: "Cary Dean", role: "Co-Owner" },
    { name: "Will Thornton", role: "Co-Owner" },
  ],
  rating: {
    // As shown on the Google knowledge panel on 5 December 2026. One of the
    // 18 reviews is not quoted on the site (it was not in the owner's list).
    value: 4.8,
    count: 18,
    asOf: "December 2026",
    // Only a share.google short link is published; the direct Google Business
    // Profile URL is not known. Replace when the company supplies it.
    url: "https://share.google/7FlI95mMN9bzrb3Mh",
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61584185714824",
    instagram: "https://www.instagram.com/precisionroofingal",
    bbb: "https://www.bbb.org/us/al/opelika/profile/roofing-contractors/precision-roofing-alabama-llc-0743-91828673",
  },
  serviceAreaSummary:
    "Montgomery, Birmingham, Huntsville, Auburn and Opelika, Baldwin County and the entire State of Alabama",
  /** Tracking IDs preserved from the current site. Loaded only in production. */
  tracking: {
    googleAdsId: "AW-18112449753",
    conversionLabels: {
      lead: "ctJ0CJn0lMkcENmZ2LxD",
      call: "5C6_CJz0lMkcENmZ2LxD",
    },
    metaPixelId: "211975683284360",
  },
} as const;

export type Business = typeof business;
