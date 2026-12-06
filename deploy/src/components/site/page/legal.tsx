import { PageHero } from "./page-hero";

export type LegalSection = { title: string; paragraphs: string[]; list?: string[] };

/** Plain reading page for the privacy policy and terms. */
export function LegalPage({ name, path, title, updated, intro, sections }: { name: string; path: string; title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero crumbs={[{ name, path }]} title={title} lead={intro} actions={null}>
        <p className="mt-6 text-caption text-ink-muted">Last updated {updated}</p>
      </PageHero>
      <section aria-label={name} className="bg-paper">
        <div className="container-site section-y grid lg:grid-cols-12 lg:gap-x-(--spacing-col-gap)">
          <div className="lg:col-span-8 lg:col-start-3">
            {sections.map((s) => (
              <section key={s.title} aria-labelledby={s.title} className="rule-top py-8 first:border-t-0 first:pt-0">
                <h2 id={s.title} className="font-display text-h3 text-navy">
                  {s.title}
                </h2>
                <div className="measure mt-4 grid gap-4 text-body text-ink-muted">
                  {s.paragraphs.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                  {s.list ? (
                    <ul className="grid list-disc gap-2 pl-5">
                      {s.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
