import Image from "next/image";
import Link from "next/link";
import { brand } from "@/media";
import { business } from "@/data/business";
import { cn } from "@/lib/utils";

/**
 * The existing logo, used temporarily (brief). The PNGs are 1024px squares
 * whose live area is 745x636 centered, so the mark is scaled 1.375x inside a
 * box of that aspect to crop the padding. Swap the files in src/media/brand
 * and remove the scale once a tightly cropped lockup exists.
 */
export function Logo({ tone = "light", className, priority }: { tone?: "light" | "dark"; className?: string; priority?: boolean }) {
  const img = tone === "light" ? brand.logoWhite : brand.logo;
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4",
        tone === "light" ? "focus-visible:outline-khaki" : "focus-visible:outline-blue",
        className,
      )}
      aria-label={business.name + ", home"}
    >
      <span className="relative block aspect-[745/636] h-14 overflow-hidden lg:h-[4.25rem]">
        <Image src={img.src} alt={business.name} fill sizes="96px" quality={85} preload={priority || undefined} className="scale-[1.375] object-cover" />
      </span>
    </Link>
  );
}
