"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { GALLERY_ITEMS, SITE_CONTENT } from "@/data";
import { PhotoLightbox, SectionHeading } from "@/components/ui";

export default function GallerySection() {
  const t = SITE_CONTENT.gallery;

  const [activeIndex, setActiveIndex] = useState(null);

  const goNext = () =>
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );

  const goPrev = () =>
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );

  return (
    <section
      id="gallery"
      className="relative py-16 sm:py-24 bg-white border-b border-hairline"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
          align="left"
        />

        {/* Refined Swiss Hairline Bento Photography Grid */}
        <div className="mt-10 sm:mt-12 grid gap-4 sm:gap-5 sm:grid-cols-2 md:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-hairline hover:border-brand-500/70 bg-ink text-left shadow-[0_1px_2px_rgba(9,12,12,0.04)] hover:shadow-[0_22px_48px_-20px_rgba(9,12,12,0.28)] hover:-translate-y-1 transition-all duration-300 ${item.span} ${
                item.span.includes("col-span-2")
                  ? "aspect-[16/10] md:aspect-[16/9]"
                  : "aspect-[16/10] sm:aspect-[4/3] md:aspect-auto md:min-h-[290px]"
              }`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes={
                  item.span.includes("col-span-2")
                    ? "(max-width: 768px) 100vw, 66vw"
                    : "(max-width: 768px) 100vw, 33vw"
                }
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

              <div className="absolute inset-x-3.5 sm:inset-x-4 top-3.5 sm:top-4 flex items-center justify-between gap-2">
                <span className="rounded-full border border-white/15 bg-brand-600/95 backdrop-blur-md px-3 py-1 text-[11px] sm:text-xs font-semibold text-white">
                  {item.tag}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/45 backdrop-blur-md text-white group-hover:bg-brand-600 transition-colors duration-200">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="absolute inset-x-4 sm:inset-x-5 bottom-4 sm:bottom-5">
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs sm:text-sm text-neutral-200/90 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Frosted Swiss Photo Lightbox */}
      <PhotoLightbox
        items={GALLERY_ITEMS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onPrev={goPrev}
        onNext={goNext}
      />
    </section>
  );
}
