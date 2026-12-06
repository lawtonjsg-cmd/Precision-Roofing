import type { Metadata } from "next";
import { business } from "@/data/business";
import { pageMetadata } from "@/lib/seo";
import { LegalPage, type LegalSection } from "@/components/site/page/legal";

/** DRAFT for the company's review before launch. */

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use | Precision Roofing Alabama",
  description: "The terms that apply to using the Precision Roofing Alabama website.",
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    title: "Using this site",
    paragraphs: [`This website is published by ${business.legalName}. By using it you agree to these terms. If you do not agree, please do not use the site.`],
  },
  {
    title: "Information, not advice",
    paragraphs: [
      "The pages on this site describe our services and explain how roofing, storm damage and insurance claims generally work in Alabama. They are general information, not an estimate, a warranty or legal or insurance advice for your situation. Every recommendation we make comes from an inspection of your actual roof and is given to you in writing.",
      "Insurance claims belong to the policyholder. Nothing on this site is a promise that a claim will be approved or paid; your insurer decides that under your policy.",
    ],
  },
  {
    title: "Accuracy",
    paragraphs: ["We work to keep the site accurate and current, but details such as service areas, hours and product availability can change. Call us to confirm anything you are relying on."],
  },
  {
    title: "Photographs and content",
    paragraphs: ["The photographs, video, text and logo on this site belong to Precision Roofing Alabama LLC or are used with permission. You may not copy or reuse them without our written consent. Manufacturer names and logos belong to their owners."],
  },
  {
    title: "Links to other sites",
    paragraphs: ["Links to Google, the Better Business Bureau, social networks and other sites are provided for convenience. We are not responsible for their content or their handling of your information."],
  },
  {
    title: "Limitation of liability",
    paragraphs: ["To the extent permitted by law, we are not liable for any loss arising from your use of this site or reliance on its content. Our obligations for roofing work are set out in the written estimate and contract for that work."],
  },
  {
    title: "Governing law",
    paragraphs: ["These terms are governed by the laws of the State of Alabama."],
  },
  {
    title: "Contact",
    paragraphs: [`Questions about these terms: ${business.email} or ${business.phone.display}.`],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      name="Terms of use"
      path="/terms"
      title="Terms of use"
      updated="December 2026"
      intro="Short and plain: what you can expect from this site, and what we ask of you when you use it."
      sections={sections}
    />
  );
}
