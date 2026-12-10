import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { photo } from "@/media";

/**
 * The documented roofs in one metro as linked rows: thumbnail, name, town,
 * shingle and color, each from the project record. Shared by the metro pages,
 * the service-by-city pages and the town pages (9 December 2026).
 */
export function FinishedRoofs({ projects }: { projects: Project[] }) {
  return (
    <ul className="rule-top">
      {projects.map((p) => {
        const img = photo(p.heroImage);
        const shingle = [p.manufacturer, p.shingleLine].filter(Boolean).join(" ");
        return (
          <li key={p.slug} className="rule-bottom">
            <Link
              href={`/projects/${p.slug}`}
              className="group/row grid grid-cols-[5.5rem_1fr] items-center gap-x-5 py-4 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-khaki sm:grid-cols-[8rem_1fr_auto]"
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-xs bg-navy-700">
                <Image src={img.src} alt="" fill sizes="8rem" placeholder="blur" quality={60} className="object-cover" />
              </span>
              <span>
                <span className="block font-display text-h4 text-on-navy group-hover/row:underline">{p.name ?? p.shortTitle}</span>
                <span className="mt-1 block text-small text-on-navy-muted">
                  {p.city}, AL.{shingle ? ` ${shingle}` : ""}
                  {p.color ? ` in ${p.color}` : ""}
                  {shingle || p.color ? "." : ""}
                </span>
              </span>
              <ArrowUpRight className="hidden size-5 text-khaki sm:block" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
