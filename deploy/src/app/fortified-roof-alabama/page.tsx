import type { Metadata } from "next";
import { LongPageView, longPageMetadata } from "@/components/site/page/long-page";

export const metadata: Metadata = longPageMetadata("fortified-roof-alabama");

export default function Page() {
  return <LongPageView slug="fortified-roof-alabama" />;
}
