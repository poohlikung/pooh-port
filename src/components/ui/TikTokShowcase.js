import Image from "next/image";
import { Play, Heart, Expand, ArrowUpRight } from "lucide-react";

export default function TikTokShowcase({ showcase, onOpenProfile }) {
  const { profile, clips } = showcase;

  return (
    <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
      {/* Channel Profile Screenshot Card */}
      <button
        type="button"
        onClick={() => onOpenProfile([profile], 0)}
        aria-label={`ดูภาพ ${profile.title}`}
        className="group/profile relative aspect-[3/4] cursor-pointer overflow-hidden border-2 border-ink bg-neutral-100 text-left shadow-[4px_4px_0px_#070909] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#049688] transition-all duration-150"
      >
        <Image
          src={profile.src}
          alt={profile.title}
          fill
          sizes="(max-width: 640px) 45vw, 240px"
          className="object-cover object-top transition-transform duration-500 group-hover/profile:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/15 to-transparent" />

        <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1">
          <span className="border-2 border-ink bg-brand-500 px-2 py-0.5 text-[10px] sm:text-[11px] font-extrabold text-ink">
            โปรไฟล์ช่อง
          </span>
          <span className="flex h-8 w-8 items-center justify-center border border-white/30 bg-ink/80 text-white group-hover/profile:bg-brand-500 group-hover/profile:text-ink group-hover/profile:border-ink transition-colors">
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>

        <div className="absolute inset-x-2.5 bottom-2.5 text-white">
          <p className="text-xs sm:text-sm font-extrabold leading-snug">
            PoohSamurai
          </p>
          <p className="mt-0.5 text-[10px] sm:text-[11px] font-medium text-neutral-200">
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
          className="group/clip relative aspect-[3/4] overflow-hidden border-2 border-ink bg-ink text-left shadow-[4px_4px_0px_#070909] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#049688] transition-all duration-150"
        >
          <Image
            src={clip.thumbnail}
            alt={clip.title}
            fill
            sizes="(max-width: 640px) 45vw, 240px"
            className="object-cover object-center transition-transform duration-500 group-hover/clip:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/20 group-hover/clip:from-black/95 transition-colors" />

          <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1">
            <span className="inline-flex items-center gap-1 border border-white/25 bg-ink/85 px-2 py-0.5 text-[10px] sm:text-[11px] font-mono font-bold text-white">
              <Play className="h-2.5 w-2.5 fill-white" aria-hidden="true" />
              {clip.views}
            </span>
            <span className="inline-flex items-center gap-1 border border-white/25 bg-ink/85 px-2 py-0.5 text-[10px] sm:text-[11px] font-mono font-bold text-white">
              <Heart
                className="h-2.5 w-2.5 fill-brand-400 text-brand-400"
                aria-hidden="true"
              />
              {clip.likes}
            </span>
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-white text-ink shadow-[3px_3px_0px_#070909] transition-all duration-150 group-hover/clip:scale-110 group-hover/clip:bg-brand-500">
              <Play
                className="h-5 w-5 fill-current translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          <div className="absolute inset-x-2.5 bottom-2.5 text-white">
            <p className="line-clamp-2 text-xs sm:text-sm font-bold leading-snug">
              {clip.title}
            </p>
            <span className="mt-1 inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-brand-300 group-hover/clip:text-white transition-colors">
              <span>ดูคลิปบน TikTok</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
