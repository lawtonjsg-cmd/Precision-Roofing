import Link from "next/link";
import { alabamaCities, alabamaCountyLines, alabamaCountyShapes, alabamaPath, alabamaViewBox } from "@/data/alabama-map";
import { serviceAreas, type AreaSlug } from "@/data/service-areas";
import { cn } from "@/lib/utils";

/** A five-pointed star centred on the origin, points up. */
function starPath(outer: number, inner = outer * 0.42) {
  const points: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    points.push(`${(Math.cos(angle) * r).toFixed(2)} ${(Math.sin(angle) * r).toFixed(2)}`);
  }
  return `M${points.join("L")}Z`;
}
const star = starPath(11);

/**
 * Accurate outline of Alabama with its county lines and the five hubs at their
 * real coordinates. The home base, Lee County, is marked with a star; each
 * marker links to its page. `active` tints that area's counties and enlarges
 * its marker. `compact` hides the labels below the md breakpoint, for when the
 * map shares a phone screen with text.
 */
export function AlabamaMap({
  className,
  tone = "paper",
  active,
  compact = false,
}: {
  className?: string;
  tone?: "paper" | "navy";
  active?: AreaSlug;
  compact?: boolean;
}) {
  const navy = tone === "navy";
  const activeArea = serviceAreas.find((a) => a.slug === active);
  return (
    <svg viewBox={alabamaViewBox} role="img" aria-labelledby="al-map-title" className={cn("h-auto w-full", className)}>
      <title id="al-map-title">Map of Alabama with its county lines, showing the five areas Precision Roofing works in most</title>
      <path d={alabamaPath} className={navy ? "fill-navy-700" : "fill-paper"} />
      {activeArea?.counties.map((county) => {
        const d = alabamaCountyShapes[county];
        return d ? (
          <path
            key={county}
            d={d}
            className={cn("transition-opacity duration-(--duration-entrance) ease-(--ease-out-expo)", navy ? "fill-khaki/15" : "fill-blue/10")}
          />
        ) : null;
      })}
      <path d={alabamaCountyLines} fill="none" className={navy ? "stroke-khaki/25" : "stroke-navy/15"} strokeWidth={0.75} strokeLinejoin="round" strokeLinecap="round" />
      <path d={alabamaPath} fill="none" className={navy ? "stroke-khaki/60" : "stroke-navy/40"} strokeWidth={1.5} strokeLinejoin="round" />
      {serviceAreas.map((a) => {
        const c = alabamaCities[a.slug];
        const labelRight = c.x < 220;
        const isActive = a.slug === active;
        const label = a.mapName ?? a.name;
        return (
          <Link key={a.slug} href={a.href} aria-label={`${label}, Alabama`}>
            <g className="group/pin cursor-pointer">
              <circle cx={c.x} cy={c.y} r={22} fill="transparent" />
              {isActive ? <circle cx={c.x} cy={c.y} r={a.home ? 24 : 20} className={navy ? "fill-khaki/25" : "fill-blue/15"} /> : null}
              {a.home ? (
                <path d={star} transform={`translate(${c.x} ${c.y})`} className={navy ? "fill-khaki" : "fill-blue"} />
              ) : (
                <circle cx={c.x} cy={c.y} r={isActive ? 8 : 6} className={navy ? "fill-khaki" : isActive ? "fill-blue" : "fill-navy"} />
              )}
              <text
                x={labelRight ? c.x + 16 : c.x - 16}
                y={c.y + 5}
                textAnchor={labelRight ? "start" : "end"}
                className={cn(
                  "font-sans text-[15px] font-medium [paint-order:stroke] [stroke-linejoin:round] stroke-4 group-hover/pin:underline",
                  isActive && "font-semibold",
                  navy ? "fill-on-navy stroke-navy-700" : "fill-navy stroke-paper",
                  compact && "max-md:hidden",
                )}
              >
                {label}
              </text>
            </g>
          </Link>
        );
      })}
    </svg>
  );
}
