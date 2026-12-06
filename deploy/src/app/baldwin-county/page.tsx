import type { Metadata } from "next";
import { AreaPageView, areaPageMetadata } from "@/components/site/page/area-page";

export const metadata: Metadata = areaPageMetadata("baldwin-county");

export default function Page() {
  return <AreaPageView slug="baldwin-county" />;
}
