"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS, SITE_CONTENT } from "@/data";
import { ProjectCard, ProjectModal, SectionHeading } from "@/components/ui";

const FILTER_KEYS = ["all", "web", "ai", "robotics"];

function getBentoSpan(index, total) {
  if (total === 1) return { span: "md:col-span-12", layout: "horizontal" };
  if (total === 2) return { span: "md:col-span-6", layout: "standard" };
  if (total === 3) {
    return index === 0
      ? { span: "md:col-span-12", layout: "horizontal" }
      : { span: "md:col-span-6", layout: "standard" };
  }
  const pattern = [
    { span: "md:col-span-7", layout: "wide" },
    { span: "md:col-span-5", layout: "standard" },
    { span: "md:col-span-5", layout: "standard" },
    { span: "md:col-span-7", layout: "wide" },
    { span: "md:col-span-5", layout: "standard" },
    { span: "md:col-span-7", layout: "wide" },
  ];
  return pattern[index % pattern.length];
}

export default function ProjectsSection() {
  const t = SITE_CONTENT.projects;

  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 bg-white border-b border-hairline"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Heading + Sleek Gliding Segmented Control */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            subtitle={t.subtitle}
            align="left"
            className="lg:max-w-xl"
          />

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 self-start lg:self-end shrink-0 w-full sm:w-auto">
            <div
              role="tablist"
              aria-label="หมวดหมู่ผลงาน"
              className="grid grid-cols-2 sm:inline-flex items-center gap-1 rounded-xl sm:rounded-full border border-hairline bg-paper p-1 w-full sm:w-auto shrink-0"
            >
              {FILTER_KEYS.map((key) => {
                const isActive = activeFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(key)}
                    className={`relative z-10 cursor-pointer whitespace-nowrap px-3.5 py-2 text-xs sm:text-sm font-medium text-center transition-colors duration-200 ${
                      isActive
                        ? "text-ink font-semibold"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 -z-10 rounded-lg sm:rounded-full border border-hairline bg-white shadow-[0_2px_8px_rgba(9,12,12,0.06)]"
                      />
                    )}
                    {t.filters[key]}
                  </button>
                );
              })}
            </div>

            <span
              aria-live="polite"
              className="inline-flex shrink-0 items-center self-start sm:self-center whitespace-nowrap rounded-full border border-hairline bg-paper px-3 py-1.5 font-mono text-xs font-medium text-ink-muted tabular-nums"
            >
              {filteredProjects.length} โปรเจกต์
            </span>
          </div>
        </div>

        {/* Editorial Bento Grid */}
        <motion.div
          layout
          className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const { span, layout } = getBentoSpan(
                index,
                filteredProjects.length
              );
              return (
                <div key={project.id} className={span}>
                  <ProjectCard
                    project={project}
                    labels={t}
                    bentoLayout={layout}
                    onSelect={setSelectedProject}
                  />
                </div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        labels={t}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
