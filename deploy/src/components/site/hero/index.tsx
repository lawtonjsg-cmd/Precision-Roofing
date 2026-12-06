import { HeroA } from "./hero-a";
import { HeroB } from "./hero-b";
import { HeroCinematic } from "./hero-cinematic";

export type HeroVariant = "cinematic" | "a" | "b";

/**
 * The homepage opens with the cinematic full-bleed hero. The earlier
 * compositions are kept for comparison at /dev/hero-a and /dev/hero-b.
 */
export function Hero({ variant = "cinematic" }: { variant?: HeroVariant }) {
  if (variant === "a") return <HeroA />;
  if (variant === "b") return <HeroB />;
  return <HeroCinematic />;
}
