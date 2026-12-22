"use client";

import { useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { Download, Menu, X, Mail } from "lucide-react";
import { PROFILE, SITE_CONTENT } from "@/data";
import { GithubIcon, InstagramIcon } from "@/components/ui";

const NAV_LINKS = [
  { id: "top", label: "หน้าแรก" },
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
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-neutral-200 shadow-sm"
          : "bg-white/85 backdrop-blur-md border-b border-neutral-200/70"
      }`}
    >
      {/* Top Maroon Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] origin-left bg-gradient-to-r from-neutral-950 via-maroon-800 to-maroon-600"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <nav
          aria-label="เมนูหลัก"
          className="flex h-16 sm:h-20 items-center justify-between gap-4"
        >
          {/* Left: Clean Editorial Wordmark (like Figma "VideoAlchemist") */}
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-xl sm:text-2xl font-extrabold tracking-tight text-neutral-950"
          >
            <span className="h-2.5 w-2.5 bg-maroon-800 transition-transform duration-300 group-hover:rotate-45" />
            <span>
              Pooh<span className="text-maroon-800">.dev</span>
            </span>
          </a>

          {/* Center: Spacious Editorial Nav Links (like Figma Header) */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="relative py-1.5 text-sm font-semibold tracking-wider text-neutral-700 hover:text-maroon-800 transition-colors after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-maroon-800 after:transition-all hover:after:w-full"
                >
                  {item.label || t[item.key]}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Social Icons + Sharp Maroon Resume CTA (like Figma Header) */}
          <div className="flex items-center gap-3">
            <div className="hidden xl:flex items-center gap-3 pr-2 border-r border-neutral-200 text-neutral-700">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-maroon-800 transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-maroon-800 transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="hover:text-maroon-800 transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="hidden sm:inline-flex items-center gap-2 bg-maroon-800 hover:bg-neutral-950 px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white shadow-sm transition-colors"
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
              className="flex lg:hidden h-10 w-10 cursor-pointer items-center justify-center bg-neutral-950 text-white hover:bg-maroon-800 transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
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
                  className="px-3 py-3 text-sm font-semibold text-neutral-800 hover:bg-maroon-50 hover:text-maroon-800 border-l-2 border-transparent hover:border-maroon-800 transition-colors"
                >
                  {item.label || t[item.key]}
                </a>
              ))}
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                onClick={handleNavClick}
                className="mt-3 inline-flex items-center justify-center gap-2 bg-maroon-800 hover:bg-neutral-950 px-5 py-3 text-sm font-bold text-white transition-colors"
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
