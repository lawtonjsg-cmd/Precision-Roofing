import { ButtonLink, CallLink } from "@/components/site/cta";
import { business } from "@/data/business";

export default function NotFound() {
  return (
    <section className="container-site section-y">
      <div className="measure">
        <h1 className="font-display text-h1 text-navy">That page is not here.</h1>
        <p className="mt-5 text-lead text-ink-muted">
          The address may have changed when we rebuilt the site. Our services, project showcase and service areas are all in the menu, and a real person answers the phone.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="navy">
            Go to the homepage
          </ButtonLink>
          <CallLink href={business.phone.href} display={business.phone.display} variant="outline-dark" />
        </div>
      </div>
    </section>
  );
}
