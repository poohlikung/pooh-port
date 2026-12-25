"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FolderGit2,
  Building2,
  BookOpen,
  SearchCheck,
  BrainCircuit,
  Bot,
  Wrench,
  BellRing,
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Play,
} from "lucide-react";
import ProjectTechIcons from "./ProjectTechIcons";
import SpotlightSurface from "./SpotlightSurface";

const ICON_MAP = {
  Building2,
  BookOpen,
  SearchCheck,
  BrainCircuit,
  Bot,
  Wrench,
  BellRing,
};

export default function ProjectCard({
  project,
  labels,
  bentoLayout = "standard",
  onSelect,
}) {
  const Icon = ICON_MAP[project.icon] || FolderGit2;
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const isHorizontal = bentoLayout === "horizontal";
  const isWide = bentoLayout === "wide";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <SpotlightSurface
        as="article"
        className={`group swiss-card flex h-full rounded-2xl ${
          isPlayingVideo ? "" : "hover:-translate-y-1"
        } ${isHorizontal ? "flex-col md:flex-row" : "flex-col"}`}
      >
        {/* Visual Preview Stage */}
        <div
          className={`relative z-10 overflow-hidden bg-gradient-to-br ${
            project.gradient
          } flex flex-col justify-between ${
            isHorizontal
              ? "h-60 sm:h-72 md:h-auto md:w-[54%] md:shrink-0 border-b md:border-b-0 md:border-r border-hairline"
              : isWide
              ? "h-56 sm:h-64 border-b border-hairline"
              : "h-52 sm:h-56 border-b border-hairline"
          } ${isPlayingVideo ? "p-0 bg-ink" : "p-4"}`}
        >
          {project.youtubeId && isPlayingVideo ? (
            <iframe
              src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
              title={`วิดีโอสาธิต ${project.title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full min-h-[240px] border-0"
            />
          ) : (
            <>
              {project.image ? (
                <>
                  {project.imageBg && (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 ${project.imageBg}`}
                    />
                  )}
                  <Image
                    src={project.image}
                    alt={`ภาพผลงาน ${project.title}`}
                    fill
                    sizes={
                      isHorizontal || isWide
                        ? "(max-width: 768px) 95vw, 680px"
                        : "(max-width: 768px) 95vw, 480px"
                    }
                    className={`${
                      project.imageFit === "contain"
                        ? "object-contain p-2"
                        : `object-cover ${
                            project.youtubeId ? "object-center" : "object-top"
                          }`
                    } transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 ${
                      project.imageFit === "contain"
                        ? "bg-gradient-to-b from-black/35 via-transparent to-black/15"
                        : "bg-gradient-to-b from-black/50 via-black/10 to-black/35"
                    }`}
                  />
                </>
              ) : (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-grid-dark opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 bottom-4 opacity-15 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                  >
                    <Icon className="h-24 w-24 text-brand-300" />
                  </div>
                </>
              )}

              {/* Refined Optical-Glass Metadata Pills */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink/70 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono font-medium text-white tabular-nums">
                  <Calendar
                    className="h-3 w-3 text-brand-300"
                    aria-hidden="true"
                  />
                  {project.year}
                </span>
                <span className="rounded-full border border-white/15 bg-brand-600/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white">
                  {project.metric}
                </span>
              </div>

              {/* Inline Video Play Trigger or Hardware Icon */}
              {project.youtubeId ? (
                <button
                  type="button"
                  onClick={() => setIsPlayingVideo(true)}
                  aria-label={`เล่นวิดีโอ ${project.title}`}
                  className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center"
                >
                  <span className="flex h-15 w-15 items-center justify-center rounded-full bg-white/95 text-ink shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition-all duration-200 hover:scale-108 hover:bg-brand-600 hover:text-white">
                    <Play
                      className="h-6 w-6 fill-current translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              ) : (
                !project.image && (
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 backdrop-blur-md text-brand-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                )
              )}
            </>
          )}
        </div>

        {/* Card Body (No accent subtitle line under title, per user instruction) */}
        <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="text-xl sm:text-[1.35rem] font-bold tracking-[-0.02em] text-ink group-hover:text-brand-700 transition-colors duration-200">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm sm:text-[0.95rem] leading-[1.7] text-ink-muted flex-1">
            {project.summary}
          </p>

          {/* Icon-Only Tech Stack Row */}
          <div className="mt-5">
            <ProjectTechIcons items={project.tech} size="sm" />
          </div>

          {/* Clean Swiss Action Footer */}
          <div className="mt-5 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-ink hover:bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-200"
            >
              <span>{labels.viewDetails}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-brand-200 bg-brand-50/80 hover:border-brand-600 hover:bg-brand-600 px-3 py-2 text-xs font-semibold text-brand-700 hover:text-white transition-colors duration-200"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{labels.demoLink}</span>
                </a>
              )}

              {project.videoUrl && (
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-brand-200 bg-brand-50/80 hover:border-brand-600 hover:bg-brand-600 px-3 py-2 text-xs font-semibold text-brand-700 hover:text-white transition-colors duration-200"
                >
                  <Play
                    className="h-3.5 w-3.5 fill-current"
                    aria-hidden="true"
                  />
                  <span>{labels.videoLink}</span>
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-hairline hover:border-ink bg-white px-3 py-2 text-xs font-semibold text-ink-muted hover:text-ink transition-colors duration-200"
              >
                <span>{labels.githubLink}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </SpotlightSurface>
    </motion.div>
  );
}
