"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";

const DESKTOP_VIDEO_SRC = "/videos/portfolio-intro-desktop.mp4";
const MOBILE_VIDEO_SRC = "/videos/portfolio-intro-mobile.mp4";
const DESKTOP_POSTER_SRC = "/videos/portfolio-poster-desktop.jpg";
const MOBILE_POSTER_SRC = "/videos/portfolio-poster-mobile.jpg";

// Switch cleanly between 16:9 Desktop and 9:16 Mobile masters so PORTFOLIO never clips on any aspect ratio
const PORTRAIT_ASPECT_THRESHOLD = 1.15;

export default function PortfolioCoverSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const resumeTimeRef = useRef(0);
  const userPausedRef = useRef(false);

  const [variant, setVariant] = useState(null);
  const [videoReady, setVideoReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [controlsVisible, setControlsVisible] = useState(true);

  // Detect viewport aspect ratio (Desktop vs Mobile/Portrait) and handle live resize / rotation
  useEffect(() => {
    let rafId = null;

    const updateVariant = () => {
      const width = window.innerWidth || 1280;
      const height = window.innerHeight || 720;
      const nextVariant =
        width / height < PORTRAIT_ASPECT_THRESHOLD ? "mobile" : "desktop";

      setVariant((prev) => {
        if (prev && prev !== nextVariant && videoRef.current) {
          resumeTimeRef.current = videoRef.current.currentTime || 0;
          setVideoReady(false);
        }
        return nextVariant;
      });
    };

    const onResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateVariant();
        rafId = null;
      });
    };

    updateVariant();
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onResize, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Pause cleanly when scrolled completely out of view (saves GPU/battery)
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || !variant) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const currentVideo = videoRef.current;
        if (!entry || !currentVideo) return;
        setControlsVisible(entry.intersectionRatio >= 0.35);
        if (entry.isIntersecting) {
          if (!userPausedRef.current) {
            currentVideo.play().catch(() => {});
          }
        } else {
          currentVideo.pause();
        }
      },
      { threshold: [0.15, 0.35] }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [variant]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      userPausedRef.current = true;
      video.pause();
      setIsPlaying(false);
      return;
    }

    if (resumeTimeRef.current > 0 && Number.isFinite(video.duration)) {
      video.currentTime = Math.min(
        resumeTimeRef.current,
        Math.max(0, video.duration - 0.1)
      );
      resumeTimeRef.current = 0;
    }

    if (!userPausedRef.current) {
      video.play().catch(() => {
        setIsPlaying(false);
      });
    }
  };

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    userPausedRef.current = false;
    video.currentTime = 0;
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      userPausedRef.current = false;
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const videoSrc = variant === "mobile" ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC;
  const posterSrc =
    variant === "mobile" ? MOBILE_POSTER_SRC : DESKTOP_POSTER_SRC;

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="หน้าปก Portfolio"
      className="relative flex h-[100dvh] min-h-[540px] w-full items-center justify-center overflow-hidden bg-brand-950 text-white border-b-2 border-ink"
    >
      {/* Semantic H1 for SEO & Screen Readers */}
      <h1 className="sr-only">PORTFOLIO — Sorawit Wansen (ภู)</h1>

      {/* Instant Responsive Poster Layer (Zero CLS / Zero Blank Screen Before First Frame) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <picture className="block h-full w-full">
          <source
            media="(max-aspect-ratio: 115/100)"
            srcSet={MOBILE_POSTER_SRC}
          />
          <img
            src={DESKTOP_POSTER_SRC}
            alt=""
            className="h-full w-full object-cover object-center select-none"
          />
        </picture>
      </div>

      {/* Responsive Full-Bleed Marvel-Style FastAPI-Green PORTFOLIO Video */}
      {variant && (
        <video
          key={variant}
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          aria-label="วิดีโออินโทรหน้าปก Portfolio สไตล์ Marvel โทนสีเขียว"
          onLoadedMetadata={handleLoadedMetadata}
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => {
            setVideoReady(true);
            setIsPlaying(true);
          }}
          onPause={() => setIsPlaying(false)}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Subtle Bottom Gradient Scrim so Controls & Scroll Cue Stay Ultra-Legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent"
      />

      {/* Centered Sharp Square FastAPI-Green Down Arrow Button */}
      <motion.a
        href="#intro"
        aria-label="เลื่อนลงไปยังหน้าแรก"
        title="เลื่อนลงไปยังหน้าแรก"
        tabIndex={controlsVisible ? 0 : -1}
        initial={{ opacity: 0 }}
        animate={{ opacity: controlsVisible ? 1 : 0, y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.25 },
          y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className={`absolute bottom-7 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex h-12 w-12 shrink-0 items-center justify-center border-2 border-ink bg-brand-500 hover:bg-white text-white hover:text-ink shadow-[4px_4px_0px_#070909] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-colors ${
          controlsVisible ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <ArrowDown className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
      </motion.a>

      {/* Bold Neo-Editorial Floating Media Controls (Sound / Replay / Play-Pause) */}
      <div
        role="group"
        aria-label="ควบคุมวิดีโอหน้าปก"
        className={`absolute bottom-7 right-3 sm:bottom-10 sm:right-8 z-20 flex items-center gap-1.5 transition-opacity duration-200 ${
          controlsVisible
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? "เปิดเสียงวิดีโอ" : "ปิดเสียงวิดีโอ"}
          title={isMuted ? "เปิดเสียง" : "ปิดเสียง"}
          tabIndex={controlsVisible ? 0 : -1}
          className="flex h-10 w-10 sm:h-11 sm:w-11 cursor-pointer items-center justify-center border-2 border-white/30 bg-ink/80 text-white backdrop-blur-sm shadow-[3px_3px_0px_#049688] hover:border-ink hover:bg-brand-500 hover:text-ink transition-colors"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={handleReplay}
          aria-label="เล่นอินโทรใหม่อีกครั้ง"
          title="เล่นใหม่ตั้งแต่ต้น"
          tabIndex={controlsVisible ? 0 : -1}
          className="flex h-10 w-10 sm:h-11 sm:w-11 cursor-pointer items-center justify-center border-2 border-white/30 bg-ink/80 text-white backdrop-blur-sm shadow-[3px_3px_0px_#049688] hover:border-ink hover:bg-brand-500 hover:text-ink transition-colors"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? "หยุดวิดีโอชั่วคราว" : "เล่นวิดีโอต่อ"}
          title={isPlaying ? "หยุดชั่วคราว" : "เล่นต่อ"}
          tabIndex={controlsVisible ? 0 : -1}
          className="flex h-10 w-10 sm:h-11 sm:w-11 cursor-pointer items-center justify-center border-2 border-white/30 bg-ink/80 text-white backdrop-blur-sm shadow-[3px_3px_0px_#049688] hover:border-ink hover:bg-brand-500 hover:text-ink transition-colors"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
