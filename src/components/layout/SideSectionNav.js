"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SECTIONS = [
  { id: "intro", label: "แนะนำตัว" },
  { id: "focus", label: "ความถนัดหลัก" },
  { id: "skills", label: "ทักษะ" },
  { id: "ai-workflow", label: "AI ที่ใช้" },
  { id: "automation", label: "Automation" },
  { id: "projects", label: "ผลงาน" },
  { id: "experience", label: "ประสบการณ์" },
  { id: "contact", label: "ติดต่อ" },
];

export default function SideSectionNav() {
  const [activeId, setActiveId] = useState("intro");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = null;

    const updateActiveSection = () => {
      const cover = document.getElementById("top");
      const coverPassed = cover
        ? cover.getBoundingClientRect().bottom <= 80
        : true;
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
      className={`fixed bottom-3 left-1/2 -translate-x-1/2 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:right-5 lg:top-1/2 lg:-translate-y-1/2 z-40 flex flex-row lg:flex-col items-center gap-1.5 lg:gap-2 rounded-full border border-hairline bg-white/86 backdrop-blur-md px-2.5 py-1.5 lg:px-1.5 lg:py-2.5 shadow-[0_8px_28px_rgba(9,12,12,0.08)] transition-all duration-300 ${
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
            className="group relative flex h-6 w-6 items-center justify-center"
          >
            {/* Refined Floating Label Tooltip to the Left (Desktop) */}
            <span className="pointer-events-none absolute right-9 hidden lg:block whitespace-nowrap rounded-md bg-ink px-2.5 py-1 text-[11px] font-medium text-white shadow-md opacity-0 transition-all duration-200 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0">
              {sec.label}
            </span>

            {/* Dot Indicator: Soft Gray -> Glowing FastAPI Green */}
            <motion.span
              animate={{
                scale: isActive ? 1.2 : 1,
              }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              className={`block rounded-full transition-colors duration-250 ${
                isActive
                  ? "h-2.5 w-2.5 bg-brand-500 ring-4 ring-brand-500/20 shadow-[0_0_10px_rgba(4,150,136,0.65)]"
                  : "h-2 w-2 bg-neutral-300 group-hover:bg-ink-muted"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
