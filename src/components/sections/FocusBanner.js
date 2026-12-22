"use client";

import { Layout, Server, Cpu } from "lucide-react";
import { SITE_CONTENT } from "@/data";
import { SectionHeading, SpotlightSurface } from "@/components/ui";

const FOCUS_PILLARS = [
  {
    id: "web",
    icon: Layout,
    title: "Web",
    tag: "Frontend & UI",
    desc: "ออกแบบและพัฒนาหน้าเว็บให้สวย ใช้ง่าย",
  },
  {
    id: "backend",
    icon: Server,
    title: "Backend",
    tag: "API & Testing",
    desc: "ระบบหลังบ้าน API ฐานข้อมูล และการทดสอบ",
  },
  {
    id: "robotics",
    icon: Cpu,
    title: "Robotics",
    tag: "PID & Arduino",
    desc: "หุ่นยนต์อัตโนมัติ PID และระบบ Arduino",
  },
];

const MARQUEE_ITEMS = [
  "Web Development",
  "Backend & API",
  "Robotics & PID",
  "Next.js & React",
  "Software Testing",
  "Arduino & Hardware",
  "Tech Content Creator",
];

export default function FocusBanner() {
  const { focusLabel, focusTitle, focusSub } = SITE_CONTENT.hero.infoCards;

  return (
    <section
      id="focus"
      aria-label="ความถนัดหลัก"
      className="relative overflow-hidden bg-ink text-white pt-16 sm:pt-24 pb-0"
    >
      {/* Whisper-Subtle Architectural Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-96 rounded-full bg-brand-500/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={focusLabel}
          title={focusTitle}
          subtitle={focusSub}
          align="left"
          dark
        />

        {/* Seamless Hairline-Divided 3-Column Swiss Instrument Bar with Pointer Spotlight */}
        <div className="mt-10 sm:mt-12 grid sm:grid-cols-3 rounded-2xl border border-white/12 bg-white/[0.025] divide-y sm:divide-y-0 sm:divide-x divide-white/10 overflow-hidden">
          {FOCUS_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <SpotlightSurface
                key={pillar.id}
                dark
                className="group flex flex-col p-6 sm:p-8 transition-colors duration-200 hover:bg-white/[0.03]"
              >
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-brand-300 group-hover:border-brand-400/50 group-hover:bg-brand-500/15 transition-colors duration-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-medium tracking-wider text-neutral-400 group-hover:text-brand-300 transition-colors duration-200">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-neutral-300 leading-[1.7]">
                    {pillar.desc}
                  </p>
                </div>
              </SpotlightSurface>
            );
          })}
        </div>
      </div>

      {/* Serene Architectural Ticker Band (pauses smoothly on hover) */}
      <div className="group relative mt-14 sm:mt-16 border-t border-white/10 bg-white/[0.02] py-4 overflow-hidden">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              aria-hidden={idx >= MARQUEE_ITEMS.length}
              className="flex items-center gap-10 shrink-0"
            >
              <span className="font-mono text-xs sm:text-[13px] font-medium tracking-[0.16em] text-neutral-300 whitespace-nowrap">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-brand-400/80"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
