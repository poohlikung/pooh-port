"use client";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = false,
  className = "",
}) {
  const isCentered = align === "center";

  return (
    <div
      className={`${
        isCentered ? "mx-auto text-center items-center" : "items-start text-left"
      } flex flex-col ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 border-2 px-3 py-1 text-xs font-bold tracking-wide ${
            dark
              ? "border-brand-400 bg-brand-950/90 text-brand-300 shadow-[3px_3px_0px_#049688]"
              : "border-ink bg-white text-ink shadow-[3px_3px_0px_#049688]"
          }`}
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 bg-brand-500"
          />
          <span>{eyebrow}</span>
        </span>
      )}

      <h2
        className={`mt-4 text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold tracking-tight leading-[1.15] text-balance ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3.5 max-w-[62ch] text-base sm:text-[1.0625rem] leading-[1.65] ${
            dark ? "text-neutral-300" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
