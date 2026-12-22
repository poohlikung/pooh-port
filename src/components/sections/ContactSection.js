"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Download,
  ExternalLink,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  FileText,
} from "lucide-react";
import { PROFILE, SITE_CONTENT } from "@/data";
import { GithubIcon, InstagramIcon, SectionHeading } from "@/components/ui";

export default function ContactSection() {
  const t = SITE_CONTENT.contact;

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 bg-neutral-50 border-t border-neutral-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          icon={Send}
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
        />

        {/* Contact Channel Cards */}
        <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -4 }}
            className="sm:col-span-2 rounded-3xl bg-white border border-neutral-200 p-5 sm:p-6 shadow-sm hover:border-maroon-800/60 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-maroon-800 text-white">
                <Mail className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-neutral-500">
                {t.emailLabel}
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 block break-all font-mono text-sm sm:text-lg font-bold text-neutral-950 hover:text-maroon-800 transition-colors"
              >
                {PROFILE.email}
              </a>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row flex-wrap gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl bg-maroon-800 hover:bg-maroon-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{t.sendEmail}</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex flex-1 sm:flex-none cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 px-4 py-2.5 text-xs font-semibold text-neutral-800 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-maroon-800" />
                    <span className="text-maroon-800">{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t.copyEmail}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* GitHub Card */}
          <motion.a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            whileHover={{ y: -4 }}
            className="group rounded-3xl bg-white border border-neutral-200 p-5 sm:p-6 shadow-sm hover:border-neutral-950 transition-all flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-950 text-white">
                <GithubIcon className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-5 w-5 text-neutral-400 group-hover:text-maroon-800 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <div className="mt-5 sm:mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                GitHub
              </p>
              <p className="mt-1 font-mono text-base font-bold text-neutral-950">
                {PROFILE.githubHandle}
              </p>
              <p className="mt-1 text-xs text-neutral-500">{t.githubLabel}</p>
            </div>
          </motion.a>

          {/* Instagram Card */}
          <motion.a
            href={PROFILE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            whileHover={{ y: -4 }}
            className="group rounded-3xl bg-white border border-neutral-200 p-5 sm:p-6 shadow-sm hover:border-maroon-800 transition-all flex flex-col justify-between"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-maroon-800 text-white">
                <InstagramIcon className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-5 w-5 text-neutral-400 group-hover:text-maroon-800 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <div className="mt-5 sm:mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                Instagram
              </p>
              <p className="mt-1 font-mono text-base font-bold text-neutral-950">
                {PROFILE.instagramHandle}
              </p>
              <p className="mt-1 text-xs text-neutral-500">{t.instagramLabel}</p>
            </div>
          </motion.a>
        </div>

        {/* Resume Spotlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-5 sm:mt-6 relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-950 via-maroon-950 to-maroon-800 p-6 sm:p-9 text-white shadow-xl shadow-neutral-950/20"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-maroon-500/20 blur-2xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] sm:text-xs font-semibold">
                <FileText className="h-3.5 w-3.5 text-maroon-200" />
                <span>Sorawit-Wansen-Resume.pdf</span>
                <span className="opacity-50">•</span>
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3 w-3 text-maroon-200" /> {PROFILE.phone}
                </span>
              </div>
              <h3 className="mt-3 text-xl sm:text-3xl font-bold leading-snug">
                {t.resumeCardTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-neutral-200 leading-relaxed">
                {t.resumeCardSub}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-white hover:bg-maroon-50 px-6 py-3.5 text-sm sm:text-base font-bold text-maroon-900 shadow-md transition-transform hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" />
                <span>{t.downloadResume}</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 px-5 py-3.5 text-sm sm:text-base font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{t.openResume}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
