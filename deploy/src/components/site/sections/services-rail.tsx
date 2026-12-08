"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { services } from "@/data/services";
import { photo } from "@/media";

/**
 * The four services as photographs read sideways, full-bleed like the hero.
 *
 * The section is a navy track one viewport tall per photograph with a
 * viewport-height panel stuck inside it. As the visitor scrolls down, the row
 * of photographs slides left so each one takes the screen in turn, with the
 * service name set in the middle; each photograph is a link to its page. The
 * `rail-*` rules in globals.css pin the row only when motion is allowed and
 * script is running. Otherwise the four photographs simply stack and nothing
 * here moves.
 */
export function ServicesRail() {
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    const strip = stripRef.current;
    if (!track || !panel || !strip) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const place = () => {
      frame = 0;
      if (!motion.matches) {
        strip.style.transform = "";
        return;
      }
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - panel.clientHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
      const distance = Math.max(0, strip.offsetWidth - panel.clientWidth);
      strip.style.transform = `translate3d(${(-progress * distance).toFixed(1)}px, 0, 0)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section aria-labelledby="services-rail-title" className="theme-navy bg-navy">
      <h2 id="services-rail-title" className="sr-only">
        Roofing services across Alabama: roof replacement, roof repair, storm damage and metal roofing
      </h2>
      <div ref={trackRef} className="rail-track" style={{ "--rail-count": services.length } as CSSProperties}>
        <div ref={panelRef} className="rail-panel">
          <ul ref={stripRef} className="rail-strip">
            {services.map((s) => {
              const img = photo(s.image);
              return (
                <li key={s.slug} className="rail-item">
                  <Link
                    href={s.href}
                    className="group/rail relative block h-full w-full overflow-hidden bg-navy-700 no-underline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-khaki"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="100vw"
                      placeholder="blur"
                      quality={75}
                      className="object-cover transition-transform duration-700 ease-(--ease-standard) group-hover/rail:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover/rail:scale-100"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-navy/45 transition-colors duration-(--duration-micro) ease-(--ease-standard) group-hover/rail:bg-navy/35 motion-reduce:transition-none"
                    />
                    <span className="absolute inset-0 flex items-center justify-center p-6 text-center font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-none text-on-navy">
                      {s.name}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
