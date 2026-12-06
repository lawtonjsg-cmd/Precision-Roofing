import type { Metadata } from "next";
import { business } from "@/data/business";
import type { Faq } from "@/data/faqs";
import type { Step } from "@/data/process";
import { photo } from "@/media";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { ContactPanel } from "@/components/site/sections/contact-panel";
import { ProcessStepper } from "@/components/site/sections/process-stepper";
import { FaqSection } from "@/components/site/sections/faq-section";

/** Social share image only. The page itself opens without a photograph, at the owner's request. */
const img = photo("proj-big-hiproof-crew");

export const metadata: Metadata = pageMetadata({
  title: "Free Roof Inspection in Alabama | Precision Roofing",
  description: `Request a free, no-obligation roof inspection anywhere in Alabama. Photos of every finding and a written estimate. Call ${business.phone.display}.`,
  path: "/free-inspection",
  image: img.src,
  imageAlt: img.alt,
});

/** What every free inspection includes, read one item at a time in the pinned stepper. */
const includes: Step[] = [
  { title: "The whole roof, not just the spot", text: "Shingles, flashing, valleys, pipe boots, vents and gutters. Roofs that fail early usually fail at a detail, so we look at all of them." },
  { title: "A photo of every finding", text: "You see what we see. If there is hail bruising on the back slope or a cracked boot behind the chimney, you get the picture, not just our word." },
  { title: "A written, itemized estimate", text: "The scope and the price in writing, with shingle and color options and financing explained. The number we quote is the number you pay unless hidden damage turns up, and then we photograph that too." },
  { title: "An honest recommendation", text: "If a repair will do, that is the quote. If the roof has a few good years left, we say so and you call us when it is time. No pressure to decide in the driveway." },
];

const faqs: Faq[] = [
  { q: "Is it really free?", a: "Yes, completely free and with no obligation. There is no charge whether you hire us or not, and nobody is going to call you six times afterward." },
  { q: "How soon can you come out?", a: "Usually within a few days anywhere we work, and sooner after a storm. Active leaks go to the front of the line: call and we will move you up." },
  { q: "Do I need to be home?", a: "It helps, so we can walk you through what we found and photograph anything inside the house, but it is not required. We can inspect the roof and go over the photos with you by phone." },
  {
    q: "What if I already have another quote?",
    a: "Bring it. Second opinions are a large part of what we do, especially after a storm chaser's verdict or a denied claim. We will tell you plainly whether the first opinion holds up, with photos to back it up either way.",
  },
];

export default function FreeInspectionPage() {
  return (
    <>
      <ContactPanel as="h1" rule={false} title="Get in touch for a free roof inspection." secondary={{ label: "Send us a message", href: "#message" }} />

      <div className="theme-navy rule-top bg-navy" />
      <ProcessStepper id="includes-title" eyebrow="What is included" title="What the free inspection includes" steps={includes} noun="item" listLabel="What is included" />

      <div className="theme-navy rule-top bg-navy" />
      <FaqSection items={faqs} tone="navy" eyebrow="FAQ" title="Questions about the free inspection." />

      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
