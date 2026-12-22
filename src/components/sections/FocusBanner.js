"use client";

import { motion } from "framer-motion";
import { Layout, Server, Cpu } from "lucide-react";
import { SITE_CONTENT } from "@/data";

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

export default function FocusBanner() {
  const { focusLabel, focusTitle, focusSub } = SITE_CONTENT.hero.infoCards;

  return (
    <section
      aria-label="ความถนัดหลัก"
      className="relative overflow-hidden bg-neutral-950 text-white border-y border-neutral-800 py-10 sm:py-12"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-maroon-800/25 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Left Title */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="shrink-0"
          >
            <span className="inline-flex items-center rounded-full bg-maroon-800/90 border border-maroon-500/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {focusLabel}
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {focusTitle}
            </h2>
            <p className="mt-1 font-mono text-xs sm:text-sm text-maroon-300">
              {focusSub}
            </p>
          </motion.div>

          {/* Right 3 Pillar Cards */}
          <div className="grid gap-3 sm:grid-cols-3 lg:max-w-2xl lg:w-full">
            {FOCUS_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl bg-white/5 border border-white/10 hover:border-maroon-500/70 p-4 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-maroon-800 text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs text-neutral-300 leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
