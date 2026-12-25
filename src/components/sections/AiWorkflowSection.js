"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Layers, Plug } from "lucide-react";
import { SectionHeading, SpotlightSurface } from "@/components/ui";

const DESIGN_SKILLS = [
  {
    id: "ui-ux-pro-max",
    name: "ui-ux-pro-max",
    source: "nextlevelbuilder",
    role: "ระบบดีไซน์ UX/UI & Accessibility",
    url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/main/.claude/skills/ui-ux-pro-max",
    iconType: "lucide",
  },
  {
    id: "frontend-design",
    name: "frontend-design",
    source: "anthropics",
    role: "แนวทางงานภาพและดีไซน์หน้าเว็บ",
    url: "https://github.com/anthropics/skills/tree/main/skills/frontend-design",
    iconSrc: "/images/ai/anthropic.svg",
  },
];

export default function AiWorkflowSection() {
  return (
    <section
      id="ai-workflow"
      aria-label="AI ที่ใช้ในการทำงานและพัฒนาโปรเจกต์"
      className="relative py-12 sm:py-16 bg-white bg-swiss-grid border-b border-hairline"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="AI Workflow"
          title="AI ที่ผมใช้ในการพัฒนาและทำงานจริง"
          subtitle="ภาพรวมโมเดล AI, Skill และ Agent ที่นำมาต่อยอดในการสร้างเว็บนี้และรันงานอัตโนมัติ"
          align="left"
        />

        {/* 2-Track Swiss Infographic Diagram */}
        <div className="mt-8 sm:mt-10 grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Track 1: Gemini Neon -> 2 Skills (ui-ux-pro-max + frontend-design) */}
          <SpotlightSurface className="swiss-card rounded-2xl p-6 sm:p-8 lg:col-span-7 flex flex-col">
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-hairline">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-brand-700">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-brand-500"
                  />
                  <span>01 • พัฒนาโปรเจกต์ &amp; เว็บนี้</span>
                </span>
                <span className="rounded-full border border-hairline bg-paper px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-muted">
                  Model + 2 Skills
                </span>
              </div>

              {/* Core Model Node: Gemini Neon */}
              <div className="mt-6 flex flex-col items-center">
                <div className="w-full max-w-md rounded-2xl border border-hairline bg-paper/75 px-5 py-4 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-hairline bg-white shadow-[0_4px_14px_rgba(9,12,12,0.06)]">
                    <Image
                      src="/images/ai/gemini.svg"
                      alt="Google Gemini Logo"
                      width={34}
                      height={34}
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-lg font-bold tracking-[-0.02em] text-ink">
                        Gemini Neon
                      </h3>
                      <span className="rounded-full bg-brand-50 border border-brand-200 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-700">
                        Main AI
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs sm:text-sm text-ink-muted">
                      ใช้ดำเนินโปรเจกต์ เขียนโค้ด และสร้างเว็บนี้
                    </p>
                  </div>
                </div>

                {/* Branching Infographic Connector */}
                <div
                  aria-hidden="true"
                  className="relative my-1 flex w-full max-w-md flex-col items-center"
                >
                  <div className="relative h-7 w-px bg-hairline-strong overflow-hidden">
                    <motion.span
                      animate={{ y: [-8, 28] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="block h-3 w-full bg-brand-500"
                    />
                  </div>

                  <span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-brand-700">
                    ใช้ร่วมกับ 2 Skills
                  </span>

                  {/* Desktop Fork Lines */}
                  <div className="hidden sm:block relative h-6 w-3/4">
                    <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-hairline-strong" />
                    <span className="absolute left-[16%] right-[16%] top-3 h-px bg-hairline-strong" />
                    <span className="absolute left-[16%] top-3 h-3 w-px bg-hairline-strong" />
                    <span className="absolute right-[16%] top-3 h-3 w-px bg-hairline-strong" />
                  </div>
                  {/* Mobile Straight Connector */}
                  <div className="sm:hidden h-4 w-px bg-hairline-strong" />
                </div>

                {/* 2 Skill Nodes (Clickable to GitHub) */}
                <div className="grid w-full gap-3 sm:grid-cols-2">
                  {DESIGN_SKILLS.map((skill) => (
                    <a
                      key={skill.id}
                      href={skill.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/skill flex items-start gap-3.5 rounded-xl border border-hairline bg-white hover:border-brand-500/70 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-14px_rgba(4,150,136,0.28)] p-4 transition-all duration-200"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hairline bg-paper group-hover/skill:bg-brand-50 group-hover/skill:border-brand-200 transition-colors">
                        {skill.iconSrc ? (
                          <Image
                            src={skill.iconSrc}
                            alt={skill.name}
                            width={22}
                            height={22}
                            className="h-5 w-5 object-contain"
                          />
                        ) : (
                          <Layers
                            className="h-5 w-5 text-brand-700"
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono text-xs sm:text-sm font-bold text-ink group-hover/skill:text-brand-700 truncate transition-colors">
                            {skill.name}
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-ink-muted group-hover/skill:text-brand-600 transition-transform group-hover/skill:translate-x-0.5 group-hover/skill:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                          {skill.role}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightSurface>

          {/* Track 2: DeepSeek V4 Flash API -> Hermes Agent */}
          <SpotlightSurface className="swiss-card rounded-2xl p-6 sm:p-8 lg:col-span-5 flex flex-col">
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-hairline">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-brand-700">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-brand-500"
                  />
                  <span>02 • API &amp; AI Agent</span>
                </span>
                <span className="rounded-full border border-hairline bg-paper px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-muted">
                  API Integration
                </span>
              </div>

              {/* Vertical Infographic Pipeline */}
              <div className="mt-6 flex flex-1 flex-col items-center justify-center">
                {/* Node 1: DeepSeek V4 Flash API */}
                <div className="w-full rounded-2xl border border-hairline bg-paper/75 px-5 py-4 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-hairline bg-white shadow-[0_4px_14px_rgba(9,12,12,0.06)]">
                    <Image
                      src="/images/ai/deepseek.svg"
                      alt="DeepSeek Logo"
                      width={34}
                      height={34}
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-lg font-bold tracking-[-0.02em] text-ink">
                        DeepSeek V4 Flash
                      </h3>
                      <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-300">
                        API
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs sm:text-sm text-ink-muted">
                      เชื่อมต่อโมเดลความเร็วสูงผ่าน API
                    </p>
                  </div>
                </div>

                {/* API Bridge Connector */}
                <div
                  aria-hidden="true"
                  className="my-1.5 flex flex-col items-center"
                >
                  <div className="relative h-5 w-px bg-hairline-strong overflow-hidden">
                    <motion.span
                      animate={{ y: [-8, 22] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="block h-3 w-full bg-brand-500"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 font-mono text-[10px] font-semibold text-brand-700">
                    <Plug className="h-3 w-3" />
                    <span>เชื่อมต่อเข้ากับ</span>
                    <ArrowDown className="h-3 w-3" />
                  </span>
                  <div className="h-5 w-px bg-hairline-strong" />
                </div>

                {/* Node 2: Hermes Agent */}
                <div className="w-full rounded-2xl border border-hairline bg-white px-5 py-4 flex items-center gap-4 shadow-[0_2px_10px_rgba(9,12,12,0.04)]">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-hairline bg-paper p-2">
                    <Image
                      src="/images/ai/hermes-agent.svg"
                      alt="Hermes Agent Logo"
                      width={36}
                      height={36}
                      className="h-9 w-9 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-lg font-bold tracking-[-0.02em] text-ink">
                        Hermes Agent
                      </h3>
                      <span className="rounded-full bg-brand-50 border border-brand-200 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-700">
                        Agent
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs sm:text-sm text-ink-muted">
                      AI Agent สำหรับสั่งงานและรันเวิร์กโฟลว์อัตโนมัติ
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightSurface>
        </div>
      </div>
    </section>
  );
}
