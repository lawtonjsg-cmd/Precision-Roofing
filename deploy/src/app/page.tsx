import type { Metadata } from "next";
import { Hero } from "@/components/site/hero";
import { FeaturedProject } from "@/components/site/sections/featured-project";
import { ProcessStepper } from "@/components/site/sections/process-stepper";
import { ServicesRail } from "@/components/site/sections/services-rail";
import { ReviewsSection } from "@/components/site/sections/reviews-section";
import { AreasStepper } from "@/components/site/sections/areas-stepper";
import { FaqSection } from "@/components/site/sections/faq-section";
import { ClosingInvite } from "@/components/site/sections/closing-invite";
import { JsonLd } from "@/components/site/json-ld";
import { homeFaqs } from "@/data/faqs";
import { business } from "@/data/business";
import { brand } from "@/media";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

const title = business.name + " | Roofing Contractor, Opelika AL";
const meta = pageMetadata({
  title,
  description: "Licensed, insured, CertainTeed certified roofing across Alabama: roof replacement, repair, storm and hail damage and claim documentation. Free inspections.",
  path: "/",
  image: brand.heroPoster.src,
  imageAlt: brand.heroPoster.alt,
});

export const metadata: Metadata = { ...meta, title: { absolute: title } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProcessStepper />
      <ServicesRail />
      <FeaturedProject />
      <ReviewsSection ground="navy" limit={4} />
      <AreasStepper />
      <FaqSection items={homeFaqs} tone="navy" eyebrow="FAQ" title="Straight answers to the roofing questions we hear most." />
      <ClosingInvite />
      <JsonLd data={faqJsonLd(homeFaqs)} />
    </>
  );
}
