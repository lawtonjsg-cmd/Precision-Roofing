import type { Metadata } from "next";
import { LongPageView, longPageMetadata } from "@/components/site/page/long-page";

export const metadata: Metadata = longPageMetadata("storm-damage");

export default function Page() {
  return <LongPageView slug="storm-damage" />;
}
