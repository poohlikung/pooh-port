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
      className="relative overflow-hidden bg-paper bg-dot-grid scroll-mt-0 pt-32 pb-24 sm:pt-36 sm:pb-28 lg:pt-36 lg:pb-24"
    >
      <TechGravityField containerRef={sectionRef} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Row 1: Bold Framed Portrait LEFT + Editorial Intro & Tactile CTAs RIGHT */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Portrait + Foreground FastAPI-Green Electric Lightning */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[270px] sm:max-w-[305px] lg:max-w-[325px]">
              {/* Hard Graphic Offset Accent Layers */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -left-2.5 h-full w-full border-2 border-ink bg-brand-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-2.5 h-full w-full bg-ink"
              />

              {/* Tilted Floating FastAPI Stamp */}
              <motion.div
                animate={{ y: [0, -5, 0], rotate: [-10, -6, -10] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
                className="hidden sm:flex absolute -left-5 top-7 z-30 h-12 w-12 items-center justify-center border-2 border-ink bg-white shadow-[4px_4px_0px_#070909]"
              >
                <Image
                  src="/images/tech/fastapi.svg"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
              </motion.div>

              {/* Tilted Floating React Stamp */}
              <motion.div
                animate={{ y: [0, 5, 0], rotate: [10, 14, 10] }}
                transition={{
                  duration: 5.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                aria-hidden="true"
                className="hidden sm:flex absolute -right-5 bottom-7 z-30 h-12 w-12 items-center justify-center border-2 border-ink bg-ink shadow-[4px_4px_0px_#049688]"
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
              <div className="relative overflow-hidden border-2 border-ink bg-ink p-1.5">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-900">
                  <Image
                    src={PROFILE.profileImage}
                    alt="Sorawit Wansen (ภู)"
                    fill
                    priority
                    sizes="(max-width: 640px) 270px, 325px"
                    className="object-cover object-top"
                  />
                  <ElectricLightning />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Headline + Role Stamp + Bio + Mechanical Buttons */}
          <div className="lg:col-span-8 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.55rem] xl:text-[2.75rem] font-extrabold tracking-tight text-ink leading-[1.16] text-balance">
              {t.greeting}{" "}
              <span className="inline-block border-b-4 border-brand-500 pb-0.5 text-ink">
                ภู — Sorawit Wansen
              </span>
            </h2>

            {/* Rotating Role Status Bar */}
            <div className="mt-4 min-h-10 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIndex}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="inline-flex items-center gap-2.5 border-2 border-ink bg-white px-3.5 py-1.5 text-sm sm:text-base font-bold text-ink shadow-[3px_3px_0px_#049688]"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-2.5 w-2.5 shrink-0 bg-brand-500"
                  />
                  <span>{t.roles[roleIndex % t.roles.length]}</span>
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-5 max-w-[60ch] text-base sm:text-[1.0625rem] leading-[1.7] text-ink-muted">
              {t.intro}
            </p>

            {/* Primary & Secondary Mechanical Neo-Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 border-2 border-ink bg-brand-600 hover:bg-brand-700 px-6 py-3 text-sm font-bold tracking-wide text-white shadow-[4px_4px_0px_#070909] neo-press"
              >
                <Download
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                <span>{t.ctaResume}</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border-2 border-ink bg-ink hover:bg-neutral-800 px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0px_#049688] neo-press"
              >
                <ExternalLink
                  className="h-4 w-4 text-brand-400"
                  aria-hidden="true"
                />
                <span>{t.ctaPreviewResume}</span>
              </a>

              <a
                href="#projects"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 border-2 border-ink bg-white hover:bg-brand-50 px-5 py-3 text-sm font-bold text-ink shadow-[4px_4px_0px_#070909] neo-press"
              >
                <span>{t.ctaProjects}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Social Links Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-ink bg-white hover:bg-ink px-3.5 py-2 text-xs font-bold text-ink hover:text-white shadow-[3px_3px_0px_#070909] neo-press"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-ink bg-white hover:bg-brand-600 px-3.5 py-2 text-xs font-bold text-ink hover:text-white shadow-[3px_3px_0px_#070909] neo-press"
              >
                <InstagramIcon className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.instagramHandle}</span>
              </a>

              <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex max-w-full items-center gap-2 border-2 border-ink bg-white hover:bg-brand-50 px-3.5 py-2 text-xs font-semibold text-ink shadow-[3px_3px_0px_#070909] neo-press"
                >
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  <span className="font-mono truncate">{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title={contactText.copyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-ink bg-paper-alt hover:bg-brand-500 px-3 py-2 text-xs font-bold text-ink shadow-[3px_3px_0px_#070909] neo-press"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-brand-700"
                        aria-hidden="true"
                      />
                      <span>{contactText.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{contactText.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Two Sharp Neo-Editorial Outlined Cards (Education + Location) */}
        <div className="mt-8 sm:mt-10 grid gap-5 sm:grid-cols-2">
          {/* Education Card with KKU Logo */}
          <div className="border-2 border-ink bg-white p-5 sm:p-6 shadow-[5px_5px_0px_#070909] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#049688]">
            <p className="inline-block bg-brand-600 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-white mb-3.5">
              {t.infoCards.educationLabel}
            </p>
            <div className="flex items-center gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center border-2 border-ink bg-paper p-1.5">
                <Image
                  src={t.infoCards.educationImage}
                  alt="ตราสัญลักษณ์มหาวิทยาลัยขอนแก่น"
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-extrabold text-ink leading-snug">
                  {t.infoCards.educationTitle}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-ink-muted">
                  {t.infoCards.educationSub}
                </p>
              </div>
            </div>
          </div>

          {/* Location Card with Wanon Niwat Landmark Photo */}
          <div className="border-2 border-ink bg-white p-5 sm:p-6 shadow-[5px_5px_0px_#070909] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#049688]">
            <p className="inline-block bg-ink px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-brand-300 mb-3.5">
              {t.infoCards.locationLabel}
            </p>
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden border-2 border-ink bg-neutral-200">
                <Image
                  src={t.infoCards.locationImage}
                  alt="อำเภอวานรนิวาส จังหวัดสกลนคร"
                  fill
                  sizes="56px"
                  className="object-cover object-center"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-extrabold text-ink leading-snug">
                  {t.infoCards.locationTitle}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-ink-muted">
                  {t.infoCards.locationSub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
