"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Expand } from "lucide-react";
import { EXPERIENCES, SITE_CONTENT } from "@/data";
import { PhotoLightbox, SectionHeading, TikTokShowcase } from "@/components/ui";

export default function ExperienceSection() {
  const t = SITE_CONTENT.experience;

  const [lightboxState, setLightboxState] = useState({
    items: null,
    index: null,
  });

  const openPhoto = (photos, index) => {
    setLightboxState({ items: photos, index });
  };

  const closePhoto = () => {
    setLightboxState({ items: null, index: null });
  };

  const goNext = () => {
    setLightboxState((prev) =>
      prev.items && prev.index !== null
        ? { ...prev, index: (prev.index + 1) % prev.items.length }
        : prev
    );
  };

  const goPrev = () => {
    setLightboxState((prev) =>
      prev.items && prev.index !== null
        ? {
            ...prev,
            index: (prev.index - 1 + prev.items.length) % prev.items.length,
          }
        : prev
    );
  };

  return (
    <section
      id="experience"
      className="relative py-16 sm:py-24 bg-neutral-50 border-y border-neutral-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
          align="center"
        />

        {/* Sharp Architectural Timeline */}
        <div className="relative mt-12 pl-5 sm:pl-10">
          <div className="absolute left-1.5 sm:left-3.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-maroon-800 via-neutral-950 to-neutral-300" />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                <span className="absolute -left-[20px] sm:-left-[34px] top-7 flex h-3.5 w-3.5 sm:h-4 sm:w-4 items-center justify-center bg-maroon-800 ring-4 ring-neutral-50" />

                <div className="bg-white border border-neutral-200 border-l-4 border-l-maroon-800 p-5 sm:p-7 shadow-sm hover:border-maroon-800 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center bg-neutral-950 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      {exp.badge}
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-bold text-maroon-800">
                      {exp.year}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg sm:text-xl font-extrabold text-neutral-950">
                    {exp.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-maroon-800">
                    {exp.role}
                  </p>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">
                    {exp.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-neutral-100 border border-neutral-200 px-2.5 py-1 text-xs font-medium text-neutral-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-maroon-800 hover:text-neutral-950"
                      >
                        <span>{t.visitChannel}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  {/* Interactive Clickable Photo Grid */}
                  {exp.photos && (
                    <div
                      className={`mt-5 grid gap-2.5 sm:gap-3 ${
                        exp.photos.length === 1
                          ? "grid-cols-1 max-w-md"
                          : "grid-cols-2 sm:grid-cols-4"
                      }`}
                    >
                      {exp.photos.map((photo, photoIdx) => (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => openPhoto(exp.photos, photoIdx)}
                          aria-label={`ดูภาพ ${photo.title}`}
                          className={`group/photo relative cursor-pointer overflow-hidden bg-neutral-100 border border-neutral-200 hover:border-maroon-800 text-left shadow-xs hover:shadow-md transition-all ${
                            exp.photos.length === 1
                              ? "aspect-[16/10]"
                              : "aspect-[4/3]"
                          }`}
                        >
                          <Image
                            src={photo.src}
                            alt={photo.title}
                            fill
                            sizes={
                              exp.photos.length === 1
                                ? "(max-width: 640px) 92vw, 448px"
                                : "(max-width: 640px) 45vw, 220px"
                            }
                            className={`object-cover ${
                              photo.objectPosition || "object-center"
                            } transition-transform duration-500 group-hover/photo:scale-105`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-75 group-hover/photo:opacity-90 transition-opacity" />
                          <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center bg-black/60 text-white opacity-85 group-hover/photo:bg-maroon-800 group-hover/photo:opacity-100 transition-colors">
                            <Expand className="h-3.5 w-3.5" />
                          </span>
                          <span className="absolute inset-x-2.5 bottom-2 line-clamp-1 text-[11px] font-semibold text-white">
                            {photo.tag}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* TikTok Profile + 3 Video Clips Showcase */}
                  {exp.tiktokShowcase && (
                    <TikTokShowcase
                      showcase={exp.tiktokShowcase}
                      onOpenProfile={openPhoto}
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox for Experience Photos */}
      <PhotoLightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={closePhoto}
        onPrev={goPrev}
        onNext={goNext}
      />
    </section>
  );
}
