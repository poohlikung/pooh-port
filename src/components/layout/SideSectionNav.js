"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SECTIONS = [
  { id: "intro", label: "แนะนำตัว" },
  { id: "focus", label: "ความถนัดหลัก" },
  { id: "skills", label: "ทักษะ" },
  { id: "projects", label: "ผลงาน" },
  { id: "experience", label: "ประสบการณ์" },
  { id: "gallery", label: "ภาพกิจกรรม" },
  { id: "contact", label: "ติดต่อ" },
];

export default function SideSectionNav() {
  const [activeId, setActiveId] = useState("intro");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = null;

    const updateActiveSection = () => {
      const cover = document.getElementById("top");
      const coverPassed = cover ? cover.getBoundingClientRect().bottom <= 80 : true;
      setVisible(coverPassed);

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY + viewportHeight >= docHeight - 60) {
        setActiveId(SECTIONS[SECTIONS.length - 1].id);
        return;
      }

      const anchorLine = viewportHeight * 0.38;
      let current = SECTIONS[0].id;

      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorLine) {
          current = sec.id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateActiveSection();
        rafId = null;
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <nav
      aria-label="ตัวบอกตำแหน่ง Section"
      aria-hidden={!visible}
      className={`fixed bottom-3 left-1/2 -translate-x-1/2 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:right-5 lg:top-1/2 lg:-translate-y-1/2 z-40 flex flex-row lg:flex-col items-center gap-2.5 lg:gap-3 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/90 px-3.5 py-2 lg:px-2 lg:py-3 shadow-lg shadow-neutral-950/10 transition-all duration-300 ${
        visible
          ? "opacity-100 pointer-events-auto scale-100"
          : "opacity-0 pointer-events-none scale-95"
      }`}
    >
      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={sec.label}
            aria-current={isActive ? "location" : undefined}
            tabIndex={visible ? 0 : -1}
            className="group relative flex h-5 w-5 items-center justify-center"
          >
            {/* Hover Label Tooltip to the Left (Desktop) */}
            <span className="pointer-events-none absolute right-8 hidden lg:block whitespace-nowrap bg-neutral-950 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-md transition-all duration-200 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0">
              {sec.label}
            </span>

            {/* Dot Indicator: Gray when inactive -> Glowing FastAPI Green when active */}
            <motion.span
              animate={{
                scale: isActive ? 1.25 : 1,
              }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
              className={`block rounded-full transition-colors duration-300 ${
                isActive
                  ? "h-3 w-3 bg-brand-500 ring-4 ring-brand-500/25 shadow-[0_0_10px_rgba(4,150,136,0.75)]"
                  : "h-2.5 w-2.5 bg-neutral-300 group-hover:bg-neutral-500"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
