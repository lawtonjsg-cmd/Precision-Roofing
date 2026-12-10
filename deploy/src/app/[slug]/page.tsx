import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cityPageBySlug, cityPages } from "@/data/city-pages";
import { CityPageView, cityPageMetadata } from "@/components/site/page/city-page";

/**
 * The service-by-city pages and the town pages (src/data/city-pages.ts), one
 * flat URL each like the rest of the site. Static routes such as /montgomery
 * win over this segment, so only the slugs in cityPages render here; anything
 * else is a 404.
 */
export async function generateStaticParams() {
  return cityPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!cityPageBySlug(slug)) return {};
  return cityPageMetadata(slug);
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  if (!cityPageBySlug(slug)) notFound();
  return <CityPageView slug={slug} />;
}
