"use client";

import { ArrowUp } from "lucide-react";
import { SITE_CONTENT } from "@/data";

export default function Footer() {
  const t = SITE_CONTENT.footer;

  return (
    <footer className="border-t-2 border-white/15 bg-ink pt-6 pb-16 lg:py-6 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        <p className="text-xs sm:text-sm font-semibold text-neutral-300">
          {t.rights}
        </p>

        <a
          href="#top"
          aria-label={t.backToTopLabel}
          title={t.backToTopLabel}
          className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-white/25 bg-brand-500 hover:bg-white text-ink shadow-[3px_3px_0px_#ffffff] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        >
          <ArrowUp className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
