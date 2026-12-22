import Image from "next/image";
import {
  Layers,
  Blocks,
  CheckCheck,
  Globe,
  Layout,
  Users,
  Search,
  Cookie,
  Sliders,
  Bot,
  Radio,
  Cpu,
  Wrench,
  Code2,
} from "lucide-react";

const LUCIDE_MAP = {
  Layers,
  Blocks,
  CheckCheck,
  Globe,
  Layout,
  Users,
  Search,
  Cookie,
  Sliders,
  Bot,
  Radio,
  Cpu,
  Wrench,
};

export default function ProjectTechIcons({ items, size = "sm" }) {
  const boxClass = size === "md" ? "h-11 w-11" : "h-9 w-9";
  const imgClass = size === "md" ? "h-6 w-6" : "h-5 w-5";
  const lucideClass = size === "md" ? "h-5 w-5" : "h-4 w-4";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((tech) => {
        const LucideIcon = tech.lucide ? LUCIDE_MAP[tech.lucide] || Code2 : null;
        return (
          <div
            key={tech.name}
            tabIndex={0}
            role="img"
            title={tech.name}
            aria-label={tech.name}
            className={`group/tech relative flex ${boxClass} items-center justify-center border-2 border-ink bg-paper hover:bg-brand-50 shadow-[2px_2px_0px_#070909] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#049688] transition-all duration-150`}
          >
            {tech.icon ? (
              <Image
                src={tech.icon}
                alt={tech.name}
                width={24}
                height={24}
                className={`${imgClass} object-contain`}
              />
            ) : (
              <LucideIcon
                className={`${lucideClass} text-brand-700`}
                aria-hidden="true"
              />
            )}

            {/* Hover & Focus Tooltip */}
            <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap border-2 border-ink bg-ink px-2 py-0.5 text-[10px] font-bold text-white shadow-[2px_2px_0px_#049688] opacity-0 transition-opacity duration-150 group-hover/tech:opacity-100 group-focus-visible/tech:opacity-100">
              {tech.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
