"use client";

import { ArrowUp } from "lucide-react";
import { SITE_CONTENT } from "@/data";

export default function Footer() {
  const t = SITE_CONTENT.footer;

  return (
    <footer className="border-t border-white/10 bg-ink pt-6 pb-16 lg:py-6 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        <p className="text-xs sm:text-sm font-medium text-neutral-400">
          {t.rights}
        </p>

        <a
          href="#top"
          aria-label={t.backToTopLabel}
          title={t.backToTopLabel}
          className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand-500 hover:bg-white text-white hover:text-ink transition-colors duration-200"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
