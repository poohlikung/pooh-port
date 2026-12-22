"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, Expand } from "lucide-react";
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
    <section id="gallery" className="relative py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          icon={Camera}
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
        />

        {/* Bento Photo Grid */}
        <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-5 sm:grid-cols-2 md:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className={`group relative cursor-pointer overflow-hidden rounded-3xl bg-neutral-900 border border-neutral-200 text-left shadow-sm hover:shadow-xl hover:border-maroon-800/60 transition-all ${item.span} ${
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
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

              <div className="absolute inset-x-3.5 sm:inset-x-4 top-3.5 sm:top-4 flex items-center justify-between gap-2">
                <span className="rounded-full bg-maroon-900/90 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] sm:text-xs font-semibold text-white">
                  {item.tag}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 backdrop-blur-md text-white group-hover:bg-maroon-800 group-hover:scale-110 transition-all">
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="absolute inset-x-4 sm:inset-x-5 bottom-4 sm:bottom-5">
                <h3 className="text-sm sm:text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs sm:text-sm text-neutral-200/90">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modular Photo Lightbox */}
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
