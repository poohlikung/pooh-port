"use client";

import { motion } from "framer-motion";
import { Layout, Server, Cpu } from "lucide-react";
import { SITE_CONTENT } from "@/data";
import { SectionHeading } from "@/components/ui";

const FOCUS_PILLARS = [
  {
    id: "web",
    icon: Layout,
    title: "Web",
    desc: "ออกแบบและพัฒนาหน้าเว็บให้สวย ใช้ง่าย",
  },
  {
    id: "backend",
    icon: Server,
    title: "Backend",
    desc: "ระบบหลังบ้าน API ฐานข้อมูล และการทดสอบ",
  },
  {
    id: "robotics",
    icon: Cpu,
    title: "Robotics",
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
      className="relative overflow-hidden bg-neutral-950 text-white border-y border-neutral-800 py-16 sm:py-20"
    >
      {/* Subtle dark grid & brand radial glow (mirrors Figma centered About dark band) */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-[36rem] rounded-full bg-brand-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Figma-Style Title + Gradient Line */}
        <SectionHeading
          eyebrow={focusLabel}
          title={focusTitle}
          subtitle={focusSub}
          align="center"
          dark
        />

        {/* 3 Sharp Editorial Pillar Blocks (mirrors Figma centered 3-column accent block grid) */}
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {FOCUS_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center text-center bg-brand-600/90 hover:bg-brand-500 border border-brand-700/60 px-6 py-8 shadow-lg shadow-black/30 transition-colors"
              >
                <span className="flex h-12 w-12 items-center justify-center bg-neutral-950 text-white border border-white/15">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-xl font-extrabold uppercase tracking-wider text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-200 leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Infinite Rolling Marquee Strip (directly mirrors Figma "RollingText") */}
      <div className="relative mt-12 border-y border-white/10 bg-black/50 py-4 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-10 shrink-0"
            >
              <span className="font-[family-name:var(--font-tech)] text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white/90 whitespace-nowrap">
                {item}
              </span>
              <span className="h-2 w-2 rounded-full bg-brand-500 shadow-[0_0_8px_rgba(4,150,136,0.9)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
