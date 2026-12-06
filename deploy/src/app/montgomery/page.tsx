import type { Metadata } from "next";
import { AreaPageView, areaPageMetadata } from "@/components/site/page/area-page";

export const metadata: Metadata = areaPageMetadata("montgomery");

export default function Page() {
  return <AreaPageView slug="montgomery" />;
}
