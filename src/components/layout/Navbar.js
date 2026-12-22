"use client";

import { useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { PROFILE, SITE_CONTENT } from "@/data";

const NAV_LINKS = [
  { id: "skills", key: "skills" },
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "gallery", key: "gallery" },
  { id: "contact", key: "contact" },
];

export default function Navbar() {
  const t = SITE_CONTENT.nav;

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Scroll progress line */}
      <motion.div
        style={{ scaleX }}
        className="h-[3px] origin-left bg-gradient-to-r from-neutral-950 via-maroon-800 to-maroon-600"
      />

      <div className="mx-auto max-w-6xl px-3 sm:px-6 pt-2.5 sm:pt-3">
        <nav
          aria-label="เมนูหลัก"
          className={`flex items-center justify-between rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 transition-all duration-300 ${
            scrolled
              ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-neutral-950/8 border border-neutral-200"
              : "bg-white/80 backdrop-blur-md border border-neutral-200/75"
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#top"
            className="group flex items-center gap-2 sm:gap-2.5 font-semibold tracking-tight text-neutral-950"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-950 text-white font-bold shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
              P
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-maroon-800 ring-2 ring-white" />
            </span>
            <span className="text-base sm:text-lg font-extrabold">
              pooh<span className="text-maroon-800">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-neutral-600 hover:text-maroon-800 hover:bg-maroon-50/70 transition-colors"
                >
                  {t[item.key]}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-maroon-800 hover:bg-maroon-900 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-maroon-900/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.resume}</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="เปิดปิดเมนู"
              aria-expanded={mobileOpen}
              className="flex lg:hidden h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-neutral-950 text-white hover:bg-maroon-800 transition-colors"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="mt-2 rounded-2xl bg-white/98 backdrop-blur-xl border border-neutral-200 p-4 shadow-xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className="rounded-xl px-4 py-3 text-sm font-semibold text-neutral-800 hover:bg-maroon-50 hover:text-maroon-800 active:bg-maroon-100 transition-colors"
                  >
                    {t[item.key]}
                  </a>
                ))}
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  onClick={handleNavClick}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-maroon-800 hover:bg-maroon-900 px-4 py-3 text-sm font-semibold text-white shadow-sm"
                >
                  <Download className="h-4 w-4" />
                  <span>{t.resume} (PDF)</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
