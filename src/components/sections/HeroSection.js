"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  ExternalLink,
  ArrowRight,
  Mail,
  Check,
  Copy,
} from "lucide-react";
import { PROFILE, SITE_CONTENT } from "@/data";
import { ElectricLightning, GithubIcon, InstagramIcon } from "@/components/ui";

export default function HeroSection() {
  const t = SITE_CONTENT.hero;
  const contactText = SITE_CONTENT.contact;

  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % t.roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [t.roles.length]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20"
    >
      {/* Subtle architectural background + soft FastAPI green ambient halos */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_82%)]" />
      <div className="pointer-events-none absolute -top-20 -left-24 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-brand-500/14 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute top-16 -right-24 h-72 w-72 sm:h-[26rem] sm:w-[26rem] rounded-full bg-brand-400/12 blur-3xl animate-float-delayed" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Figma-Style Asymmetric Split Hero */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Name + Signature Line + Massive Title + Sharp Rectangular CTA */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-col items-start gap-2"
            >
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-neutral-700">
                {t.greeting} • {PROFILE.fullName}
              </p>
              <span className="h-[2px] w-36 bg-gradient-to-r from-brand-500 via-neutral-950 to-transparent" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-5 text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight text-neutral-950 uppercase leading-[1.15]"
            >
              <span className="block">ภู — SORAWIT</span>
              <span className="mt-1.5 block text-brand-500">WANSEN</span>
            </motion.h1>

            {/* Animated Role Line */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-4 min-h-8 overflow-hidden flex items-center"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIndex}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="text-base sm:text-xl font-bold text-neutral-800 flex items-center gap-2.5"
                >
                  <span className="inline-block h-2 w-2 shrink-0 bg-brand-500" />
                  <span>{t.roles[roleIndex % t.roles.length]}</span>
                </motion.p>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-neutral-600"
            >
              {t.intro}
            </motion.p>

            {/* Sharp Geometric Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
            >
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-brand-500 hover:bg-brand-600 px-7 py-3.5 text-sm font-bold tracking-wide uppercase text-white shadow-lg shadow-brand-500/25 transition-all hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                <span>{t.ctaResume}</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-neutral-950 hover:bg-neutral-800 px-6 py-3.5 text-sm font-bold tracking-wide text-white transition-all hover:-translate-y-0.5"
              >
                <ExternalLink className="h-4 w-4 text-brand-300" />
                <span>{t.ctaPreviewResume}</span>
              </a>

              <a
                href="#projects"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-neutral-300 hover:border-brand-500 bg-white px-5 py-3.5 text-sm font-bold text-neutral-900 hover:text-brand-600 transition-colors"
              >
                <span>{t.ctaProjects}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Clean Social Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-neutral-50 hover:bg-neutral-950 px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:text-white border border-neutral-200 transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-neutral-50 hover:bg-brand-500 px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:text-white border border-neutral-200 transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{PROFILE.instagramHandle}</span>
              </a>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex max-w-full items-center gap-2 bg-neutral-50 hover:border-brand-500 px-3.5 py-2 text-xs font-medium text-neutral-800 border border-neutral-200 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-brand-600" />
                  <span className="font-mono truncate">{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title={contactText.copyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 bg-neutral-100 hover:bg-brand-50 px-3 py-2 text-xs font-semibold text-neutral-700 hover:text-brand-700 border border-neutral-200 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-brand-600" />
                      <span className="text-brand-700">{contactText.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{contactText.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Dramatic Cutout Portrait + Animated FastAPI-Green Electric Lightning */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[420px]">
              {/* Soft FastAPI green outer aura */}
              <div className="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-brand-500/25 via-neutral-950/10 to-brand-400/25 blur-2xl" />

              {/* Tilted Floating FastAPI Icon (Top-Left) */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [-14, -9, -14] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute -left-7 top-10 z-20 h-14 w-14 items-center justify-center bg-white border-2 border-neutral-950 shadow-xl"
              >
                <Image
                  src="/images/tech/fastapi.svg"
                  alt=""
                  width={34}
                  height={34}
                  className="h-8 w-8 object-contain"
                />
              </motion.div>

              {/* Tilted Floating React Icon (Bottom-Right) */}
              <motion.div
                animate={{ y: [0, 8, 0], rotate: [14, 19, 14] }}
                transition={{
                  duration: 5.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="hidden sm:flex absolute -right-6 bottom-12 z-20 h-14 w-14 items-center justify-center bg-neutral-950 border-2 border-brand-500 shadow-xl"
              >
                <Image
                  src="/images/tech/react.svg"
                  alt=""
                  width={34}
                  height={34}
                  className="h-8 w-8 object-contain"
                />
              </motion.div>

              {/* Framed Original Portrait + Foreground Crackling FastAPI Lightning on Top */}
              <div className="relative border-2 border-neutral-950 bg-neutral-950 p-1.5 shadow-2xl shadow-neutral-950/25">
                <div className="absolute -bottom-2.5 -right-2.5 -z-10 h-full w-full border-2 border-brand-500" />

                <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-900">
                  <Image
                    src={PROFILE.profileImage}
                    alt="Sorawit Wansen (ภู)"
                    fill
                    priority
                    sizes="(max-width: 640px) 320px, 400px"
                    className="object-cover object-top"
                  />

                  {/* Animated FastAPI-Green Crackling Lightning Bolts layered ON TOP of photo */}
                  <ElectricLightning />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Architectural 2-Card Strip: Education (KKU Logo) & Location (Wanon Niwat Photo) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="mt-12 sm:mt-16 pt-8 border-t border-neutral-200 grid gap-4 sm:grid-cols-2"
        >
          {/* Education Card with KKU Logo */}
          <div className="group border border-neutral-200 bg-neutral-50 hover:bg-white hover:border-brand-500 p-5 sm:p-6 transition-all">
            <div className="flex items-center gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center bg-white border border-neutral-200 p-1.5">
                <Image
                  src={t.infoCards.educationImage}
                  alt="ตราสัญลักษณ์มหาวิทยาลัยขอนแก่น"
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-600">
                  {t.infoCards.educationLabel}
                </p>
                <h2 className="mt-0.5 text-base sm:text-lg font-bold text-neutral-950 leading-snug">
                  {t.infoCards.educationTitle}
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-neutral-600">
                  {t.infoCards.educationSub}
                </p>
              </div>
            </div>
          </div>

          {/* Location Card with Wanon Niwat Landmark Photo */}
          <div className="group border border-neutral-200 bg-neutral-50 hover:bg-white hover:border-brand-500 p-5 sm:p-6 transition-all">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-neutral-200 bg-neutral-200">
                <Image
                  src={t.infoCards.locationImage}
                  alt="อำเภอวานรนิวาส จังหวัดสกลนคร"
                  fill
                  sizes="56px"
                  className="object-cover object-center"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-600">
                  {t.infoCards.locationLabel}
                </p>
                <h2 className="mt-0.5 text-base sm:text-lg font-bold text-neutral-950 leading-snug">
                  {t.infoCards.locationTitle}
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-neutral-600">
                  {t.infoCards.locationSub}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
