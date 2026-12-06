import { business } from "@/data/business";
import { CallLink } from "@/components/site/cta";
import { InspectionForm } from "@/components/site/form/inspection-form";
import { SectionHeading } from "@/components/site/section-heading";

export function FinalCta({
  title = "Ready for a straight answer about your roof?",
  lead = "Free inspection, written estimate with photos, and an honest recommendation either way. That is the whole pitch.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section id="inspection" aria-labelledby="cta-title" className="theme-navy scroll-mt-20 bg-navy">
      <div className="container-site section-y grid gap-10 lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
        <div className="lg:col-span-5">
          <SectionHeading
            id="cta-title"
            tone="navy"
            title={title}
            lead={lead}
          />
          <div className="mt-8">
            <CallLink href={business.phone.href} display={business.phone.display} variant="khaki" />
          </div>
          <dl className="mt-8 grid gap-2 text-small text-on-navy-muted">
            {business.hours.map((h) => (
              <div key={h.days} className="flex gap-3">
                <dt className="w-40 shrink-0">{h.days}</dt>
                <dd className="text-on-navy">{h.hours}</dd>
              </div>
            ))}
            <div className="flex gap-3">
              <dt className="w-40 shrink-0">Email</dt>
              <dd>
                <a href={"mailto:" + business.email} className="text-on-navy [overflow-wrap:anywhere]">
                  {business.email}
                </a>
              </dd>
            </div>
          </dl>
          <p className="mt-6 text-caption text-on-navy-muted">If water is coming in right now, call. Active leaks and storm damage go to the front of the line.</p>
        </div>
        <div className="lg:col-span-7 lg:pl-6">
          <InspectionForm tone="navy" heading="Request a free inspection" />
        </div>
      </div>
    </section>
  );
}
