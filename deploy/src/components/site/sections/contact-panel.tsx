import type { ComponentType, ReactNode } from "react";
import { Clock, Mail, Phone } from "lucide-react";
import { business } from "@/data/business";
import { cn } from "@/lib/utils";
import { ButtonLink, CallLink } from "@/components/site/cta";
import { Reveal } from "@/components/site/reveal";
import { InspectionForm } from "@/components/site/form/inspection-form";

const label = "font-sans text-small font-medium tracking-[0.04em] text-khaki";

/** One way to reach the company: a khaki icon, a small label and the value. Shared with the Join our team page. */
export function ContactRow({ icon: Icon, term, children }: { icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>; term: string; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <Icon className="mt-1 size-5 shrink-0 text-khaki" aria-hidden="true" />
      <div>
        <p className="text-caption text-khaki">{term}</p>
        <div className="mt-0.5 text-body font-medium text-on-navy">{children}</div>
      </div>
    </li>
  );
}

/**
 * The previous site's contact section in the new theme: "Get in touch." over
 * phone, email and hours with khaki icons, a call button and a second action,
 * and the five-field form in a lighter navy card beside them. The Contact
 * and Free Inspection pages both open on it, so the heading is their H1; the
 * Free Inspection page passes its own `title` so the two H1s differ.
 */
export function ContactPanel({
  id = "reach-title",
  eyebrow = "Reach us",
  as: Tag = "h2",
  title = "Get in touch.",
  rule = true,
  secondary = { label: "Request a free inspection", href: "/free-inspection" },
}: {
  id?: string;
  eyebrow?: string;
  /** Heading level: h1 when the section opens the page. */
  as?: "h1" | "h2";
  title?: string;
  /** Khaki hairline above the section. Off when nothing sits above it. */
  rule?: boolean;
  /** The button beside the call button. Pass null for none. */
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section aria-labelledby={id} className="theme-navy bg-navy">
      <div className={cn("container-site section-y grid gap-y-12 lg:grid-cols-12 lg:gap-x-12 xl:gap-x-24", rule && "rule-top")}>
        <Reveal className="lg:col-span-5">
          <p className={label}>{eyebrow}</p>
          <Tag id={id} className="mt-3 max-w-md font-display text-h2 text-on-navy">
            {title}
          </Tag>
          <ul className="mt-8 grid gap-6">
            <ContactRow icon={Phone} term="Phone">
              <a href={business.phone.href} className="tabular inline-flex min-h-11 items-center no-underline hover:underline hover:decoration-khaki/60 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki">
                {business.phone.display}
              </a>
            </ContactRow>
            <ContactRow icon={Mail} term="Email">
              <a href={`mailto:${business.email}`} className="inline-flex min-h-11 items-center no-underline [overflow-wrap:anywhere] hover:underline hover:decoration-khaki/60 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki">
                {business.email}
              </a>
            </ContactRow>
            <ContactRow icon={Clock} term="Hours">
              {business.hours.map((h) => (
                <span key={h.days} className="block">
                  {h.days}: {h.hours}
                </span>
              ))}
            </ContactRow>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <CallLink href={business.phone.href} display={business.phone.display} variant="khaki" />
            {secondary ? (
              <ButtonLink href={secondary.href} variant="outline-light">
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={120}>
          <div id="message" className="scroll-mt-24 rounded-xs border border-khaki/25 bg-navy-700 p-6 sm:p-8 lg:p-10">
            <InspectionForm tone="navy" heading="Send us a message" intro="Fill out the form and we'll be in touch within one business day." submitLabel="Send message" stacked />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
