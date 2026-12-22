"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = false,
  className = "",
}) {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className={`${isCentered ? "mx-auto text-center items-center" : "items-start text-left"} flex flex-col ${className}`}
    >
      {eyebrow && (
        <p
          className={`text-xs sm:text-sm font-bold uppercase tracking-[0.2em] ${
            dark ? "text-maroon-300" : "text-maroon-800"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase leading-[1.12] ${
          dark ? "text-white" : "text-neutral-950"
        }`}
      >
        {title}
      </h2>

      {/* Figma Signature Horizontal Gradient Rule */}
      <div
        className={`mt-4 h-[2px] w-44 sm:w-64 ${
          isCentered
            ? dark
              ? "bg-gradient-to-r from-transparent via-maroon-500 to-transparent"
              : "bg-gradient-to-r from-transparent via-maroon-800 to-transparent"
            : dark
            ? "bg-gradient-to-r from-maroon-500 via-white/70 to-transparent"
            : "bg-gradient-to-r from-maroon-800 via-neutral-950 to-transparent"
        }`}
      />

      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed ${
            dark ? "text-neutral-300" : "text-neutral-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
