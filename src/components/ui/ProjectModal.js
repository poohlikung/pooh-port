"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Play,
  X,
} from "lucide-react";
import ProjectTechIcons from "./ProjectTechIcons";

export default function ProjectModal({ project, labels, onClose }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement;
    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.16 } }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/85 backdrop-blur-xs p-3 sm:p-4"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 12,
              transition: { duration: 0.16 },
            }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto border-2 border-ink bg-white shadow-[10px_10px_0px_#049688]"
          >
            {/* Modal Header Banner */}
            <div
              className={`relative border-b-2 border-ink bg-gradient-to-br ${project.gradient} p-5 sm:p-8 text-white`}
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={labels.close}
                className="absolute right-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-ink bg-white hover:bg-brand-500 text-ink shadow-[3px_3px_0px_#070909] transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-14">
                <span className="border-2 border-ink bg-ink px-3 py-1 text-xs font-mono font-bold text-white">
                  {project.year}
                </span>
                <span className="border-2 border-ink bg-brand-500 px-3 py-1 text-xs font-extrabold text-ink">
                  {project.metric}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm sm:text-base text-white/90">
                {project.subtitle}
              </p>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-8 bg-paper">
              {project.youtubeId ? (
                <div className="mb-6 overflow-hidden border-2 border-ink bg-ink shadow-[5px_5px_0px_#070909]">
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
                  <div className="mb-6 overflow-hidden border-2 border-ink bg-white shadow-[5px_5px_0px_#070909]">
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

              <p className="text-sm sm:text-base leading-[1.7] text-ink-muted">
                {project.details}
              </p>

              {/* Highlights */}
              <div className="mt-6 border-2 border-ink bg-white p-4 sm:p-5 shadow-[4px_4px_0px_#070909]">
                <h4 className="text-xs font-extrabold tracking-wide text-brand-700">
                  {labels.highlightsTitle}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 mt-0.5 text-brand-600"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Icon-Only Tech Stack */}
              <div className="mt-6">
                <h4 className="text-xs font-extrabold tracking-wide text-ink-muted mb-3">
                  {labels.techTitle}
                </h4>
                <ProjectTechIcons items={project.tech} size="md" />
              </div>

              {/* Modal Footer */}
              <div className="mt-7 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-5 border-t-2 border-ink/15">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto cursor-pointer border-2 border-ink bg-white hover:bg-neutral-100 px-4 py-2.5 text-sm font-bold text-ink neo-press"
                >
                  {labels.close}
                </button>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 border-2 border-ink bg-ink hover:bg-neutral-800 px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0px_#049688] neo-press"
                  >
                    <ExternalLink
                      className="h-4 w-4 text-brand-400"
                      aria-hidden="true"
                    />
                    <span>{labels.demoModalLink}</span>
                  </a>
                )}

                {project.videoUrl && (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 border-2 border-ink bg-ink hover:bg-neutral-800 px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0px_#049688] neo-press"
                  >
                    <Play
                      className="h-4 w-4 fill-brand-400 text-brand-400"
                      aria-hidden="true"
                    />
                    <span>{labels.videoModalLink}</span>
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 border-2 border-ink bg-brand-600 hover:bg-brand-700 px-5 py-2.5 text-sm font-bold text-white shadow-[3px_3px_0px_#070909] neo-press"
                >
                  <span>{labels.githubModalLink}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
