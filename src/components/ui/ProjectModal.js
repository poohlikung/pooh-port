"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, Play, X } from "lucide-react";
import ProjectTechIcons from "./ProjectTechIcons";

export default function ProjectModal({ project, labels, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-3xl bg-white border border-neutral-200 shadow-2xl"
          >
            {/* Modal Banner */}
            <div
              className={`relative bg-gradient-to-br ${project.gradient} p-5 sm:p-8 text-white`}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label={labels.close}
                className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/35 hover:bg-black/60 text-white backdrop-blur-md transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-12">
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                  {project.year}
                </span>
                <span className="rounded-full bg-black/40 px-3 py-1 text-xs font-semibold">
                  {project.metric}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 text-xl sm:text-3xl font-extrabold"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-xs sm:text-base text-white/85">
                {project.subtitle}
              </p>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-8">
              {/* Embedded YouTube Player OR Website Screenshot Preview */}
              {project.youtubeId ? (
                <div className="mb-6 overflow-hidden rounded-2xl border border-neutral-200 shadow-sm bg-black">
                  <div className="relative aspect-video w-full">
                    <iframe
                      src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0`}
                      title={`วิดีโอสาธิต ${project.title}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                </div>
              ) : (
                project.image && (
                  <div className="mb-6 overflow-hidden rounded-2xl border border-neutral-200 shadow-sm bg-neutral-100">
                    <div className="relative aspect-[16/9] w-full">
                      <Image
                        src={project.image}
                        alt={`ตัวอย่างหน้าเว็บ ${project.title}`}
                        fill
                        sizes="(max-width: 768px) 95vw, 640px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                )
              )}

              <p className="text-sm sm:text-base leading-relaxed text-neutral-700">
                {project.details}
              </p>

              {/* Highlights */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  {labels.highlightsTitle}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-neutral-800"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-maroon-800" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Icon-Only Tech Stack */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                  {labels.techTitle}
                </h4>
                <ProjectTechIcons items={project.tech} size="md" />
              </div>

              {/* Modal Footer */}
              <div className="mt-7 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-5 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto cursor-pointer rounded-xl px-4 py-3 sm:py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors"
                >
                  {labels.close}
                </button>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 px-5 py-3 sm:py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 text-maroon-300" />
                    <span>{labels.demoModalLink}</span>
                  </a>
                )}

                {project.videoUrl && (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 px-5 py-3 sm:py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <Play className="h-4 w-4 fill-maroon-400 text-maroon-400" />
                    <span>{labels.videoModalLink}</span>
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-maroon-800 hover:bg-maroon-900 px-5 py-3 sm:py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>{labels.githubModalLink}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
