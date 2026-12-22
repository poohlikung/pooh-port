"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function PortfolioCoverSection() {
  return (
    <section
      id="top"
      aria-label="หน้าปก Portfolio"
      className="relative flex h-[100dvh] min-h-[540px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-brand-950 via-brand-700 to-brand-500 text-white"
    >
      {/* Full-bleed Flowing Organic Layered Contour Waves in FastAPI Teal-Green */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="wave-g1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#012421" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#02665c" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#1ec4b3" stopOpacity="0.48" />
          </linearGradient>
          <linearGradient id="wave-g2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#049688" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#012421" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="wave-g3" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1ec4b3" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#02524a" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <motion.path
          animate={{
            d: [
              "M-120 140 C 180 320, 440 -60, 760 190 C 1040 400, 1240 60, 1560 250 L1560 940 L-120 940 Z",
              "M-120 190 C 210 280, 480 -20, 800 220 C 1070 360, 1280 100, 1560 210 L1560 940 L-120 940 Z",
              "M-120 140 C 180 320, 440 -60, 760 190 C 1040 400, 1240 60, 1560 250 L1560 940 L-120 940 Z",
            ],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          fill="url(#wave-g1)"
        />

        <motion.path
          animate={{
            d: [
              "M-80 480 C 240 300, 540 640, 880 420 C 1180 220, 1360 500, 1560 380 L1560 940 L-80 940 Z",
              "M-80 440 C 280 340, 520 600, 860 450 C 1160 260, 1340 460, 1560 410 L1560 940 L-80 940 Z",
              "M-80 480 C 240 300, 540 640, 880 420 C 1180 220, 1360 500, 1560 380 L1560 940 L-80 940 Z",
            ],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          fill="url(#wave-g2)"
        />

        <path
          d="M-60 760 C 180 540, 440 600, 640 790 C 820 940, 1160 600, 1520 710"
          stroke="url(#wave-g3)"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M980 -40 C 860 180, 1080 340, 1300 260 C 1440 200, 1500 320, 1560 400"
          stroke="rgba(165, 239, 231, 0.28)"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M-40 320 C 150 200, 320 380, 260 580 C 210 740, 60 800, -60 840"
          stroke="rgba(165, 239, 231, 0.24)"
          strokeWidth="2"
          fill="none"
        />
        <circle
          cx="1190"
          cy="190"
          r="230"
          stroke="rgba(165, 239, 231, 0.16)"
          strokeWidth="1.5"
          fill="none"
        />
        <circle
          cx="220"
          cy="700"
          r="270"
          stroke="rgba(165, 239, 231, 0.16)"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>

      {/* Pure Centered PORTFOLIO Title */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 px-4 text-center text-[3.5rem] sm:text-[6rem] md:text-[7.5rem] lg:text-[9.5rem] font-extrabold tracking-[0.06em] text-white leading-none select-none drop-shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
      >
        PORTFOLIO
      </motion.h1>

      {/* Centered Square FastAPI-Green Down Arrow Button matching Footer style */}
      <motion.a
        href="#intro"
        aria-label="เลื่อนลงไปยังหน้าแรก"
        title="เลื่อนลงไปยังหน้าแรก"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.35 },
          y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-10 flex h-11 w-11 shrink-0 items-center justify-center bg-brand-500 hover:bg-white text-white hover:text-neutral-950 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-colors"
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
