"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X, Mail } from "lucide-react";
import { PROFILE, SITE_CONTENT } from "@/data";
import { GithubIcon, InstagramIcon } from "@/components/ui";

const NAV_LINKS = [
  { id: "intro", label: "หน้าแรก" },
  { id: "skills", key: "skills" },
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "gallery", key: "gallery" },
  { id: "contact", key: "contact" },
];

export default function Navbar() {
  const t = SITE_CONTENT.nav;

  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState("intro");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = null;

    const updateNavState = () => {
      const cover = document.getElementById("top");
      const passed = cover ? cover.getBoundingClientRect().bottom <= 80 : true;
      setVisible(passed);
      if (!passed) setMobileOpen(false);

      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (window.scrollY + viewportHeight >= docHeight - 60) {
        setActiveId("contact");
        return;
      }

      const anchorLine = viewportHeight * 0.38;
      let current = "intro";

      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= anchorLine) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateNavState();
        rafId = null;
      });
    };

    updateNavState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header
      aria-hidden={!visible}
      className={`fixed top-0 inset-x-0 z-50 bg-paper/95 backdrop-blur-md border-b-2 border-ink transition-all duration-300 ease-out ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <nav
          aria-label="เมนูหลัก"
          className="flex h-16 sm:h-20 items-center justify-between gap-4"
        >
          {/* Left: Neo-Editorial Ink Wordmark */}
          <a
            href="#top"
            tabIndex={visible ? 0 : -1}
            className="group inline-flex items-center gap-2.5 text-xl sm:text-2xl font-bold tracking-tight text-ink"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center border-2 border-ink bg-brand-500 text-xs font-mono font-bold text-ink shadow-[2px_2px_0px_#070909] transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
            >
              P
            </span>
            <span>
              Pooh<span className="text-brand-600">.dev</span>
            </span>
          </a>

          {/* Center: Editorial Links with Live Active Highlight */}
          <ul className="hidden lg:flex items-center gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    tabIndex={visible ? 0 : -1}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-bold transition-all duration-150 ${
                      isActive
                        ? "border-2 border-ink bg-white text-ink shadow-[3px_3px_0px_#049688]"
                        : "border-2 border-transparent text-ink-muted hover:text-ink hover:bg-white/70"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 bg-brand-500"
                      />
                    )}
                    <span>{item.label || t[item.key]}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Social Buttons + WCAG AA High-Contrast Resume CTA */}
          <div className="flex items-center gap-2.5">
            <div className="hidden xl:flex items-center gap-1.5 pr-2.5 border-r-2 border-ink/15">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                tabIndex={visible ? 0 : -1}
                className="flex h-9 w-9 items-center justify-center border-2 border-transparent text-ink hover:border-ink hover:bg-white hover:shadow-[2px_2px_0px_#049688] transition-all"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                tabIndex={visible ? 0 : -1}
                className="flex h-9 w-9 items-center justify-center border-2 border-transparent text-ink hover:border-ink hover:bg-white hover:shadow-[2px_2px_0px_#049688] transition-all"
              >
                <InstagramIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                tabIndex={visible ? 0 : -1}
                className="flex h-9 w-9 items-center justify-center border-2 border-transparent text-ink hover:border-ink hover:bg-white hover:shadow-[2px_2px_0px_#049688] transition-all"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              tabIndex={visible ? 0 : -1}
              className="hidden sm:inline-flex items-center gap-2 border-2 border-ink bg-brand-600 hover:bg-ink px-4 py-2 text-xs font-bold tracking-wide text-white shadow-[3px_3px_0px_#070909] neo-press"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.resume}</span>
            </a>

            {/* Mobile Hamburger Button (44x44 touch target) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="เปิดปิดเมนู"
              aria-expanded={mobileOpen}
              tabIndex={visible ? 0 : -1}
              className="flex lg:hidden h-11 w-11 cursor-pointer items-center justify-center border-2 border-ink bg-ink text-white hover:bg-brand-600 shadow-[3px_3px_0px_#049688] transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {visible && mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t-2 border-ink bg-paper lg:hidden shadow-[0_10px_0px_rgba(7,9,9,0.12)]"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between px-4 py-3 text-base font-bold border-2 transition-colors ${
                      isActive
                        ? "border-ink bg-white text-ink shadow-[3px_3px_0px_#049688]"
                        : "border-transparent text-ink-muted hover:border-ink hover:bg-white hover:text-ink"
                    }`}
                  >
                    <span>{item.label || t[item.key]}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 bg-brand-500"
                      />
                    )}
                  </a>
                );
              })}
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                onClick={handleNavClick}
                className="mt-3 inline-flex items-center justify-center gap-2 border-2 border-ink bg-brand-600 hover:bg-ink px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0px_#070909] transition-colors"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.resume} (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
