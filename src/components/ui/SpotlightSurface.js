"use client";

import { useRef } from "react";

/**
 * Refined Swiss hairline surface with a compositor-friendly pointer-tracking
 * FastAPI-green radial sheen. Zero React re-renders on pointer move.
 */
export default function SpotlightSurface({
  as: Component = "div",
  dark = false,
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);

  const handlePointerMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
    el.style.setProperty("--spot-opacity", "1");
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--spot-opacity", "0");
  };

  const glowColor = dark
    ? "rgba(30, 196, 179, 0.14)"
    : "rgba(4, 150, 136, 0.085)";

  return (
    <Component
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        style={{
          opacity: "var(--spot-opacity, 0)",
          background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${glowColor}, transparent 68%)`,
        }}
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
      />
      {children}
    </Component>
  );
}
