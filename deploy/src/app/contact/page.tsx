import type { Metadata } from "next";
import { business } from "@/data/business";
import type { Faq } from "@/data/faqs";
import type { Step } from "@/data/process";
import { contactPageJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { ContactPanel } from "@/components/site/sections/contact-panel";
import { ProcessStepper } from "@/components/site/sections/process-stepper";
import { FaqSection } from "@/components/site/sections/faq-section";

const title = "Contact Precision Roofing Alabama | Free Roof Inspections";
const description = `Call ${business.phone.display} or send a message for a free, no-obligation roof inspection anywhere in Alabama. Based in Opelika. A real person calls you back.`;

export const metadata: Metadata = pageMetadata({ title, description, path: "/contact" });

/** What follows a call or a message, in order. Read one step at a time in the pinned stepper. */
const steps: Step[] = [
  { title: "We call you back", text: "A real person gets back to you. If you have water coming in, call us directly and we move you to the front of the line." },
  { title: "Free roof inspection", text: "We come out at a time that works for you and look over the entire roof, not just the spot that is bothering you. Every finding gets photographed." },
  { title: "Honest recommendation", text: "You get a written estimate and a straight answer. If a repair will fix it, we say so. If it is time for a replacement, we show you why with the photos in hand." },
  { title: "You decide, not us", text: "No high-pressure close, no today-only pricing. Take the estimate, sit with it, get another quote if you want one. We will be here when you are ready." },
];

const faqs: Faq[] = [
  {
    q: "How fast will someone get back to me?",
    a: `A real person calls you back about every form submission and email. Active leaks and storm damage go to the front of the line, so call ${business.phone.display} directly if water is getting into your home right now.`,
  },
  {
    q: "Is the roof inspection really free?",
    a: "Yes, completely free and with no obligation, including after a storm. We inspect the roof, photograph what we find, and hand you a written estimate along with the photo documentation you would need for a claim. There is no charge whether you hire us or not, and no one is going to call you six times afterward.",
  },
  {
    q: "What information should I have ready?",
    a: "Your address, roughly how old the roof is if you know, what you are seeing inside or outside the house, and whether a recent storm came through. If you have already filed an insurance claim, have your claim number handy. None of this is required; it just helps us help you faster.",
  },
  {
    q: "Are you licensed and insured in Alabama?",
    a: `We are. ${business.legalName} carries Alabama Home Builder license ${business.license.number} and liability and workers' compensation coverage, and we are a CertainTeed certified contractor. We are glad to provide proof of insurance before any work begins.`,
  },
];

export default function ContactPage() {
  return (
    <>
      <ContactPanel as="h1" rule={false} />

      <div className="theme-navy rule-top bg-navy" />
      <ProcessStepper id="after-title" eyebrow="What happens next" title="What happens after you reach out" steps={steps} listLabel="What happens next" />

      <div className="theme-navy rule-top bg-navy" />
      <FaqSection items={faqs} tone="navy" eyebrow="FAQ" title="Questions homeowners ask before they call." />

      <JsonLd data={contactPageJsonLd({ path: "/contact", name: title, description })} />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
