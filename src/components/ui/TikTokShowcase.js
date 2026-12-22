import Image from "next/image";
import { Play, Heart, Expand, ArrowUpRight } from "lucide-react";

export default function TikTokShowcase({ showcase, onOpenProfile }) {
  const { profile, clips } = showcase;

  return (
    <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
      {/* Channel Profile Screenshot Card */}
      <button
        type="button"
        onClick={() => onOpenProfile([profile], 0)}
        aria-label={`ดูภาพ ${profile.title}`}
        className="group/profile relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl border border-hairline hover:border-brand-500/70 bg-white text-left shadow-[0_1px_2px_rgba(9,12,12,0.04)] hover:shadow-[0_16px_32px_-16px_rgba(9,12,12,0.22)] hover:-translate-y-0.5 transition-all duration-200"
      >
        <Image
          src={profile.src}
          alt={profile.title}
          fill
          sizes="(max-width: 640px) 45vw, 220px"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover/profile:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

        <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1">
          <span className="rounded-full bg-brand-600/95 backdrop-blur-md px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-white">
            โปรไฟล์ช่อง
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/50 backdrop-blur-md text-white group-hover/profile:bg-brand-600 transition-colors">
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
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
          className="group/clip relative aspect-[3/4] overflow-hidden rounded-xl border border-hairline hover:border-brand-500/70 bg-ink text-left shadow-[0_1px_2px_rgba(9,12,12,0.04)] hover:shadow-[0_16px_32px_-16px_rgba(9,12,12,0.25)] hover:-translate-y-0.5 transition-all duration-200"
        >
          <Image
            src={clip.thumbnail}
            alt={clip.title}
            fill
            sizes="(max-width: 640px) 45vw, 220px"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover/clip:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/20 to-black/15 group-hover/clip:from-black/95 transition-colors" />

          <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/60 backdrop-blur-md px-2 py-0.5 text-[10px] sm:text-[11px] font-mono font-medium text-white tabular-nums">
              <Play className="h-2.5 w-2.5 fill-white" aria-hidden="true" />
              {clip.views}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/60 backdrop-blur-md px-2 py-0.5 text-[10px] sm:text-[11px] font-mono font-medium text-white tabular-nums">
              <Heart
                className="h-2.5 w-2.5 fill-brand-400 text-brand-400"
                aria-hidden="true"
              />
              {clip.likes}
            </span>
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-ink shadow-lg transition-all duration-200 group-hover/clip:scale-110 group-hover/clip:bg-brand-600 group-hover/clip:text-white">
              <Play
                className="h-4.5 w-4.5 fill-current translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          <div className="absolute inset-x-2.5 bottom-2.5 text-white">
            <p className="line-clamp-2 text-xs sm:text-sm font-semibold leading-snug">
              {clip.title}
            </p>
            <span className="mt-1 inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-medium text-brand-300 group-hover/clip:text-white transition-colors">
              <span>ดูคลิปบน TikTok</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
