"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS, SITE_CONTENT } from "@/data";
import { ProjectCard, ProjectModal, SectionHeading } from "@/components/ui";

const FILTER_KEYS = ["all", "web", "ai", "robotics"];

export default function ProjectsSection() {
  const t = SITE_CONTENT.projects;

  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const railRef = useRef(null);

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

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
        {/* Heading + Filter Tabs + Horizontal Scroll Arrows (mirrors Figma MY BEST EDITS) */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            subtitle={t.subtitle}
            align="left"
          />

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="หมวดหมู่ผลงาน"
              className="grid grid-cols-2 sm:inline-flex items-center gap-1 bg-neutral-100 p-1 border border-neutral-200 w-full sm:w-auto"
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
                      if (railRef.current) railRef.current.scrollTo({ left: 0, behavior: "smooth" });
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
                        className="absolute inset-0 -z-10 bg-maroon-800"
                      />
                    )}
                    {t.filters[key]}
                  </button>
                );
              })}
            </div>

            {/* Carousel Arrow Controls (Desktop/Tablet) */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail("prev")}
                aria-label="เลื่อนดูผลงานก่อนหน้า"
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-neutral-300 bg-white text-neutral-900 hover:border-maroon-800 hover:bg-maroon-800 hover:text-white transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail("next")}
                aria-label="เลื่อนดูผลงานถัดไป"
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-neutral-950 bg-neutral-950 text-white hover:border-maroon-800 hover:bg-maroon-800 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Showcase Rail (swipeable on mobile, arrow-scrollable on desktop like Figma MY BEST EDITS) */}
        <div className="relative mt-10">
          <motion.div
            ref={railRef}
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

          {/* Subtle progress / swipe cue for mobile */}
          <div className="mt-3 flex items-center justify-between text-xs text-neutral-400">
            <span className="font-mono">
              {filteredProjects.length} โปรเจกต์
            </span>
            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail("prev")}
                aria-label="เลื่อนซ้าย"
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-neutral-300 bg-white text-neutral-800"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail("next")}
                aria-label="เลื่อนขวา"
                className="flex h-8 w-8 cursor-pointer items-center justify-center border border-neutral-950 bg-neutral-950 text-white"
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
