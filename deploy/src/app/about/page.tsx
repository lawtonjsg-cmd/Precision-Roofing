import type { Metadata } from "next";
import Image from "next/image";
import { aboutColumns, aboutColumnsMore, aboutCredentials, aboutHero, aboutOwners, aboutValues, type AboutColumn } from "@/data/about";
import { brand, owners } from "@/media";
import { aboutPageJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Breadcrumbs } from "@/components/site/page/breadcrumbs";
import { Reveal } from "@/components/site/reveal";
import { ClosingInvite } from "@/components/site/sections/closing-invite";
import { ProcessStepper } from "@/components/site/sections/process-stepper";

const title = "About Precision Roofing Alabama | Opelika Roofers";
const description =
  "Locally owned in Opelika by Cary Dean and Will Thornton. Licensed (HB # 41012), insured and CertainTeed certified, serving homeowners across Alabama.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/about",
  image: owners.team.src,
  imageAlt: owners.team.alt,
});

const label = "font-sans text-small font-medium tracking-[0.04em] text-khaki";

/** Two reading columns, each a small heading over its paragraphs, between hairlines. */
function TextColumns({ columns }: { columns: AboutColumn[] }) {
  return (
    <section className="theme-navy bg-navy">
      <div className="container-site section-y rule-top grid gap-y-12 md:grid-cols-2 md:gap-x-12 lg:gap-x-24">
        {columns.map((c, i) => (
          <Reveal key={c.heading} delay={i * 120}>
            <h2 className={label}>{c.heading}</h2>
            <div className="measure mt-5 grid gap-5 text-body text-on-navy-muted">
              {c.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function AboutPage() {
  const { title: line, still } = aboutHero;
  return (
    <>
      <section className="theme-navy bg-navy">
        <div className="container-site pt-8 pb-10 sm:pt-12 lg:pt-20 lg:pb-16">
          <Breadcrumbs items={[{ name: "About us", path: "/about" }]} tone="navy" className="animate-slate font-medium tracking-[0.04em] [&_[aria-current]]:text-khaki" />
          <h1 className="animate-slate mt-6 max-w-5xl font-display text-display text-on-navy lg:mt-8">
            {line[0]} <br className="hidden sm:inline" />
            {line[1]}
          </h1>
        </div>
        <figure className="container-site pb-6 lg:pb-10">
          <div className="relative h-[50svh] overflow-hidden rounded-xs bg-navy-700 md:h-[70svh]">
            <Image src={still.src} alt={still.alt} fill sizes="100vw" quality={75} placeholder="blur" preload className="object-cover" />
          </div>
        </figure>
      </section>

      <TextColumns columns={aboutColumns} />

      <div className="theme-navy rule-top bg-navy" />
      <ProcessStepper id="values-title" eyebrow="Values" title="What we stand for" steps={aboutValues.map((v) => ({ title: v.lead, text: v.text }))} noun="value" listLabel="Values" />

      <section aria-labelledby="owners-title" className="theme-navy bg-navy">
        <div className="container-site section-y rule-top">
          <Reveal>
            <p className={label}>Owners</p>
            <h2 id="owners-title" className="mt-3 font-display text-h2 text-on-navy">
              Meet the owners
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-24">
            {aboutOwners.map((p, i) => (
              <Reveal key={p.name} delay={i * 120}>
                <article className="grid gap-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8">
                  <figure>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xs bg-navy-700">
                      <Image src={p.photo.src} alt={p.photo.alt} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 40vw, 100vw" placeholder="blur" quality={75} className="object-cover" />
                    </div>
                  </figure>
                  <div>
                    <h3 className="font-display text-h3 text-on-navy">{p.name}</h3>
                    <p className="mt-1 text-small text-on-navy-muted">{p.role}</p>
                    <div className="mt-4 grid gap-4 text-small text-on-navy-muted">
                      {p.paragraphs.map((t) => (
                        <p key={t.slice(0, 40)}>{t}</p>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="credentials-title" className="theme-navy bg-navy">
        <div className="container-site section-y rule-top grid gap-y-10 lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
          <Reveal className="lg:col-span-4">
            <p className={label}>Credentials</p>
            <h2 id="credentials-title" className="mt-3 max-w-md font-display text-h2 text-on-navy">
              {aboutCredentials.heading}
            </h2>
            <Image src={brand.certainteed.src} alt={brand.certainteed.alt} sizes="200px" className="mt-8 h-10 w-auto rounded-xs bg-white px-2 py-1" />
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={120}>
            <div className="measure grid gap-5 text-body text-on-navy-muted">
              {aboutCredentials.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <TextColumns columns={aboutColumnsMore} />

      <ClosingInvite />
      <JsonLd data={aboutPageJsonLd({ path: "/about", name: title, description })} />
    </>
  );
}
