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

export default function ProjectCard({ project, labels, onSelect }) {
  const Icon = ICON_MAP[project.icon] || FolderGit2;
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 10 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      whileHover={isPlayingVideo ? undefined : { y: -5 }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-neutral-200 shadow-sm hover:shadow-xl hover:shadow-neutral-950/10 hover:border-maroon-800/60 transition-all"
    >
      {/* Visual Header: Inline YouTube Player, Website Preview Image, or Gradient Banner */}
      <div
        className={`relative h-44 sm:h-48 overflow-hidden bg-gradient-to-br ${project.gradient} flex flex-col justify-between ${
          isPlayingVideo ? "p-0 bg-black" : "p-4 sm:p-5"
        }`}
      >
        {project.youtubeId && isPlayingVideo ? (
          <iframe
            src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
            title={`วิดีโอสาธิต ${project.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <>
            {project.image ? (
              <>
                <Image
                  src={project.image}
                  alt={`ภาพผลงาน ${project.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`object-cover ${
                    project.youtubeId ? "object-center" : "object-top"
                  } transition-transform duration-700 group-hover:scale-105`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/40" />
              </>
            ) : (
              <>
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 rounded-full bg-maroon-500/20 blur-xl transition-transform duration-500 group-hover:scale-125" />
                <div className="pointer-events-none absolute right-4 bottom-3 opacity-15 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon className="h-16 w-16 sm:h-20 sm:w-20 text-white" />
                </div>
              </>
            )}

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold text-white">
                <Calendar className="h-3 w-3" />
                {project.year}
              </span>
              <span className="rounded-full bg-maroon-900/90 backdrop-blur-md border border-white/15 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold text-white">
                {project.metric}
              </span>
            </div>

            {/* Play Overlay Button for YouTube Video Projects */}
            {project.youtubeId ? (
              <button
                type="button"
                onClick={() => setIsPlayingVideo(true)}
                aria-label={`เล่นวิดีโอ ${project.title}`}
                className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-maroon-800/95 hover:bg-maroon-700 text-white shadow-xl ring-4 ring-white/25 transition-transform duration-300 hover:scale-110">
                  <Play className="h-6 w-6 fill-white translate-x-0.5" />
                </span>
              </button>
            ) : (
              !project.image && (
                <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md border border-white/15 text-white shadow-sm">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
              )
            )}
          </>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-neutral-950 group-hover:text-maroon-800 transition-colors">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 flex-1">
          {project.summary}
        </p>

        {/* Icon-Only Tech Stack Row */}
        <div className="mt-4 sm:mt-5">
          <ProjectTechIcons items={project.tech} size="sm" />
        </div>

        {/* Action Row */}
        <div className="mt-5 pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-neutral-950 hover:bg-maroon-800 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors"
          >
            <span>{labels.viewDetails}</span>
          </button>

          <div className="flex items-center gap-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl bg-maroon-50 hover:bg-maroon-800 border border-maroon-200 hover:border-maroon-800 px-3 py-2 text-xs font-semibold text-maroon-900 hover:text-white transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{labels.demoLink}</span>
              </a>
            )}

            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl bg-maroon-50 hover:bg-maroon-800 border border-maroon-200 hover:border-maroon-800 px-3 py-2 text-xs font-semibold text-maroon-900 hover:text-white transition-colors"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{labels.videoLink}</span>
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-1.5 py-2 text-xs font-semibold text-neutral-600 hover:text-maroon-800 transition-colors"
            >
              <span>{labels.githubLink}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
