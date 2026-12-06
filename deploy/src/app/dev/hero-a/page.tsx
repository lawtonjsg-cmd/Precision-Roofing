import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/site/hero";
import { Credibility } from "@/components/site/sections/credibility";
import { isProduction } from "@/lib/site";

/** Comparison page for the earlier "lower third" hero composition A. Never served in production. */
export const metadata: Metadata = { title: "Hero composition A (comparison)", robots: { index: false, follow: false } };

export default function HeroAPage() {
  if (isProduction) notFound();
  return (
    <>
      <Hero variant="a" />
      <Credibility />
    </>
  );
}
