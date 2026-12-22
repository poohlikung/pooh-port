"use client";

import { useState } from "react";
import Image from "next/image";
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
      className="relative py-16 sm:py-24 bg-paper bg-dot-grid border-b-2 border-ink"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
          align="left"
        />

        {/* Neo-Editorial Chronological Ledger */}
        <div className="relative mt-12 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-[3px] bg-ink"
          />

          <div className="space-y-7">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[24px] sm:-left-[34px] top-6 flex h-4 w-4 items-center justify-center border-2 border-ink bg-brand-500 shadow-[2px_2px_0px_#070909]"
                />

                <article className="border-2 border-ink bg-white shadow-[6px_6px_0px_#070909] transition-all duration-150 hover:shadow-[8px_8px_0px_#049688]">
                  {/* Crisp Top Metadata Header Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink bg-paper-alt px-5 sm:px-7 py-3">
                    <span className="inline-flex items-center border-2 border-ink bg-ink px-3 py-0.5 text-xs font-bold tracking-wide text-white">
                      {exp.badge}
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-extrabold text-brand-700">
                      {exp.year}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-7">
                    <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
                      {exp.title}
                    </h3>
                    <p className="mt-1 text-sm font-bold text-brand-700">
                      {exp.role}
                    </p>
                    <p className="mt-3 max-w-[68ch] text-sm sm:text-base leading-[1.7] text-ink-muted">
                      {exp.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border-2 border-ink/80 bg-paper px-2.5 py-1 text-xs font-bold text-ink"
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
                          className="inline-flex items-center gap-1.5 border-2 border-ink bg-brand-600 hover:bg-ink px-3.5 py-2 text-xs sm:text-sm font-bold text-white shadow-[3px_3px_0px_#070909] neo-press"
                        >
                          <span>{t.visitChannel}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    {/* Clickable Photo Grid */}
                    {exp.photos && (
                      <div
                        className={`mt-6 grid gap-3 sm:gap-3.5 ${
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
                            className={`group/photo relative cursor-pointer overflow-hidden border-2 border-ink bg-neutral-100 text-left shadow-[4px_4px_0px_#070909] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#049688] transition-all duration-150 ${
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
                                  : "(max-width: 640px) 45vw, 240px"
                              }
                              className={`object-cover ${
                                photo.objectPosition || "object-center"
                              } transition-transform duration-500 group-hover/photo:scale-105`}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 group-hover/photo:opacity-95 transition-opacity" />
                            <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center border border-white/30 bg-ink/80 text-white group-hover/photo:bg-brand-500 group-hover/photo:text-ink group-hover/photo:border-ink transition-colors">
                              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span className="absolute inset-x-2.5 bottom-2 line-clamp-1 text-[11px] font-bold text-white">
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
                </article>
              </div>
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
