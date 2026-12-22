"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  ExternalLink,
  Copy,
  Check,
  Send,
  FileText,
} from "lucide-react";
import { PROFILE, SITE_CONTENT } from "@/data";
import { GithubIcon, InstagramIcon, SectionHeading } from "@/components/ui";

export default function ContactSection() {
  const t = SITE_CONTENT.contact;

  const [senderName, setSenderName] = useState("");
  const [senderTopic, setSenderTopic] = useState("");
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = senderName
      ? `ติดต่อจากเว็บ Portfolio — ${senderName}`
      : "ติดต่อจากเว็บ Portfolio";
    const body = `สวัสดีครับ คุณภู\n\nผมชื่อ: ${senderName || "-"}\nสนใจติดต่อเรื่อง: ${senderTopic || "-"}\n`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="relative bg-neutral-950 text-white">
      {/* Figma Full-Width Gradient Separator Line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-neutral-950 via-maroon-700 to-neutral-950" />

      <div className="relative overflow-hidden py-16 sm:py-24">
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-maroon-800/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Figma-Style Bold Left Heading + Long Gradient Underline */}
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            subtitle={t.subtitle}
            align="left"
            dark
          />

          {/* Figma Signature Inline Sentence Form ("My name is [Name] I am interested in [Message] [SEND]") */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="mt-10 flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
              <label
                htmlFor="contact-name"
                className="text-base sm:text-lg font-medium text-neutral-200 whitespace-nowrap"
              >
                สวัสดีครับ ผมชื่อ
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="ชื่อของคุณ"
                className="w-full sm:w-52 bg-black/50 border border-neutral-700 focus:border-maroon-500 px-4 py-2.5 text-sm sm:text-base text-white placeholder:text-neutral-500 outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
              <label
                htmlFor="contact-topic"
                className="text-base sm:text-lg font-medium text-neutral-200 whitespace-nowrap"
              >
                สนใจติดต่อเรื่อง
              </label>
              <input
                id="contact-topic"
                type="text"
                value={senderTopic}
                onChange={(e) => setSenderTopic(e.target.value)}
                placeholder="งานเว็บ / โปรเจกต์ / สอบถาม"
                className="w-full sm:w-64 bg-black/50 border border-neutral-700 focus:border-maroon-500 px-4 py-2.5 text-sm sm:text-base text-white placeholder:text-neutral-500 outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 bg-maroon-800 hover:bg-maroon-700 px-7 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-maroon-950/50 transition-colors"
            >
              <Send className="h-4 w-4" />
              <span>ส่งข้อความ</span>
            </button>
          </motion.form>

          {/* Figma Horizontal Contact Info Strip (Phone, Location, Email + Copy, Socials) */}
          <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm sm:text-base text-neutral-200">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2.5 hover:text-maroon-300 transition-colors"
            >
              <Phone className="h-4 w-4 text-maroon-500 shrink-0" />
              <span className="font-mono">{PROFILE.phone}</span>
            </a>

            <span className="inline-flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-maroon-500 shrink-0" />
              <span>วานรนิวาส, จ.สกลนคร • ขอนแก่น</span>
            </span>

            <div className="inline-flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 hover:text-maroon-300 transition-colors"
              >
                <Mail className="h-4 w-4 text-maroon-500 shrink-0" />
                <span className="font-mono break-all">{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1 border border-white/15 bg-white/5 hover:bg-maroon-800 px-2.5 py-1 text-xs font-semibold text-neutral-200 hover:text-white transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-maroon-300" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>{t.copyEmail}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 lg:ml-auto">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 bg-white/5 hover:border-maroon-500 hover:bg-maroon-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                <GithubIcon className="h-4 w-4" />
                <span>{PROFILE.githubHandle}</span>
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 bg-white/5 hover:border-maroon-500 hover:bg-maroon-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{PROFILE.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Sharp Resume Download Bar */}
          <div className="mt-8 border border-maroon-800/70 bg-gradient-to-r from-maroon-950/90 via-neutral-900 to-neutral-950 p-6 sm:p-7 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-maroon-300">
                <FileText className="h-4 w-4" />
                <span>{PROFILE.resumeFileName}</span>
              </div>
              <h3 className="mt-1.5 text-lg sm:text-2xl font-bold text-white">
                {t.resumeCardTitle}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-neutral-300">
                {t.resumeCardSub}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-white hover:bg-maroon-50 px-6 py-3 text-sm font-bold text-maroon-900 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>{t.downloadResume}</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-white/25 bg-white/5 hover:bg-maroon-800 hover:border-maroon-800 px-5 py-3 text-sm font-semibold text-white transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{t.openResume}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
