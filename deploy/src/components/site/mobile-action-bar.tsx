"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { business } from "@/data/business";

/** Fixed call / inspection bar on phones. Hidden from 768px up. */
export function MobileActionBar() {
  return (
    <div className="theme-navy fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 bg-navy-deep pb-[env(safe-area-inset-bottom)] shadow-bar md:hidden" role="region" aria-label="Quick actions">
      <a href={business.phone.href} className="tabular inline-flex min-h-14 items-center justify-center gap-2 border-r border-on-navy/20 text-small font-medium text-on-navy no-underline focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-khaki">
        <Phone className="size-4" aria-hidden="true" />
        Call {business.phone.display}
      </a>
      <Link href="/free-inspection" className="inline-flex min-h-14 items-center justify-center bg-khaki text-small font-medium text-navy no-underline focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-navy">
        Free inspection
      </Link>
    </div>
  );
}
