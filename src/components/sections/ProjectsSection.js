"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS, SITE_CONTENT } from "@/data";
import { ProjectCard, ProjectModal, SectionHeading } from "@/components/ui";

const FILTER_KEYS = ["all", "web", "ai", "robotics"];

export default function ProjectsSection() {
  const t = SITE_CONTENT.projects;

  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const railRef = useRef(null);

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const updateScrollState = () => {
    const el = railRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    const raf = window.requestAnimationFrame(updateScrollState);
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [activeFilter]);

  const scrollRail = (direction) => {
    if (!railRef.current) return;
    const distance = Math.min(420, railRef.current.clientWidth * 0.85);
    railRef.current.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section id="projects" className="relative py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading + Filter Tabs (Arrows moved directly onto the project carousel below) */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            subtitle={t.subtitle}
            align="left"
          />

          <div
            role="tablist"
            aria-label="หมวดหมู่ผลงาน"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1 bg-neutral-100 p-1 border border-neutral-200 w-full sm:w-auto self-start lg:self-auto"
          >
            {FILTER_KEYS.map((key) => {
              const isActive = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(key);
                    if (railRef.current) {
                      railRef.current.scrollTo({ left: 0, behavior: "smooth" });
                    }
                  }}
                  className={`relative z-10 cursor-pointer px-3.5 py-2 text-xs sm:text-sm font-bold text-center transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-neutral-600 hover:text-neutral-950"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 bg-brand-500"
                    />
                  )}
                  {t.filters[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Showcase Rail with Left / Right Arrows positioned directly on the carousel */}
        <div className="relative mt-10">
          {/* Left Arrow positioned on the left edge of the project cards */}
          <button
            type="button"
            onClick={() => scrollRail("prev")}
            disabled={!canScrollLeft}
            aria-label="เลื่อนดูผลงานก่อนหน้า"
            className={`hidden sm:flex absolute -left-3 xl:-left-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center border border-neutral-200 bg-white/95 text-neutral-950 shadow-lg backdrop-blur-sm transition-all ${
              canScrollLeft
                ? "cursor-pointer opacity-100 hover:border-brand-500 hover:bg-brand-500 hover:text-white"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right Arrow positioned on the right edge of the project cards */}
          <button
            type="button"
            onClick={() => scrollRail("next")}
            disabled={!canScrollRight}
            aria-label="เลื่อนดูผลงานถัดไป"
            className={`hidden sm:flex absolute -right-3 xl:-right-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center border border-neutral-950 bg-neutral-950/95 text-white shadow-lg backdrop-blur-sm transition-all ${
              canScrollRight
                ? "cursor-pointer opacity-100 hover:border-brand-500 hover:bg-brand-500"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <motion.div
            ref={railRef}
            onScroll={updateScrollState}
            layout
            className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="w-[85vw] sm:w-[360px] lg:w-[385px] shrink-0 snap-start"
                >
                  <ProjectCard
                    project={project}
                    labels={t}
                    onSelect={setSelectedProject}
                  />
                </div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Bottom count + Mobile arrows */}
          <div className="mt-3 flex items-center justify-between text-xs text-neutral-400">
            <span className="font-mono">
              {filteredProjects.length} โปรเจกต์
            </span>
            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail("prev")}
                disabled={!canScrollLeft}
                aria-label="เลื่อนซ้าย"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-neutral-300 bg-white text-neutral-800 disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail("next")}
                disabled={!canScrollRight}
                aria-label="เลื่อนขวา"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-neutral-950 bg-neutral-950 text-white disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modular Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        labels={t}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
