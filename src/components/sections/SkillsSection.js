"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { TECH_STACK, SITE_CONTENT } from "@/data";
import { SectionHeading } from "@/components/ui";

export default function SkillsSection() {
  const t = SITE_CONTENT.skills;

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 bg-neutral-50 border-y border-neutral-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          icon={Layers}
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
        />

        {/* Flat Icon-Only Tech Stack Wall */}
        <div className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-3 sm:gap-4">
          {TECH_STACK.map((tech, idx) => (
            <motion.div
              key={tech.id}
              initial={{ opacity: 0, scale: 0.88, y: 14 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.025, 0.4) }}
              whileHover={{ y: -5, scale: 1.05 }}
              title={tech.name}
              aria-label={tech.name}
              className="group relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-white border border-neutral-200 shadow-xs hover:border-maroon-800 hover:shadow-lg hover:shadow-maroon-900/10 transition-all"
            >
              <Image
                src={tech.icon}
                alt={tech.name}
                width={44}
                height={44}
                className="h-9 w-9 sm:h-11 sm:w-11 object-contain transition-transform duration-300 group-hover:scale-110"
              />

              {/* Subtle Hover-Only Tooltip */}
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-neutral-950 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
