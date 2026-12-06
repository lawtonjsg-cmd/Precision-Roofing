import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/site/hero";
import { Credibility } from "@/components/site/sections/credibility";
import { isProduction } from "@/lib/site";

/** Comparison page for hero composition B. Never served in production. */
export const metadata: Metadata = { title: "Hero composition B (comparison)", robots: { index: false, follow: false } };

export default function HeroBPage() {
  if (isProduction) notFound();
  return (
    <>
      <Hero variant="b" />
      <Credibility />
    </>
  );
}
