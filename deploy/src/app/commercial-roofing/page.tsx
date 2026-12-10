import type { Metadata } from "next";
import { LongPageView, longPageMetadata } from "@/components/site/page/long-page";

export const metadata: Metadata = longPageMetadata("commercial-roofing");

export default function Page() {
  return <LongPageView slug="commercial-roofing" />;
}
