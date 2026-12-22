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
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Play,
} from "lucide-react";
import ProjectTechIcons from "./ProjectTechIcons";

const ICON_MAP = {
  Building2,
  BookOpen,
  SearchCheck,
  BrainCircuit,
  Bot,
  Wrench,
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
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className={`group flex h-full overflow-hidden border-2 border-ink bg-white shadow-[6px_6px_0px_#070909] transition-all duration-150 ${
        isPlayingVideo
          ? ""
          : "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#049688]"
      } ${isHorizontal ? "flex-col md:flex-row" : "flex-col"}`}
    >
      {/* Visual Stage */}
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${
          project.gradient
        } flex flex-col justify-between ${
          isHorizontal
            ? "h-60 sm:h-72 md:h-auto md:w-[54%] md:shrink-0 border-b-2 md:border-b-0 md:border-r-2 border-ink"
            : isWide
            ? "h-56 sm:h-64 border-b-2 border-ink"
            : "h-52 sm:h-56 border-b-2 border-ink"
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
                <Image
                  src={project.image}
                  alt={`ภาพผลงาน ${project.title}`}
                  fill
                  sizes={
                    isHorizontal || isWide
                      ? "(max-width: 768px) 95vw, 680px"
                      : "(max-width: 768px) 95vw, 480px"
                  }
                  className={`object-cover ${
                    project.youtubeId ? "object-center" : "object-top"
                  } transition-transform duration-500 group-hover:scale-[1.04]`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/45" />
              </>
            ) : (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 bottom-4 opacity-20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                >
                  <Icon className="h-24 w-24 text-brand-300" />
                </div>
              </>
            )}

            {/* Top Graphic Stamps */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 border-2 border-ink bg-ink px-2.5 py-1 text-[11px] font-mono font-bold text-white shadow-[2px_2px_0px_#049688]">
                <Calendar className="h-3 w-3 text-brand-400" aria-hidden="true" />
                {project.year}
              </span>
              <span className="border-2 border-ink bg-brand-500 px-2.5 py-1 text-[11px] font-extrabold text-ink shadow-[2px_2px_0px_#070909]">
                {project.metric}
              </span>
            </div>

            {/* Inline Video Play Trigger or Hardware Badge */}
            {project.youtubeId ? (
              <button
                type="button"
                onClick={() => setIsPlayingVideo(true)}
                aria-label={`เล่นวิดีโอ ${project.title}`}
                className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-white text-ink shadow-[4px_4px_0px_#070909] transition-all duration-150 hover:scale-105 hover:bg-brand-500 hover:shadow-[6px_6px_0px_#070909]">
                  <Play
                    className="h-7 w-7 fill-current translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            ) : (
              !project.image && (
                <div className="relative flex h-12 w-12 items-center justify-center border-2 border-white/30 bg-ink/80 text-brand-300 shadow-[3px_3px_0px_#049688]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
              )
            )}
          </>
        )}
      </div>

      {/* Card Body (No accent subtitle under title, per user instruction) */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink group-hover:text-brand-600 transition-colors">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm sm:text-[0.95rem] leading-[1.65] text-ink-muted flex-1">
          {project.summary}
        </p>

        {/* Icon-Only Tech Stack Row */}
        <div className="mt-5">
          <ProjectTechIcons items={project.tech} size="sm" />
        </div>

        {/* Neo-Editorial Action Bar */}
        <div className="mt-5 pt-4 border-t-2 border-ink/10 flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-ink bg-ink hover:bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-[3px_3px_0px_#049688] neo-press"
          >
            <span>{labels.viewDetails}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-2 border-ink bg-brand-50 hover:bg-brand-500 px-3 py-2 text-xs font-bold text-ink shadow-[2px_2px_0px_#070909] neo-press"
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
                className="inline-flex items-center gap-1 border-2 border-ink bg-brand-50 hover:bg-brand-500 px-3 py-2 text-xs font-bold text-ink shadow-[2px_2px_0px_#070909] neo-press"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{labels.videoLink}</span>
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border-2 border-ink bg-white hover:bg-ink px-3 py-2 text-xs font-bold text-ink hover:text-white shadow-[2px_2px_0px_#070909] neo-press"
            >
              <span>{labels.githubLink}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
