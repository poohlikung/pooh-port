"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Expand,
  GraduationCap,
} from "lucide-react";
import {
  GithubIcon,
  PhotoLightbox,
  SectionHeading,
  SpotlightSurface,
} from "@/components/ui";

const REPO_URL = "https://github.com/poohlikung/telegram-gas-reminder";

const TA_AUTOMATION_POINTS = [
  "ตั้งเวลาแจ้งเตือนงาน TA ตามรอบตารางที่ชัดเจน เช่น รอบ Quiz Week ผ่าน Cronjob อัตโนมัติ",
  "ส่งข้อความและรูปภาพเข้า Telegram Bot โดยตรง ช่วยลดงานซ้ำซ้อนและป้องกันการลืมแจ้งกำหนดการ",
  "ทำงานแบบ Serverless บน Google Apps Script ไม่ต้องเปิดคอมพิวเตอร์ทิ้งไว้ และเก็บ Token ปลอดภัยใน Script Properties",
];

const AUTOMATION_SHOTS = [
  {
    id: "telegram-chat",
    src: "/images/automation-telegram-chat.png",
    tag: "Telegram Bot",
    title: "Quiz Week Reminder บน Telegram",
    caption:
      "บอท Telegram ที่สร้างด้วย Google Apps Script Cronjob เพื่อช่วยแจ้งเตือนงานผู้ช่วยสอน (TA) ตามตารางงาน",
  },
  {
    id: "telegram-msg",
    src: "/images/automation-telegram-msg.png",
    tag: "ตัวอย่างข้อความแจ้งเตือน",
    title: "ข้อความแจ้งเตือน Quiz Week อัตโนมัติ",
    caption:
      "ตัวอย่างข้อความแจ้งเตือน Quiz Week ที่ส่งอัตโนมัติผ่าน Telegram Bot เพื่อช่วยงานผู้ช่วยสอน (TA)",
  },
];

