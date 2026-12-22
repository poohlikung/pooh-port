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
  FileText,
} from "lucide-react";
import { PROFILE, SITE_CONTENT } from "@/data";
import {
  GithubIcon,
  InstagramIcon,
  SectionHeading,
  SpotlightSurface,
} from "@/components/ui";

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
    <section id="contact" className="relative bg-ink text-white">
      <div className="relative overflow-hidden py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-brand-500/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            subtitle={t.subtitle}
            align="left"
            dark
          />

          {/* Clean Contact Info Strip */}
          <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm sm:text-base text-neutral-300">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
            >
              <Phone
                className="h-4 w-4 text-brand-400 shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono tabular-nums">{PROFILE.phone}</span>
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
                className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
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
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:border-brand-400/60 hover:bg-brand-600/90 px-2.5 py-1.5 text-xs font-medium text-neutral-200 hover:text-white transition-colors"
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

            <div className="flex items-center gap-2.5 lg:ml-auto">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] hover:border-brand-400/60 hover:bg-white hover:text-ink px-3.5 py-2 text-xs font-medium text-white transition-colors duration-200"
              >
                <GithubIcon className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.githubHandle}</span>
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] hover:border-brand-400/60 hover:bg-white hover:text-ink px-3.5 py-2 text-xs font-medium text-white transition-colors duration-200"
              >
                <InstagramIcon className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Cursor-Spotlight Resume Download Bar */}
          <SpotlightSurface
            dark
            className="mt-9 rounded-2xl border border-brand-500/35 bg-white/[0.03] p-6 sm:p-8"
          >
            <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-brand-300">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE.resumeFileName}</span>
                </div>
                <h3 className="mt-1.5 text-lg sm:text-2xl font-bold tracking-[-0.02em] text-white">
                  {t.resumeCardTitle}
                </h3>
                <p className="mt-1 text-sm text-neutral-300">
                  {t.resumeCardSub}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white hover:bg-brand-50 px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200"
                >
                  <Download
                    className="h-4 w-4 text-brand-700"
                    aria-hidden="true"
                  />
                  <span>{t.downloadResume}</span>
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] hover:border-brand-400 hover:bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{t.openResume}</span>
                </a>
              </div>
            </div>
          </SpotlightSurface>
        </div>
      </div>
    </section>
  );
}
