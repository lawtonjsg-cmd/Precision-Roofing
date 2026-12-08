import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { business } from "@/data/business";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/page/breadcrumbs";
import { CallLink } from "@/components/site/cta";
import { Reveal } from "@/components/site/reveal";
import { JoinForm } from "@/components/site/form/join-form";
import { ContactRow } from "@/components/site/sections/contact-panel";

const title = "Join Our Team | Precision Roofing Alabama, Opelika AL";
const description = "Work with Precision Roofing Alabama. Based in Opelika, with crews across the state from Huntsville to Birmingham. Send us your contact details.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/join-our-team" });

const label = "font-sans text-small font-medium tracking-[0.04em] text-khaki";
const link = "inline-flex min-h-11 items-center no-underline hover:underline hover:decoration-khaki/60 hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-khaki";

/**
 * Join our team: linked from the footer only, not the header. A few lines
 * on where the company is based and where its crews work, the phone and
 * email, and a form that takes name, phone, email and an optional message
 * (see form/join-form.tsx). Same navy pattern as the Contact page.
 */
export default function JoinOurTeamPage() {
  return (
    <section aria-labelledby="join-title" className="theme-navy bg-navy">
      <div className="container-site section-y grid gap-y-12 lg:grid-cols-12 lg:gap-x-12 xl:gap-x-24">
        <Reveal className="lg:col-span-5">
          <Breadcrumbs items={[{ name: "Join our team", path: "/join-our-team" }]} tone="navy" className="font-medium tracking-[0.04em] [&_[aria-current]]:text-khaki" />
          <p className={`mt-8 ${label}`}>Join our team</p>
          <h1 id="join-title" className="mt-3 max-w-md font-display text-h2 text-on-navy">
            Join the {business.name} team.
          </h1>
          <div className="mt-6 grid max-w-md gap-4 text-body text-on-navy-muted">
            <p>
              We are a licensed and insured roofing contractor based in {business.address.locality}, {business.address.regionLong}, co-owned by {business.owners[0].name} and{" "}
              {business.owners[1].name}. Our crews work across the state: the Huntsville area and Madison County, Birmingham, Montgomery, Auburn and Opelika, and Baldwin County.
            </p>
            <p>If you are interested in working with us anywhere in Alabama, send us your contact details and, if you like, a few words about your experience. We will be in touch.</p>
          </div>
          <ul className="mt-8 grid gap-6">
            <ContactRow icon={Phone} term="Phone">
              <a href={business.phone.href} className={`tabular ${link}`}>
                {business.phone.display}
              </a>
            </ContactRow>
            <ContactRow icon={Mail} term="Email">
              <a href={`mailto:${business.email}`} className={`${link} [overflow-wrap:anywhere]`}>
                {business.email}
              </a>
            </ContactRow>
            <ContactRow icon={MapPin} term="Based in">
              {business.address.locality}, {business.address.regionLong}
            </ContactRow>
          </ul>
          <div className="mt-8">
            <CallLink href={business.phone.href} display={business.phone.display} variant="khaki" />
          </div>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={120}>
          <div className="rounded-xs border border-khaki/25 bg-navy-700 p-6 sm:p-8 lg:p-10">
            <JoinForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
