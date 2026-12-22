"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderGit2 } from "lucide-react";
import { PROJECTS, SITE_CONTENT } from "@/data";
import { ProjectCard, ProjectModal, SectionHeading } from "@/components/ui";

const FILTER_KEYS = ["all", "web", "ai", "robotics"];

export default function ProjectsSection() {
  const t = SITE_CONTENT.projects;

  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading + Category Filter */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            icon={FolderGit2}
            eyebrow={t.eyebrow}
            title={t.title}
            subtitle={t.subtitle}
            className="max-w-2xl"
          />

          <div
            role="tablist"
            aria-label="หมวดหมู่ผลงาน"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1 rounded-2xl bg-neutral-100 p-1.5 border border-neutral-200 w-full sm:w-auto"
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
                  className={`relative z-10 cursor-pointer rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold text-center transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-neutral-600 hover:text-neutral-950"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-maroon-800 shadow-sm"
                    />
                  )}
                  {t.filters[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-8 sm:mt-10 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                labels={t}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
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
