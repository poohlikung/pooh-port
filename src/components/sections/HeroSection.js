"use client";

import { useEffect, useRef, useState } from "react";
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
import {
  ElectricLightning,
  GithubIcon,
  InstagramIcon,
  TechGravityField,
} from "@/components/ui";

export default function HeroSection() {
  const t = SITE_CONTENT.hero;
  const contactText = SITE_CONTENT.contact;

  const sectionRef = useRef(null);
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
      id="intro"
      ref={sectionRef}
      className="relative overflow-hidden bg-white scroll-mt-0 pt-32 pb-24 sm:pt-36 sm:pb-28 lg:pt-36 lg:pb-24"
    >
      <TechGravityField containerRef={sectionRef} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Reference Layout Row 1: Portrait LEFT + Greeting, Bio & CTAs RIGHT */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Portrait + Foreground FastAPI-Green Electric Lightning */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-4 flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[270px] sm:max-w-[310px] lg:max-w-[330px]">
              {/* Accent offset shape behind portrait (inspired by reference image) */}
              <div className="pointer-events-none absolute -top-3 -left-3 h-full w-full rounded-3xl bg-brand-500/18" />
              <div className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-3xl border-2 border-brand-500" />

              {/* Tilted Floating FastAPI Icon */}
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [-12, -8, -12] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute -left-5 top-8 z-30 h-12 w-12 items-center justify-center rounded-xl bg-white border-2 border-neutral-950 shadow-lg"
              >
                <Image
                  src="/images/tech/fastapi.svg"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
              </motion.div>

              {/* Tilted Floating React Icon */}
              <motion.div
                animate={{ y: [0, 6, 0], rotate: [12, 16, 12] }}
                transition={{
                  duration: 5.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="hidden sm:flex absolute -right-5 bottom-8 z-30 h-12 w-12 items-center justify-center rounded-xl bg-neutral-950 border-2 border-brand-500 shadow-lg"
              >
                <Image
                  src="/images/tech/react.svg"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
              </motion.div>

              {/* Original Blue-Background Portrait with Foreground FastAPI Electric Lightning */}
              <div className="relative overflow-hidden rounded-3xl border-2 border-neutral-950 bg-neutral-950 p-1.5 shadow-xl shadow-neutral-950/15">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-neutral-900">
                  <Image
                    src={PROFILE.profileImage}
                    alt="Sorawit Wansen (ภู)"
                    fill
                    priority
                    sizes="(max-width: 640px) 270px, 330px"
                    className="object-cover object-top"
                  />
                  <ElectricLightning />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: "สวัสดีครับ ผม..." + Role + Bio + Actions (mirrors "Hi! I'm Anishka") */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-8 text-left"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.55rem] xl:text-[2.75rem] font-extrabold tracking-tight text-neutral-950 leading-[1.18]">
              {t.greeting}{" "}
              <span className="text-brand-500">ภู — Sorawit Wansen</span>
            </h2>

            {/* Rotating Role Subtitle */}
            <div className="mt-3 min-h-8 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIndex}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.32, ease: "easeOut" }}
                  className="text-base sm:text-lg font-bold text-neutral-800 flex items-center gap-2.5"
                >
                  <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                  <span>{t.roles[roleIndex % t.roles.length]}</span>
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-4 text-sm sm:text-base lg:text-lg leading-relaxed text-neutral-600">
              {t.intro}
            </p>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 px-6 py-3 text-sm font-bold tracking-wide uppercase text-white shadow-md shadow-brand-500/20 transition-all hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                <span>{t.ctaResume}</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 px-5 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
              >
                <ExternalLink className="h-4 w-4 text-brand-300" />
                <span>{t.ctaPreviewResume}</span>
              </a>

              <a
                href="#projects"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-neutral-300 hover:border-brand-500 bg-white px-5 py-3 text-sm font-bold text-neutral-900 hover:text-brand-600 transition-colors"
              >
                <span>{t.ctaProjects}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Social Links Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-neutral-50 hover:bg-neutral-950 px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:text-white border border-neutral-200 transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-neutral-50 hover:bg-brand-500 px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:text-white border border-neutral-200 transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{PROFILE.instagramHandle}</span>
              </a>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex max-w-full items-center gap-2 rounded-xl bg-neutral-50 hover:border-brand-500 px-3.5 py-2 text-xs font-medium text-neutral-800 border border-neutral-200 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-brand-600" />
                  <span className="font-mono truncate">{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title={contactText.copyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-neutral-100 hover:bg-brand-50 px-3 py-2 text-xs font-semibold text-neutral-700 hover:text-brand-700 border border-neutral-200 transition-colors"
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
            </div>
          </motion.div>
        </div>

        {/* Reference Layout Row 2: Two Clean Outlined Cards Side-by-Side (mirrors "Tools" & "Industries" boxes) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-7 sm:mt-9 grid gap-4 sm:grid-cols-2"
        >
          {/* Education Outlined Card with KKU Logo */}
          <div className="group rounded-2xl border border-neutral-200 bg-white hover:border-brand-500 p-5 sm:p-6 shadow-2xs hover:shadow-md transition-all">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600 mb-3">
              {t.infoCards.educationLabel}
            </p>
            <div className="flex items-center gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-neutral-50 border border-neutral-200 p-1.5">
                <Image
                  src={t.infoCards.educationImage}
                  alt="ตราสัญลักษณ์มหาวิทยาลัยขอนแก่น"
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-neutral-950 leading-snug">
                  {t.infoCards.educationTitle}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-neutral-600">
                  {t.infoCards.educationSub}
                </p>
              </div>
            </div>
          </div>

          {/* Location Outlined Card with Wanon Niwat Landmark Photo */}
          <div className="group rounded-2xl border border-neutral-200 bg-white hover:border-brand-500 p-5 sm:p-6 shadow-2xs hover:shadow-md transition-all">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600 mb-3">
              {t.infoCards.locationLabel}
            </p>
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200">
                <Image
                  src={t.infoCards.locationImage}
                  alt="อำเภอวานรนิวาส จังหวัดสกลนคร"
                  fill
                  sizes="56px"
                  className="object-cover object-center"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-neutral-950 leading-snug">
                  {t.infoCards.locationTitle}
                </h3>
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
