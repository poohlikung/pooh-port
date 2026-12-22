"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function PhotoLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const previouslyFocused = document.activeElement;
    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
  }, [activeIndex, onClose, onNext, onPrev]);

  const activePhoto =
    activeIndex !== null && items ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {activePhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.16 } }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/92 backdrop-blur-xs p-3 sm:p-8"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[94dvh] flex flex-col"
          >
            {/* Top Bar */}
            <div className="mb-3 flex items-center justify-between gap-2 text-white">
              <span className="border-2 border-ink bg-brand-500 px-3 py-1 text-xs font-mono font-extrabold text-ink shadow-[3px_3px_0px_#ffffff]">
                {activeIndex + 1} / {items.length} • {activePhoto.tag}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="ปิดภาพขยาย"
                className="flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-ink bg-white hover:bg-brand-500 text-ink shadow-[3px_3px_0px_#049688] transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Sharp Stage supporting both Landscape & Tall Portrait Screenshots */}
            <div className="relative h-[56dvh] sm:h-[66dvh] w-full overflow-hidden border-2 border-brand-500 bg-ink shadow-[8px_8px_0px_#049688]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="(max-width: 1024px) 95vw, 900px"
                className="object-contain bg-ink p-1 sm:p-2"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="ภาพก่อนหน้า"
                    className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-ink bg-white hover:bg-brand-500 text-ink shadow-[3px_3px_0px_#070909] transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="ภาพถัดไป"
                    className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-ink bg-white hover:bg-brand-500 text-ink shadow-[3px_3px_0px_#070909] transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="mt-3 sm:mt-4 border-2 border-white/25 bg-ink-soft p-4 sm:p-5 text-white shadow-[5px_5px_0px_#049688]">
              <h3 className="text-sm sm:text-lg font-extrabold">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {activePhoto.caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
