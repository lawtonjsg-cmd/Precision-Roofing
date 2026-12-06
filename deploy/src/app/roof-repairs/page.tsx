import type { Metadata } from "next";
import { LongPageView, longPageMetadata } from "@/components/site/page/long-page";

export const metadata: Metadata = longPageMetadata("roof-repairs");

export default function Page() {
  return <LongPageView slug="roof-repairs" />;
}
