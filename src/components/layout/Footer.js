"use client";

import { ArrowUp } from "lucide-react";
import { SITE_CONTENT } from "@/data";

export default function Footer() {
  const t = SITE_CONTENT.footer;

  return (
    <footer className="border-t-2 border-maroon-800 bg-neutral-950 py-7 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between gap-4">
        <p className="text-xs sm:text-sm font-semibold text-white">{t.rights}</p>

        <a
          href="#top"
          aria-label={t.backToTopLabel}
          title={t.backToTopLabel}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 hover:bg-maroon-800 border border-white/15 text-white transition-all hover:-translate-y-0.5"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
