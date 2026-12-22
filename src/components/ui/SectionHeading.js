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
        <div
          className={`inline-flex items-center gap-2.5 text-xs font-mono font-medium tracking-[0.14em] ${
            dark ? "text-brand-300" : "text-brand-700"
          }`}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-brand-500"
          />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2
        className={`mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.16] text-balance ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3.5 max-w-[60ch] text-base sm:text-[1.0625rem] leading-[1.7] ${
            dark ? "text-neutral-300" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