export default function AutomationSection() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const goNext = () =>
    setActivePhotoIndex((prev) =>
      prev === null ? null : (prev + 1) % AUTOMATION_SHOTS.length
    );

  const goPrev = () =>
    setActivePhotoIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + AUTOMATION_SHOTS.length) % AUTOMATION_SHOTS.length
    );

  return (
    <section
      id="automation"
      aria-label="AI Automation และระบบ Cronjob ช่วยงาน TA"
      className="relative py-12 sm:py-16 bg-paper border-b border-hairline"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Heading + Repo CTA */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="AI Automation & Cronjob"
            title="ระบบแจ้งเตือนและทำงานแทนตามตารางอัตโนมัติ"
            subtitle="นำ AI Automation มาช่วยสร้าง Cronjob บน Google Apps Script เพื่อแจ้งเตือนและจัดการงานตามตารางเวลาที่ชัดเจนผ่าน Telegram Bot"
            align="left"
            className="lg:max-w-2xl"
          />

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 self-start lg:self-end items-center gap-2 rounded-xl border border-hairline bg-white hover:border-ink hover:bg-ink px-4 py-2.5 text-xs sm:text-sm font-semibold text-ink hover:text-white shadow-[0_1px_2px_rgba(9,12,12,0.04)] transition-colors duration-200"
          >
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
            <span>telegram-gas-reminder</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Main 2-Column Swiss Automation Showcase */}
        <div className="mt-8 sm:mt-10 grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Left Column: Pipeline + TA Use-Case Summary */}
          <SpotlightSurface className="swiss-card rounded-2xl p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
            <div className="relative z-10 flex flex-col h-full">
              {/* Compact Visual Pipeline Strip */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pb-5 border-b border-hairline">
                <div className="inline-flex items-center gap-2 rounded-xl border border-hairline bg-paper px-3 py-2">
                  <Image
                    src="/images/ai/google-apps-script.svg"
                    alt="Google Apps Script"
                    width={18}
                    height={18}
                    className="h-4.5 w-4.5 object-contain"
                  />
                  <span className="text-xs font-semibold text-ink">
                    Google Apps Script
                  </span>
                </div>

                <ArrowRight
                  className="h-3.5 w-3.5 text-brand-600 shrink-0"
                  aria-hidden="true"
                />

                <div className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50/90 px-3 py-2">
                  <Clock
                    className="h-3.5 w-3.5 text-brand-700"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-brand-700">
                    Cron Trigger
                  </span>
                </div>

                <ArrowRight
                  className="h-3.5 w-3.5 text-brand-600 shrink-0"
                  aria-hidden="true"
                />

                <div className="inline-flex items-center gap-2 rounded-xl border border-hairline bg-paper px-3 py-2">
                  <Image
                    src="/images/ai/telegram.svg"
                    alt="Telegram"
                    width={18}
                    height={18}
                    className="h-4.5 w-4.5 object-contain"
                  />
                  <span className="text-xs font-semibold text-ink">
                    Telegram Bot
                  </span>
                </div>
              </div>

              {/* TA Automation Focus Card */}
              <div className="mt-6 flex flex-1 flex-col justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>นำมาช่วยในการทำงาน TA</span>
                  </div>

                  <h3 className="mt-4 text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink">
                    ผู้ช่วยแจ้งเตือนงาน TA อัตโนมัติผ่าน Telegram
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-[1.75] text-ink-muted">
                    นำระบบ AI Automation และ Cronjob มาช่วยดูแลงานผู้ช่วยสอน
                    (TA) ให้ส่งแจ้งเตือนตามตารางงานที่ชัดเจนโดยอัตโนมัติ
                    ช่วยลดงานที่ต้องคอยส่งซ้ำทุกสัปดาห์และทำให้งานประกาศสำคัญตรงเวลาเสมอ
                  </p>
                </div>

                <ul className="space-y-3 rounded-xl border border-hairline bg-paper/70 p-4 sm:p-5">
                  {TA_AUTOMATION_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-ink leading-relaxed"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 mt-0.5 text-brand-600"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightSurface>

          {/* Right Column: Live Telegram Bot Screenshots */}
          <SpotlightSurface className="swiss-card rounded-2xl p-6 sm:p-7 lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="relative z-10 flex flex-col h-full gap-4">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-hairline">
                <div className="flex items-center gap-2">
                  <motion.span
                    animate={{ opacity: [1, 0.35, 1] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-brand-500"
                  />
                  <h3 className="text-sm sm:text-base font-bold text-ink">
                    ตัวอย่างแจ้งเตือนจริงบน Telegram
                  </h3>
                </div>
                <span className="rounded-full border border-hairline bg-paper px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                  Automated
                </span>
              </div>

              {/* Screenshot 1: Telegram Bot Chat Row (Full Natural Aspect Ratio 655x70) */}
              <button
                type="button"
                onClick={() => setActivePhotoIndex(0)}
                aria-label="ขยายดูภาพรายการแชต Quiz Week Reminder"
                className="group/shot relative w-full cursor-pointer overflow-hidden rounded-xl border border-hairline hover:border-brand-500/70 bg-[#349ad6] shadow-[0_2px_8px_rgba(9,12,12,0.05)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <Image
                  src={AUTOMATION_SHOTS[0].src}
                  alt={AUTOMATION_SHOTS[0].title}
                  width={655}
                  height={70}
                  sizes="(max-width: 1024px) 92vw, 420px"
                  className="block w-full h-auto transition-transform duration-300 group-hover/shot:scale-[1.01]"
                />
                <span className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg bg-black/50 backdrop-blur-md text-white opacity-0 group-hover/shot:opacity-100 transition-opacity">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              {/* Screenshot 2: Telegram Quiz Week Reminder Message (Full Natural Aspect Ratio 359x264) */}
              <button
                type="button"
                onClick={() => setActivePhotoIndex(1)}
                aria-label="ขยายดูภาพข้อความแจ้งเตือน Quiz Week"
                className="group/shot relative w-full cursor-pointer overflow-hidden rounded-xl border border-hairline hover:border-brand-500/70 bg-[#9ec18c] shadow-[0_4px_16px_rgba(9,12,12,0.06)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <Image
                  src={AUTOMATION_SHOTS[1].src}
                  alt={AUTOMATION_SHOTS[1].title}
                  width={359}
                  height={264}
                  sizes="(max-width: 1024px) 92vw, 420px"
                  className="block w-full h-auto transition-transform duration-300 group-hover/shot:scale-[1.01]"
                />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-black/55 backdrop-blur-md text-white group-hover/shot:bg-brand-600 transition-colors">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <p className="mt-auto text-xs text-ink-muted leading-relaxed">
                ช่วยลดงานซ้ำซ้อนและป้องกันการลืมส่งประกาศให้นักศึกษาในงาน TA ด้วยระบบตั้งเวลาอัตโนมัติบน Cloud
              </p>
            </div>
          </SpotlightSurface>
        </div>
      </div>

      {/* Lightbox for Telegram Screenshots */}
      <PhotoLightbox
        items={AUTOMATION_SHOTS}
        activeIndex={activePhotoIndex}
        onClose={() => setActivePhotoIndex(null)}
        onPrev={goPrev}
        onNext={goNext}
      />
    </section>
  );
}
