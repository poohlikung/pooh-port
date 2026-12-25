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
  Clock,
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
  Clock,
};

export default function ProjectTechIcons({ items, size = "sm" }) {
  const boxClass = size === "md" ? "h-10 w-10" : "h-8 w-8";
  const imgClass = size === "md" ? "h-5 w-5" : "h-4 w-4";
  const lucideClass = size === "md" ? "h-4.5 w-4.5" : "h-3.5 w-3.5";

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {items.map((tech) => {
        const LucideIcon = tech.lucide ? LUCIDE_MAP[tech.lucide] || Code2 : null;
        return (
          <div
            key={tech.name}
            tabIndex={0}
            role="img"
            title={tech.name}
            aria-label={tech.name}
            className={`group/tech relative flex ${boxClass} items-center justify-center rounded-lg border border-hairline bg-paper/90 hover:bg-white hover:border-brand-500/60 hover:-translate-y-0.5 transition-all duration-150`}
          >
            {tech.icon ? (
              <Image
                src={tech.icon}
                alt={tech.name}
                width={22}
                height={22}
                className={`${imgClass} object-contain`}
              />
            ) : (
              <LucideIcon
                className={`${lucideClass} text-brand-700`}
                aria-hidden="true"
              />
            )}

            {/* Hover & Focus Tooltip */}
            <span className="pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-0.5 text-[10px] font-medium text-white shadow-md opacity-0 transition-opacity duration-150 group-hover/tech:opacity-100 group-focus-visible/tech:opacity-100">
              {tech.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
