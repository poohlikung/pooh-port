"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  icon: Icon,
  eyebrow,
  title,
  subtitle,
  className = "max-w-3xl",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-maroon-800">
        {Icon && <Icon className="h-4 w-4 shrink-0" />}
        <span>{eyebrow}</span>
      </p>
      <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-neutral-950 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base lg:text-lg text-neutral-600 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
