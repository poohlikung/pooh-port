"use client";

import Image from "next/image";
import { Play, Heart, Expand, ArrowUpRight } from "lucide-react";

export default function TikTokShowcase({ showcase, onOpenProfile }) {
  const { profile, clips } = showcase;

  return (
    <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
      {/* Channel Profile Screenshot Card (click to zoom in Lightbox) */}
      <button
        type="button"
        onClick={() => onOpenProfile([profile], 0)}
        aria-label={`ดูภาพ ${profile.title}`}
        className="group/profile relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl bg-neutral-100 border border-neutral-200 hover:border-maroon-800 text-left shadow-xs hover:shadow-lg transition-all"
      >
        <Image
          src={profile.src}
          alt={profile.title}
          fill
          sizes="(max-width: 640px) 45vw, 220px"
          className="object-cover object-top transition-transform duration-500 group-hover/profile:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

        <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1">
          <span className="rounded-full bg-maroon-800/95 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-white">
            โปรไฟล์ช่อง
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white group-hover/profile:bg-maroon-800 transition-colors">
            <Expand className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="absolute inset-x-2.5 bottom-2.5 text-white">
          <p className="text-xs sm:text-sm font-bold leading-snug">
            PoohSamurai
          </p>
          <p className="mt-0.5 text-[10px] sm:text-[11px] text-neutral-200">
            {profile.stats}
          </p>
        </div>
      </button>

      {/* 3 Clickable TikTok Video Cards */}
      {clips.map((clip) => (
        <a
          key={clip.id}
          href={clip.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`ดูคลิป TikTok: ${clip.title}`}
          className="group/clip relative aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-950 border border-neutral-200 hover:border-maroon-800 text-left shadow-xs hover:shadow-lg transition-all"
        >
          <Image
            src={clip.thumbnail}
            alt={clip.title}
            fill
            sizes="(max-width: 640px) 45vw, 220px"
            className="object-cover object-center transition-transform duration-500 group-hover/clip:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/15 group-hover/clip:from-black/95 transition-colors" />

          {/* Top Stats Pill */}
          <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 px-2 py-0.5 text-[10px] sm:text-[11px] font-mono font-semibold text-white">
              <Play className="h-2.5 w-2.5 fill-white" />
              {clip.views}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 px-2 py-0.5 text-[10px] sm:text-[11px] font-mono font-semibold text-white">
              <Heart className="h-2.5 w-2.5 fill-maroon-500 text-maroon-500" />
              {clip.likes}
            </span>
          </div>

          {/* Center Play Button */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm border border-white/25 text-white shadow-md transition-all duration-300 group-hover/clip:scale-110 group-hover/clip:bg-maroon-800 group-hover/clip:border-maroon-400">
              <Play className="h-5 w-5 fill-white translate-x-0.5" />
            </span>
          </div>

          {/* Bottom Title & External Link Cue */}
          <div className="absolute inset-x-2.5 bottom-2.5 text-white">
            <p className="line-clamp-2 text-xs sm:text-sm font-bold leading-snug">
              {clip.title}
            </p>
            <span className="mt-1 inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-maroon-200 group-hover/clip:text-white transition-colors">
              <span>ดูคลิปบน TikTok</span>
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
