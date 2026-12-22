"use client";

import { useState } from "react";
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
    <section id="contact" className="relative bg-ink text-white">
      {/* Crisp FastAPI-Green Top Accent Strip */}
      <div className="h-1.5 w-full bg-brand-500" />

      <div className="relative overflow-hidden py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            subtitle={t.subtitle}
            align="left"
            dark
          />

          {/* Framed Neo-Editorial Inline Sentence Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-10 border-2 border-white/25 bg-ink-soft p-5 sm:p-7 shadow-[6px_6px_0px_#049688] flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5">
              <label
                htmlFor="contact-name"
                className="text-base sm:text-lg font-bold text-white whitespace-nowrap"
              >
                สวัสดีครับ ผมชื่อ
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="ชื่อของคุณ"
                className="w-full sm:w-52 border-2 border-white/35 bg-ink focus:border-brand-400 px-4 py-2.5 text-base text-white placeholder:text-neutral-400 transition-colors"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5">
              <label
                htmlFor="contact-topic"
                className="text-base sm:text-lg font-bold text-white whitespace-nowrap"
              >
                สนใจติดต่อเรื่อง
              </label>
              <input
                id="contact-topic"
                type="text"
                value={senderTopic}
                onChange={(e) => setSenderTopic(e.target.value)}
                placeholder="งานเว็บ / โปรเจกต์ / สอบถาม"
                className="w-full sm:w-64 border-2 border-white/35 bg-ink focus:border-brand-400 px-4 py-2.5 text-base text-white placeholder:text-neutral-400 transition-colors"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 border-2 border-white bg-brand-500 hover:bg-white px-7 py-3 text-sm font-extrabold tracking-wide text-ink shadow-[4px_4px_0px_#ffffff] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>ส่งข้อความ</span>
            </button>
          </form>

          {/* Horizontal Contact Info Strip */}
          <div className="mt-10 pt-8 border-t-2 border-white/15 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm sm:text-base text-neutral-200">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2.5 hover:text-brand-300 transition-colors"
            >
              <Phone
                className="h-4 w-4 text-brand-400 shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono font-semibold">{PROFILE.phone}</span>
            </a>

            <span className="inline-flex items-center gap-2.5">
              <MapPin
                className="h-4 w-4 text-brand-400 shrink-0"
                aria-hidden="true"
              />
              <span>วานรนิวาส, จ.สกลนคร • ขอนแก่น</span>
            </span>

            <div className="inline-flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 hover:text-brand-300 transition-colors"
              >
                <Mail
                  className="h-4 w-4 text-brand-400 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono break-words">{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-white/30 bg-ink-soft hover:bg-brand-500 hover:border-brand-500 hover:text-ink px-3 py-1.5 text-xs font-bold text-white transition-colors"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-brand-300"
                      aria-hidden="true"
                    />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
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
                className="inline-flex items-center gap-2 border-2 border-white/30 bg-ink-soft hover:border-brand-400 hover:bg-brand-500 hover:text-ink px-3.5 py-2 text-xs font-bold text-white shadow-[3px_3px_0px_#049688] transition-colors"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.githubHandle}</span>
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-white/30 bg-ink-soft hover:border-brand-400 hover:bg-brand-500 hover:text-ink px-3.5 py-2 text-xs font-bold text-white shadow-[3px_3px_0px_#049688] transition-colors"
              >
                <InstagramIcon className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Sharp Neo-Editorial Resume Download Bar */}
          <div className="mt-9 border-2 border-brand-500 bg-ink-soft p-6 sm:p-7 shadow-[7px_7px_0px_#049688] flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-brand-300">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.resumeFileName}</span>
              </div>
              <h3 className="mt-1.5 text-lg sm:text-2xl font-extrabold text-white">
                {t.resumeCardTitle}
              </h3>
              <p className="mt-1 text-sm text-neutral-300">{t.resumeCardSub}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border-2 border-ink bg-white hover:bg-brand-500 px-6 py-3 text-sm font-extrabold text-ink shadow-[4px_4px_0px_#049688] transition-colors"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.downloadResume}</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border-2 border-white/35 bg-ink hover:bg-brand-500 hover:border-brand-500 hover:text-ink px-5 py-3 text-sm font-bold text-white transition-colors"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{t.openResume}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
