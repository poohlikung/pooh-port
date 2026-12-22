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
  GithubIcon,
  InstagramIcon,
  MagneticButton,
  SpotlightSurface,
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
    }, 3400);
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
      className="relative overflow-hidden bg-white bg-swiss-grid border-b border-hairline scroll-mt-0 pt-32 pb-24 sm:pt-36 sm:pb-28 lg:pt-36 lg:pb-24"
    >
      <TechGravityField containerRef={sectionRef} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Row 1: Swiss Gallery Framed Portrait LEFT + Editorial Intro & Magnetic CTAs RIGHT */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Clean Original Blue-Background Portrait */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[270px] sm:max-w-[305px] lg:max-w-[325px]">
              {/* Subtle Architectural Hairline Offset Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 rounded-[22px] border border-hairline/90"
              />

              {/* Clean Hairline Mat Portrait Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-hairline bg-white p-2 shadow-[0_22px_48px_-22px_rgba(9,12,12,0.16)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-neutral-900">
                  <Image
                    src={PROFILE.profileImage}
                    alt="Sorawit Wansen (ภู)"
                    fill
                    priority
                    sizes="(max-width: 640px) 270px, 325px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Headline + Role + Bio + Magnetic Primary CTA */}
          <div className="lg:col-span-8 text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-[2.8rem] font-bold tracking-[-0.03em] text-ink leading-[1.16] text-balance">
              {t.greeting}{" "}
              <span className="text-brand-600">ภู — Sorawit Wansen</span>
            </h2>

            {/* Clean Rotating Role Strip */}
            <div className="mt-4 min-h-8 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIndex}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.26, ease: "easeOut" }}
                  className="inline-flex items-center gap-2.5 text-base sm:text-lg font-medium text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 shrink-0 rounded-full bg-brand-500 ring-4 ring-brand-500/15"
                  />
                  <span>{t.roles[roleIndex % t.roles.length]}</span>
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-4 max-w-[58ch] text-base sm:text-[1.0625rem] leading-[1.75] text-ink-muted">
              {t.intro}
            </p>

            {/* Recruiter-First Action Row (Magnetic Primary CTA) */}
            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <MagneticButton className="w-full sm:w-auto">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_10px_24px_-10px_rgba(2,115,104,0.55)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Download
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>{t.ctaResume}</span>
                </a>
              </MagneticButton>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-ink hover:bg-neutral-800 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              >
                <ExternalLink
                  className="h-4 w-4 text-brand-300"
                  aria-hidden="true"
                />
                <span>{t.ctaPreviewResume}</span>
              </a>

              <a
                href="#projects"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-hairline hover:border-ink bg-white px-5 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>{t.ctaProjects}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Quiet Swiss Hairline Social & Direct Contact Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-paper/70 hover:border-ink hover:bg-ink px-3.5 py-2 text-xs font-medium text-ink hover:text-white transition-colors duration-200"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-paper/70 hover:border-brand-600 hover:bg-brand-600 px-3.5 py-2 text-xs font-medium text-ink hover:text-white transition-colors duration-200"
              >
                <InstagramIcon className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.instagramHandle}</span>
              </a>

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex max-w-full items-center gap-2 rounded-lg border border-hairline bg-paper/70 hover:border-brand-500 bg-white px-3.5 py-2 text-xs font-medium text-ink transition-colors duration-200"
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
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-hairline bg-white hover:border-brand-500 hover:text-brand-700 px-3 py-2 text-xs font-medium text-ink-muted transition-colors duration-200"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-brand-600"
                        aria-hidden="true"
                      />
                      <span className="text-brand-700 font-semibold">
                        {contactText.copied}
                      </span>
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

        {/* Row 2: Two Cursor-Spotlight Hairline Cards (Education + Location) */}
        <div className="mt-9 sm:mt-11 grid gap-4 sm:grid-cols-2">
          {/* Education Card with KKU Logo */}
          <SpotlightSurface className="swiss-card rounded-2xl p-5 sm:p-6 hover:-translate-y-0.5">
            <div className="relative z-10">
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-brand-700 mb-3">
                {t.infoCards.educationLabel}
              </p>
              <div className="flex items-center gap-4">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-hairline bg-paper p-1.5">
                  <Image
                    src={t.infoCards.educationImage}
                    alt="ตราสัญลักษณ์มหาวิทยาลัยขอนแก่น"
                    width={44}
                    height={44}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-ink leading-snug">
                    {t.infoCards.educationTitle}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-ink-muted tabular-nums">
                    {t.infoCards.educationSub}
                  </p>
                </div>
              </div>
            </div>
          </SpotlightSurface>

          {/* Location Card with Wanon Niwat Landmark Photo */}
          <SpotlightSurface className="swiss-card rounded-2xl p-5 sm:p-6 hover:-translate-y-0.5">
            <div className="relative z-10">
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-brand-700 mb-3">
                {t.infoCards.locationLabel}
              </p>
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-hairline bg-paper">
                  <Image
                    src={t.infoCards.locationImage}
                    alt="อำเภอวานรนิวาส จังหวัดสกลนคร"
                    fill
                    sizes="56px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-ink leading-snug">
                    {t.infoCards.locationTitle}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-sm text-ink-muted">
                    {t.infoCards.locationSub}
                  </p>
                </div>
              </div>
            </div>
          </SpotlightSurface>
        </div>
      </div>
    </section>
  );
}
