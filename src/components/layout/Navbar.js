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
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = null;

    const checkCoverPassed = () => {
      const cover = document.getElementById("top");
      if (!cover) {
        setVisible(true);
        return;
      }
      const rect = cover.getBoundingClientRect();
      // Reveal Navbar as soon as the full-screen PORTFOLIO cover clears the header height
      const passed = rect.bottom <= 80;
      setVisible(passed);
      if (!passed) setMobileOpen(false);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        checkCoverPassed();
        rafId = null;
      });
    };

    checkCoverPassed();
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
      className={`fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-xl border-b border-neutral-200 shadow-sm transition-all duration-300 ease-out ${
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
          {/* Left: Clean Editorial Wordmark */}
          <a
            href="#top"
            tabIndex={visible ? 0 : -1}
            className="group inline-flex items-center gap-2 text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-950"
          >
            <span className="h-2.5 w-2.5 bg-brand-500 transition-transform duration-300 group-hover:rotate-45" />
            <span>
              Pooh<span className="text-brand-600">.dev</span>
            </span>
          </a>

          {/* Center: Spacious Editorial Nav Links */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  tabIndex={visible ? 0 : -1}
                  className="relative py-1.5 text-sm font-semibold tracking-wider text-neutral-700 hover:text-brand-600 transition-colors after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-brand-500 after:transition-all hover:after:w-full"
                >
                  {item.label || t[item.key]}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Social Icons + Sharp FastAPI Green Resume CTA */}
          <div className="flex items-center gap-3">
            <div className="hidden xl:flex items-center gap-3 pr-2 border-r border-neutral-200 text-neutral-700">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                tabIndex={visible ? 0 : -1}
                className="hover:text-brand-600 transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                tabIndex={visible ? 0 : -1}
                className="hover:text-brand-600 transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                tabIndex={visible ? 0 : -1}
                className="hover:text-brand-600 transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              tabIndex={visible ? 0 : -1}
              className="hidden sm:inline-flex items-center gap-2 bg-brand-500 hover:bg-neutral-950 px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white shadow-sm transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.resume}</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="เปิดปิดเมนู"
              aria-expanded={mobileOpen}
              tabIndex={visible ? 0 : -1}
              className="flex lg:hidden h-10 w-10 cursor-pointer items-center justify-center bg-neutral-950 text-white hover:bg-brand-500 transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
            className="overflow-hidden border-t border-neutral-200 bg-white lg:hidden shadow-xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className="px-3 py-3 text-sm font-semibold text-neutral-800 hover:bg-brand-50 hover:text-brand-600 border-l-2 border-transparent hover:border-brand-500 transition-colors"
                >
                  {item.label || t[item.key]}
                </a>
              ))}
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                onClick={handleNavClick}
                className="mt-3 inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-neutral-950 px-5 py-3 text-sm font-bold text-white transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>{t.resume} (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
