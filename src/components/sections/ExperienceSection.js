"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Expand } from "lucide-react";
import { EXPERIENCES, SITE_CONTENT } from "@/data";
import {
  PhotoLightbox,
  SectionHeading,
  SpotlightSurface,
  TikTokShowcase,
} from "@/components/ui";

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
      className="relative py-12 sm:py-16 bg-paper border-b border-hairline"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
          align="left"
        />

        {/* Rounded Swiss Timeline + Individual Spotlight Cards */}
        <div className="relative mt-8 sm:mt-10 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[15px] top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-brand-500 via-hairline-strong to-hairline"
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="relative">
                {/* Rounded Glowing FastAPI-Green Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] sm:-left-[31px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-brand-500 ring-4 ring-paper shadow-[0_0_10px_rgba(4,150,136,0.45)]"
                />

                <SpotlightSurface
                  as="article"
                  className="swiss-card rounded-2xl border-l-[3px] border-l-brand-500 p-5 sm:p-7"
                >
                  <div className="relative z-10">
                    {/* Top Metadata Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
                        {exp.badge}
                      </span>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-brand-700 tabular-nums">
                        {exp.year}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-lg sm:text-xl font-bold tracking-[-0.02em] text-ink">
                      {exp.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-brand-700">
                      {exp.role}
                    </p>
                    <p className="mt-3 max-w-[70ch] text-sm sm:text-base leading-[1.7] text-ink-muted">
                      {exp.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-hairline bg-paper px-3 py-1 text-xs font-medium text-ink-muted"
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
                          className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50/80 hover:border-brand-600 hover:bg-brand-600 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-brand-700 hover:text-white transition-colors duration-200"
                        >
                          <span>{t.visitChannel}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    {/* Interactive Rounded Photo Grid */}
                    {exp.photos && (
                      <div
                        className={`mt-5 grid gap-3 ${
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
                            className={`group/photo relative cursor-pointer overflow-hidden rounded-xl border border-hairline hover:border-brand-500/70 bg-paper text-left shadow-[0_1px_2px_rgba(9,12,12,0.04)] hover:shadow-[0_14px_30px_-14px_rgba(9,12,12,0.22)] hover:-translate-y-0.5 transition-all duration-200 ${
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
                              } transition-transform duration-500 ease-out group-hover/photo:scale-105`}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 group-hover/photo:opacity-95 transition-opacity" />
                            <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-lg bg-black/50 backdrop-blur-md text-white opacity-90 group-hover/photo:bg-brand-600 group-hover/photo:opacity-100 transition-colors">
                              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span className="absolute inset-x-2.5 bottom-2 line-clamp-1 text-[11px] font-medium text-white">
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
                </SpotlightSurface>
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
