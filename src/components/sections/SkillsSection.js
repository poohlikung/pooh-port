"use client";

import Image from "next/image";
import { TECH_STACK_CATEGORIES, SITE_CONTENT } from "@/data";
import { SectionHeading, SpotlightSurface } from "@/components/ui";

export default function SkillsSection() {
  const t = SITE_CONTENT.skills;

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 bg-paper border-b border-hairline"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
          align="left"
        />

        {/* Categorized Swiss Editorial Bento Grid (Row 1: 2+2+2, Row 2: 3+3) */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
          {TECH_STACK_CATEGORIES.map((category) => (
            <SpotlightSurface
              key={category.id}
              className={`swiss-card rounded-2xl p-5 sm:p-6 ${category.span}`}
            >
              <div className="relative z-10 flex flex-col h-full">
                {/* Category Header */}
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-hairline">
                  <h3 className="text-sm sm:text-base font-bold tracking-[-0.01em] text-ink">
                    {category.title}
                  </h3>
                  <span className="rounded-full border border-hairline bg-paper px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-muted tabular-nums">
                    {category.items.length}
                  </span>
                </div>

                {/* Icon-Only Tech Tiles inside Category */}
                <div className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
                  {category.items.map((tech) => (
                    <div
                      key={tech.id}
                      tabIndex={0}
                      role="img"
                      title={tech.name}
                      aria-label={tech.name}
                      className="group relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-xl border border-hairline bg-paper/75 hover:bg-white shadow-[0_1px_2px_rgba(9,12,12,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500/60 hover:shadow-[0_10px_20px_-10px_rgba(4,150,136,0.28)] focus-visible:-translate-y-0.5 focus-visible:border-brand-500"
                    >
                      <Image
                        src={tech.icon}
                        alt={tech.name}
                        width={32}
                        height={32}
                        className="h-7 w-7 sm:h-8 sm:w-8 object-contain transition-transform duration-200 group-hover:scale-110"
                      />

                      {/* Floating Label Pill on Hover & Keyboard Focus */}
                      <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 text-[11px] font-medium text-white shadow-md opacity-0 translate-y-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightSurface>
          ))}
        </div>
      </div>
    </section>
  );
}
