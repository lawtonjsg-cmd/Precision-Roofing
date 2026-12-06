import { business } from "@/data/business";

const items = [
  { strong: business.license.short, caption: business.license.label },
  { strong: "CertainTeed certified", caption: "Installed to manufacturer spec" },
  { strong: "Locally owned", caption: business.owners[0].name + " and " + business.owners[1].name + ", " + business.address.locality },
  { strong: business.rating.value.toFixed(1) + " on Google", caption: business.rating.count + " reviews", href: business.rating.url },
  { strong: "Free inspections", caption: "Written estimate with photos, no obligation" },
];

/** Credibility strip under the hero. Facts only; nothing here is a badge. */
export function Credibility() {
  return (
    <section aria-label="Credentials" className="theme-navy bg-navy">
      <div className="container-site">
        <ul className="grid grid-cols-2 gap-y-5 py-7 md:grid-cols-3 lg:grid-cols-5 lg:gap-y-0 lg:py-8">
          {items.map((it, i) => (
            <li key={it.strong} className={i === 0 ? "pr-4" : "px-4 lg:border-l lg:border-khaki/35"}>
              {it.href ? (
                <a href={it.href} target="_blank" rel="noopener noreferrer" className="block no-underline hover:underline focus-visible:outline-khaki">
                  <span className="tabular block text-h4 font-medium text-on-navy">{it.strong}</span>
                  <span className="mt-0.5 block text-caption text-on-navy-muted">{it.caption}</span>
                </a>
              ) : (
                <>
                  <span className="tabular block text-h4 font-medium text-on-navy">{it.strong}</span>
                  <span className="mt-0.5 block text-caption text-on-navy-muted">{it.caption}</span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
