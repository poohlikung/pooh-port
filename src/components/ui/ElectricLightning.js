"use client";

import { motion } from "framer-motion";

const TOP_LEFT_BOLTS = [
  {
    id: "tl-1",
    d: "M4 28 L42 46 L28 66 L76 82 L62 104 L112 118",
    width: 2.8,
    delay: 0,
  },
  {
    id: "tl-2",
    d: "M42 46 L74 34 L106 48 L138 24 L170 38",
    width: 2.3,
    delay: 0.25,
  },
  {
    id: "l-mid",
    d: "M2 238 L38 224 L26 250 L68 238 L52 270 L94 260",
    width: 2.4,
    delay: 0.7,
  },
];

const TOP_RIGHT_BOLTS = [
  {
    id: "tr-1",
    d: "M396 24 L356 44 L370 66 L320 82 L336 106 L286 122",
    width: 2.8,
    delay: 0.9,
  },
  {
    id: "tr-2",
    d: "M356 44 L322 30 L290 46 L256 22 L222 36",
    width: 2.3,
    delay: 1.15,
  },
  {
    id: "r-mid",
    d: "M398 242 L360 226 L374 252 L330 240 L346 272 L304 262",
    width: 2.4,
    delay: 1.5,
  },
];

const TOP_CROSS_ARC =
  "M18 36 L68 22 L116 40 L166 18 L218 38 L272 18 L324 38 L382 24";

const BOTTOM_CROSS_ARC =
  "M14 452 L72 436 L124 458 L184 438 L242 460 L306 436 L386 454";

export default function ElectricLightning() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {/* Subtle electric green edge glow along border of photo */}
      <motion.div
        animate={{ opacity: [0.3, 0.7, 0.35, 0.8, 0.3] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 shadow-[inset_0_0_28px_rgba(4,150,136,0.65)]"
      />

      {/* Foreground FastAPI-Green Crackling Lightning Bolts over photo */}
      <svg
        viewBox="0 0 400 480"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <filter id="fastapi-zap-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur1" />
            <feGaussianBlur stdDeviation="8" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left Side & Top-Left Zaps */}
        <g filter="url(#fastapi-zap-glow)">
          {TOP_LEFT_BOLTS.map((bolt) => (
            <g key={bolt.id}>
              <motion.path
                d={bolt.d}
                stroke="#049688"
                strokeWidth={bolt.width * 2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.15, opacity: 0.15 }}
                animate={{
                  pathLength: [0.1, 1, 1, 0.35, 1, 0.1],
                  opacity: [0.1, 1, 0.25, 1, 0.2, 0.1],
                }}
                transition={{
                  duration: 2.0,
                  repeat: Infinity,
                  delay: bolt.delay,
                  ease: "easeInOut",
                }}
              />
              <motion.path
                d={bolt.d}
                stroke="#D4F8F4"
                strokeWidth={bolt.width * 0.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.15, opacity: 0 }}
                animate={{
                  pathLength: [0.1, 1, 1, 0.35, 1, 0.1],
                  opacity: [0, 1, 0.15, 1, 0.1, 0],
                }}
                transition={{
                  duration: 2.0,
                  repeat: Infinity,
                  delay: bolt.delay,
                  ease: "easeInOut",
                }}
              />
            </g>
          ))}
        </g>

        {/* Right Side & Top-Right Zaps (Out-of-phase alternating zap) */}
        <g filter="url(#fastapi-zap-glow)">
          {TOP_RIGHT_BOLTS.map((bolt) => (
            <g key={bolt.id}>
              <motion.path
                d={bolt.d}
                stroke="#049688"
                strokeWidth={bolt.width * 2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.15, opacity: 0.15 }}
                animate={{
                  pathLength: [0.1, 1, 1, 0.35, 1, 0.1],
                  opacity: [0.1, 1, 0.2, 1, 0.2, 0.1],
                }}
                transition={{
                  duration: 2.0,
                  repeat: Infinity,
                  delay: bolt.delay,
                  ease: "easeInOut",
                }}
              />
              <motion.path
                d={bolt.d}
                stroke="#D4F8F4"
                strokeWidth={bolt.width * 0.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.15, opacity: 0 }}
                animate={{
                  pathLength: [0.1, 1, 1, 0.35, 1, 0.1],
                  opacity: [0, 1, 0.15, 1, 0.1, 0],
                }}
                transition={{
                  duration: 2.0,
                  repeat: Infinity,
                  delay: bolt.delay,
                  ease: "easeInOut",
                }}
              />
            </g>
          ))}
        </g>

        {/* Top & Bottom Traveling Arcs ("ช๊อตไปมาข้างบนรูป") */}
        <g filter="url(#fastapi-zap-glow)">
          <motion.path
            d={TOP_CROSS_ARC}
            stroke="#049688"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 0.45, 0.45, 0],
              pathOffset: [0, 0.25, 0.55, 1],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              repeatDelay: 0.9,
              ease: "linear",
            }}
          />
          <motion.path
            d={TOP_CROSS_ARC}
            stroke="#E6FFFC"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 0.45, 0.45, 0],
              pathOffset: [0, 0.25, 0.55, 1],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              repeatDelay: 0.9,
              ease: "linear",
            }}
          />

          <motion.path
            d={BOTTOM_CROSS_ARC}
            stroke="#049688"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, pathOffset: 1, opacity: 0 }}
            animate={{
              pathLength: [0, 0.45, 0.45, 0],
              pathOffset: [1, 0.55, 0.2, 0],
              opacity: [0, 0.95, 0.95, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: 0.7,
              repeatDelay: 1.0,
              ease: "linear",
            }}
          />
          <motion.path
            d={BOTTOM_CROSS_ARC}
            stroke="#D4F8F4"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, pathOffset: 1, opacity: 0 }}
            animate={{
              pathLength: [0, 0.45, 0.45, 0],
              pathOffset: [1, 0.55, 0.2, 0],
              opacity: [0, 0.95, 0.95, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: 0.7,
              repeatDelay: 1.0,
              ease: "linear",
            }}
          />
        </g>
      </svg>

      {/* Crackling Spark Dots near Corners */}
      {[
        { left: "12%", top: "14%", delay: 0.15 },
        { left: "86%", top: "16%", delay: 0.75 },
        { left: "10%", top: "58%", delay: 1.25 },
        { left: "88%", top: "62%", delay: 0.45 },
      ].map((spark, idx) => (
        <motion.span
          key={idx}
          style={{ left: spark.left, top: spark.top }}
          animate={{
            opacity: [0, 1, 0.2, 1, 0],
            scale: [0.5, 1.5, 0.8, 1.3, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: spark.delay,
            ease: "easeInOut",
          }}
          className="absolute h-2 w-2 rounded-full bg-brand-200 shadow-[0_0_12px_#049688]"
        />
      ))}
    </div>
  );
}
