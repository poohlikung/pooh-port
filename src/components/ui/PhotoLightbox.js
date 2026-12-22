"use client";

import { useEffect } from "react";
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
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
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
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-3 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[94dvh] flex flex-col"
          >
            {/* Top Bar */}
            <div className="mb-3 flex items-center justify-between gap-2 text-white">
              <span className="rounded-full bg-maroon-800/90 border border-maroon-500/40 px-3 py-1 text-xs font-mono">
                {activeIndex + 1} / {items.length} • {activePhoto.tag}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="ปิดภาพขยาย"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 hover:bg-maroon-800 text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Flexible Stage supporting both Landscape & Tall Portrait Screenshots */}
            <div className="relative h-[56dvh] sm:h-[66dvh] w-full overflow-hidden rounded-2xl bg-neutral-950 border border-white/15 shadow-2xl">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="(max-width: 1024px) 95vw, 900px"
                className="object-contain bg-black p-1 sm:p-2"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="ภาพก่อนหน้า"
                    className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/70 hover:bg-maroon-800 text-white border border-white/15 backdrop-blur-sm transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="ภาพถัดไป"
                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/70 hover:bg-maroon-800 text-white border border-white/15 backdrop-blur-sm transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="mt-3 sm:mt-4 rounded-2xl bg-neutral-900/90 border border-white/10 p-4 sm:p-5 text-white">
              <h3 className="text-sm sm:text-lg font-bold">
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
