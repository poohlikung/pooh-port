"use client";

import Image from "next/image";
import { TECH_STACK, SITE_CONTENT } from "@/data";
import { SectionHeading } from "@/components/ui";

export default function SkillsSection() {
  const t = SITE_CONTENT.skills;

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 bg-paper border-b-2 border-ink"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
          align="left"
        />

        {/* Flat, Uncategorized, Icon-Only Neo-Editorial Keycap Wall */}
        <div className="mt-10 sm:mt-12 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-9 gap-3 sm:gap-4">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.id}
              tabIndex={0}
              role="img"
              title={tech.name}
              aria-label={tech.name}
              className="group relative flex aspect-square items-center justify-center border-2 border-ink bg-white shadow-[4px_4px_0px_#070909] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-[6px_6px_0px_#049688] focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:bg-brand-50 focus-visible:shadow-[6px_6px_0px_#049688]"
            >
              <Image
                src={tech.icon}
                alt={tech.name}
                width={44}
                height={44}
                className="h-9 w-9 sm:h-11 sm:w-11 object-contain transition-transform duration-150 group-hover:scale-110"
              />

              {/* Hover & Keyboard-Focus Tooltip */}
              <span className="pointer-events-none absolute -top-10 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap border-2 border-ink bg-ink px-2.5 py-1 text-[11px] font-bold text-white shadow-[3px_3px_0px_#049688] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
