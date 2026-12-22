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
      className={`fixed top-0 inset-x-0 z-50 bg-white/86 backdrop-blur-xl border-b border-hairline transition-all duration-300 ease-out ${
        visible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <nav
          aria-label="เมนูหลัก"
          className="flex h-16 sm:h-20 items-center justify-between gap-4"
        >
          {/* Left: Clean Swiss Wordmark */}
          <a
            href="#top"
            tabIndex={visible ? 0 : -1}
            className="group inline-flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-[-0.03em] text-ink"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-brand-500 transition-transform duration-300 group-hover:scale-125"
            />
            <span>
              Pooh<span className="text-brand-600">.dev</span>
            </span>
          </a>

          {/* Center: Gliding Active-Pill Swiss Navigation */}
          <ul className="hidden lg:flex items-center gap-1 rounded-full border border-hairline bg-paper/80 p-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    tabIndex={visible ? 0 : -1}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative z-10 inline-flex items-center px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-ink font-semibold"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-white border border-hairline shadow-[0_2px_8px_rgba(9,12,12,0.06)]"
                      />
                    )}
                    <span>{item.label || t[item.key]}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Quiet Icon Links + Crisp Resume CTA */}
          <div className="flex items-center gap-2">
            <div className="hidden xl:flex items-center gap-1 pr-2 border-r border-hairline">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                tabIndex={visible ? 0 : -1}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted hover:bg-paper hover:text-ink transition-colors duration-200"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                tabIndex={visible ? 0 : -1}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted hover:bg-paper hover:text-ink transition-colors duration-200"
              >
                <InstagramIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                tabIndex={visible ? 0 : -1}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted hover:bg-paper hover:text-ink transition-colors duration-200"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              tabIndex={visible ? 0 : -1}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-brand-600 hover:bg-ink px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-200"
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
              className="flex lg:hidden h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-white text-ink hover:border-brand-500 hover:text-brand-700 transition-colors"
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
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-hairline bg-white/95 backdrop-blur-xl lg:hidden shadow-lg"
          >
            <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-brand-50 text-brand-700 font-semibold"
                        : "text-ink-muted hover:bg-paper hover:text-ink"
                    }`}
                  >
                    <span>{item.label || t[item.key]}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-brand-500"
                      />
                    )}
                  </a>
                );
              })}
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                onClick={handleNavClick}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 hover:bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors"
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
