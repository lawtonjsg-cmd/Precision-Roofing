import type { Metadata } from "next";
import { LongPageView, longPageMetadata } from "@/components/site/page/long-page";

export const metadata: Metadata = longPageMetadata("emergency-roof-repair");

export default function Page() {
  return <LongPageView slug="emergency-roof-repair" />;
}
