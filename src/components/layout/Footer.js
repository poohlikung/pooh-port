"use client";

import { ArrowUp } from "lucide-react";
import { SITE_CONTENT } from "@/data";

export default function Footer() {
  const t = SITE_CONTENT.footer;

  return (
    <footer className="border-t border-white/10 bg-black pt-6 pb-16 lg:py-6 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        <p className="text-xs sm:text-sm font-semibold text-neutral-300">
          {t.rights}
        </p>

        <a
          href="#top"
          aria-label={t.backToTopLabel}
          title={t.backToTopLabel}
          className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand-500 hover:bg-white text-white hover:text-neutral-950 transition-colors"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
