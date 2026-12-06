import Image from "next/image";
import { ButtonLink } from "@/components/site/cta";
import { closingInvite } from "@/data/closing";

/**
 * The homepage's last word: a full-bleed aerial photograph under the same
 * flat navy dim as the hero, one question and one line centered over it,
 * and one translucent pill to the contact page. Nothing else. The section is most
 * of a viewport tall so the photograph reads as a frame, not a band. The
 * service pages and guides close on it too, with their own question and line.
 */
export function ClosingInvite({ id = "cta-title", heading = closingInvite.heading, line = closingInvite.line }: { id?: string; heading?: string; line?: string }) {
  const { action, still } = closingInvite;
  return (
    <section aria-labelledby={id} className="theme-navy relative flex min-h-[min(75svh,820px)] items-center overflow-hidden bg-navy">
      <Image src={still.src} alt={still.alt} fill sizes="100vw" quality={75} placeholder="blur" className="object-cover" />
      {/* The dim. The same single flat layer as the hero. */}
      <div aria-hidden="true" className="absolute inset-0 bg-navy/65" />
      <div className="container-site relative z-10 w-full py-24 text-center md:py-32">
        <h2 id={id} className="font-display mx-auto max-w-3xl text-h1 text-on-navy">
          {heading}
        </h2>
        <p className="measure-narrow mx-auto mt-5 text-body text-on-navy sm:mt-6 lg:text-lead">{line}</p>
        <div className="mt-8 sm:mt-10">
          <ButtonLink href={action.href} variant="translucent" className="rounded-full px-8">
            {action.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
