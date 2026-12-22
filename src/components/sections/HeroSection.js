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
import { GithubIcon, InstagramIcon } from "@/components/ui";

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
      className="relative overflow-hidden bg-white pt-24 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-20"
    >
      {/* Subtle architectural grid + soft maroon & charcoal ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-maroon-800/10 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-neutral-900/8 blur-3xl animate-float-delayed" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.45 }}
              className="origin-left h-1.5 w-12 rounded-full bg-maroon-800 mb-5"
            />

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-neutral-950 leading-[1.15]"
            >
              <span className="block text-neutral-500 text-xl sm:text-2xl lg:text-3xl font-semibold mb-1.5">
                {t.greeting}
              </span>
              <span className="bg-gradient-to-r from-neutral-950 via-maroon-900 to-maroon-700 bg-clip-text text-transparent">
                {t.nameHighlight}
              </span>
            </motion.h1>

            {/* Rotating Role Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-4 min-h-9 overflow-hidden flex items-center"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIndex}
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="text-base sm:text-xl font-bold text-neutral-800 flex items-center gap-2.5"
                >
                  <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-maroon-800" />
                  <span>{t.roles[roleIndex % t.roles.length]}</span>
                </motion.p>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-4 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-neutral-600"
            >
              {t.intro}
            </motion.p>

            {/* Primary CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
            >
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-maroon-800 hover:bg-maroon-900 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-maroon-900/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                <span>{t.ctaResume}</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-neutral-950 hover:bg-neutral-800 px-5 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5"
              >
                <ExternalLink className="h-4 w-4 text-maroon-300" />
                <span>{t.ctaPreviewResume}</span>
              </a>

              <a
                href="#projects"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-neutral-200 sm:border-transparent bg-neutral-50 sm:bg-transparent px-4 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-neutral-800 hover:text-maroon-800 transition-colors"
              >
                <span>{t.ctaProjects}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Quick Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-neutral-800 hover:text-maroon-800 border border-neutral-200 hover:border-maroon-800/50 transition-all hover:-translate-y-0.5"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-neutral-800 hover:text-maroon-800 border border-neutral-200 hover:border-maroon-800/50 transition-all hover:-translate-y-0.5"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{PROFILE.instagramHandle}</span>
              </a>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex max-w-full items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-neutral-800 hover:text-maroon-800 border border-neutral-200 hover:border-maroon-800/50 transition-all hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4 shrink-0 text-maroon-800" />
                  <span className="font-mono text-xs truncate">{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title={contactText.copyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-neutral-100 hover:bg-maroon-50 px-3 py-2 text-xs font-semibold text-neutral-700 hover:text-maroon-800 border border-neutral-200 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-maroon-800" />
                      <span className="text-maroon-800">{contactText.copied}</span>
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

          {/* Right Column: Clean Unobstructed Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[380px]">
              <div className="absolute -inset-2.5 sm:-inset-3 rounded-[2.4rem] bg-gradient-to-tr from-maroon-800/20 via-neutral-900/10 to-maroon-600/15 blur-2xl" />

              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative rounded-[2rem] sm:rounded-[2.2rem] bg-neutral-950 p-2 sm:p-2.5 shadow-2xl shadow-neutral-950/20 border border-neutral-800"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[1.5rem] sm:rounded-[1.7rem] bg-neutral-900">
                  <Image
                    src={PROFILE.profileImage}
                    alt="Sorawit Wansen (ภู)"
                    fill
                    priority
                    sizes="(max-width: 640px) 320px, 380px"
                    className="object-cover object-center scale-[1.11] transition-transform duration-700 hover:scale-[1.15]"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* 2-Card Personal Info Row: Education (KKU Logo) & Location (Wanon Niwat Photo) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42 }}
          className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-neutral-200/80 grid gap-4 sm:grid-cols-2"
        >
          {/* Education Card with KKU Logo */}
          <div className="rounded-3xl bg-neutral-50 border border-neutral-200 p-5 sm:p-6 shadow-sm hover:border-maroon-800/50 hover:bg-white transition-all">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white border border-neutral-200 p-1.5 shadow-xs">
                <Image
                  src={t.infoCards.educationImage}
                  alt="ตราสัญลักษณ์มหาวิทยาลัยขอนแก่น"
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-maroon-800">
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
          <div className="rounded-3xl bg-neutral-50 border border-neutral-200 p-5 sm:p-6 shadow-sm hover:border-maroon-800/50 hover:bg-white transition-all">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 shadow-xs">
                <Image
                  src={t.infoCards.locationImage}
                  alt="อำเภอวานรนิวาส จังหวัดสกลนคร"
                  fill
                  sizes="56px"
                  className="object-cover object-center"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-maroon-800">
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
