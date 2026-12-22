"use client";

import { Layout, Server, Cpu } from "lucide-react";
import { SITE_CONTENT } from "@/data";
import { SectionHeading } from "@/components/ui";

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
      className="relative overflow-hidden bg-ink text-white border-y-2 border-ink pt-16 sm:pt-20 pb-0"
    >
      {/* Subtle Architectural Teal Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-75"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={focusLabel}
          title={focusTitle}
          subtitle={focusSub}
          align="left"
          dark
        />

        {/* 3 Sharp High-Contrast Neo-Editorial Pillar Blocks */}
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {FOCUS_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="group flex flex-col border-2 border-white/25 hover:border-brand-400 bg-ink-soft p-6 sm:p-7 shadow-[6px_6px_0px_#049688] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#1ec4b3]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center border-2 border-ink bg-brand-500 text-ink shadow-[3px_3px_0px_#ffffff]">
                    <Icon className="h-5 w-5 stroke-[2.25]" aria-hidden="true" />
                  </span>
                  <span className="border border-brand-400/50 bg-brand-950/90 px-2.5 py-1 font-mono text-[11px] font-bold text-brand-300">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-neutral-200 leading-[1.65]">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* High-Contrast Graphic FastAPI-Green Ticker Band (pauses on hover/focus) */}
      <div className="group relative mt-14 border-t-2 border-ink bg-brand-500 py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              aria-hidden={idx >= MARQUEE_ITEMS.length}
              className="flex items-center gap-8 shrink-0"
            >
              <span className="font-mono text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-ink whitespace-nowrap">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 border border-ink bg-white"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
