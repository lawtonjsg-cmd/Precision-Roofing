import type { Metadata } from "next";
import { LongPageView, longPageMetadata } from "@/components/site/page/long-page";

export const metadata: Metadata = longPageMetadata("repair-or-replace");

export default function Page() {
  return <LongPageView slug="repair-or-replace" />;
}
