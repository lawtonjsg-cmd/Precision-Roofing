import type { Metadata } from "next";
import { business } from "@/data/business";
import { pageMetadata } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/site/page/legal";

/**
 * DRAFT for the company's review. It describes what this site actually does
 * with visitor data (see src/app/api/lead/route.ts and
 * src/components/site/tracking.tsx). Have it reviewed before launch.
 */

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Precision Roofing Alabama",
  description: "How Precision Roofing Alabama collects, uses and protects the information you share through this website.",
  path: "/privacy-policy",
});

const sections: LegalSection[] = [
  {
    title: "What we collect",
    paragraphs: [
      "When you request an inspection, send a message or send your details through the Join our team page on this site, we collect what you type into the form: your name, phone number, email address, the property address, the service you are asking about, and any details you add. We use it to call or email you back, schedule the inspection, prepare your estimate, or follow up about working with us.",
      "If you call us from a link on the site, your phone carrier connects the call as usual. We do not record calls through the website.",
    ],
  },
  {
    title: "How your request reaches us",
    paragraphs: [
      "Form submissions are delivered to our business inbox by an email delivery service acting on our behalf. The service transmits your message and keeps a delivery log; it does not use your information for its own purposes.",
    ],
  },
  {
    title: "Analytics and advertising measurement",
    paragraphs: [
      "This site uses privacy-focused web analytics from our hosting provider to count page views and understand which pages are useful. It does not use cookies and does not identify you.",
      "On the live site we also use Google Ads conversion tracking and the Meta (Facebook) Pixel to measure whether our advertising leads to inspection requests and calls. These tools may set cookies and share your page visits on this site with Google and Meta under their own privacy policies. You can limit this through your browser's cookie settings, Google's ad settings and Meta's ad preferences.",
    ],
  },
  {
    title: "What we do not do",
    paragraphs: ["We do not sell your information. We do not share it with other contractors or marketers. We share it only with the service providers that deliver your message to us, with your insurer or adjuster when you ask us to, and when the law requires."],
  },
  {
    title: "How long we keep it",
    paragraphs: ["We keep inspection requests and the records of any work we do for you for as long as we need them to serve you, honor warranties and meet our legal and tax obligations. You can ask us to delete your contact information at any time."],
  },
  {
    title: "Security",
    paragraphs: ["The site is served over an encrypted connection, and form submissions are validated and delivered over encrypted connections. No method of transmission over the internet is completely secure, so please call rather than use the form for anything you consider sensitive."],
  },
  {
    title: "Children",
    paragraphs: ["This site is for homeowners and property owners. We do not knowingly collect information from anyone under 18."],
  },
  {
    title: "Your choices",
    paragraphs: ["You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Email or call us using the details below."],
  },
  {
    title: "Changes to this policy",
    paragraphs: ["If we change how we handle your information, we will update this page and the date at the top."],
  },
  {
    title: "Contact",
    paragraphs: [`${business.legalName}, ${business.address.locality}, ${business.address.regionLong} ${business.address.postalCode}. Email ${business.email} or call ${business.phone.display}.`],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      name="Privacy policy"
      path="/privacy-policy"
      title="Privacy policy"
      updated="December 2026"
      intro="We collect only what we need to call you back about your roof. This page explains what that is, how we use it, and the measurement tools the site runs."
      sections={sections}
    />
  );
}
