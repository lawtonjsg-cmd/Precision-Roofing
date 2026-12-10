import Link from "next/link";
import { business } from "@/data/business";
import { footerNav, headerNav } from "@/data/nav";
import { buildYear } from "@/lib/site";
import { Logo } from "./logo";

const label = "text-small font-medium tracking-[0.04em] text-khaki";
const bigLink =
  "inline-flex min-h-11 items-center text-small text-on-navy sm:text-body no-underline transition-colors duration-(--duration-micro) ease-(--ease-standard) hover:text-khaki focus-visible:outline-khaki motion-reduce:transition-none";
const smallLink = "inline-flex min-h-11 items-center py-1 no-underline hover:text-on-navy hover:underline focus-visible:outline-khaki";
const socialButton =
  "inline-flex size-11 items-center justify-center rounded-xs border border-on-navy/40 text-on-navy transition-[background-color,border-color] duration-(--duration-micro) ease-(--ease-standard) hover:border-on-navy hover:bg-on-navy/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-khaki motion-reduce:transition-none";

/** Profiles listed as plain text under the icon row (no inline mark drawn for them). */
const textProfiles = [
  { label: "BBB", ariaLabel: "BBB business profile", href: business.social.bbb },
  { label: "Yelp", ariaLabel: "Yelp page", href: business.social.yelp },
  { label: "Nextdoor", ariaLabel: "Nextdoor business page", href: business.social.nextdoor },
  { label: "Houzz", ariaLabel: "Houzz profile", href: business.social.houzz },
] as const;

/** Brand marks drawn inline (the icon set carries none): 24-unit, 2px strokes in the current color. */
function InstagramMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedInMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

/**
 * The footer, kept short at the owner's request: the logo with the tagline
 * and one line under it, the header's four links plus the Services, Service
 * area, Financing, Insurance claims, FAQ, Reviews and Join our team pages under a "Navigation" label (added 6 and 9 December 2026
 * so every page links the two indexes, the financing guide, the claims page and the FAQ hub), phone, email and the Instagram, Facebook and
 * BBB profiles as small outlined buttons under "Contact", then the legal
 * line with the policies. The
 * service and area pages are reached from the homepage rail and stepper, the
 * two index pages and the sitemap.
 */
export function Footer() {
  const [emailUser, emailDomain] = business.email.split("@");
  return (
    <footer className="theme-navy bg-navy-deep text-on-navy">
      <div className="container-site section-y grid gap-12 lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
        <div className="lg:col-span-5">
          <Logo />
          <p className="font-display mt-6 max-w-xs text-h4 text-on-navy">{business.tagline}</p>
          <p className="mt-3 max-w-sm text-small text-on-navy-muted">
            Licensed and insured, based in {business.address.locality}, {business.address.regionLong}, and working across the state.
          </p>
        </div>
        <div className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:gap-x-(--spacing-col-gap)">
          <nav aria-label="Footer">
            <h2 className={label}>Navigation</h2>
            <ul className="mt-4 grid gap-1">
              {[
                ...headerNav,
                { label: "Services", href: "/services" },
                { label: "Service area", href: "/service-area" },
                { label: "Financing", href: "/financing" },
                { label: "Insurance claims", href: "/insurance-claims" },
                { label: "FAQ", href: "/faq" },
                { label: "Reviews", href: "/reviews" },
                { label: "Join our team", href: "/join-our-team" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={bigLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={label}>Contact</h2>
            <ul className="mt-4 grid gap-1">
              <li>
                <a href={business.phone.href} className={`tabular ${bigLink}`}>
                  {business.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className={`${bigLink} [overflow-wrap:anywhere]`}>
                  {emailUser}
                  <wbr />@{emailDomain}
                </a>
              </li>
            </ul>
            <ul className="mt-5 flex flex-wrap gap-3" aria-label="Profiles">
              <li>
                <a href={business.social.instagram} className={socialButton} aria-label="Instagram" rel="noopener noreferrer" target="_blank">
                  <InstagramMark className="size-5" />
                </a>
              </li>
              <li>
                <a href={business.social.facebook} className={socialButton} aria-label="Facebook" rel="noopener noreferrer" target="_blank">
                  <FacebookMark className="size-5" />
                </a>
              </li>
              <li>
                <a href={business.social.linkedin} className={socialButton} aria-label="LinkedIn" rel="noopener noreferrer" target="_blank">
                  <LinkedInMark className="size-5" />
                </a>
              </li>
            </ul>
            <ul className="mt-2 flex flex-wrap gap-x-4 text-small text-on-navy" aria-label="Business profiles">
              {textProfiles.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className={`${smallLink} font-medium`} aria-label={p.ariaLabel} rel="noopener noreferrer" target="_blank">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="rule-top">
        <div className="container-site flex flex-col gap-3 py-5 text-caption text-on-navy-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {buildYear} {business.legalName}. All rights reserved. {business.license.label} {business.license.number}.
          </p>
          <ul className="flex shrink-0 flex-wrap gap-x-5">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={smallLink}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
