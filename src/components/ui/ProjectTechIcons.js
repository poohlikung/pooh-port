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
  const boxClass = size === "md" ? "h-11 w-11 rounded-xl" : "h-9 w-9 rounded-xl";
  const imgClass = size === "md" ? "h-6 w-6" : "h-5 w-5";
  const lucideClass = size === "md" ? "h-5 w-5" : "h-4 w-4";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((tech) => {
        const LucideIcon = tech.lucide ? LUCIDE_MAP[tech.lucide] || Code2 : null;
        return (
          <div
            key={tech.name}
            title={tech.name}
            aria-label={tech.name}
            className={`group/tech relative flex ${boxClass} items-center justify-center bg-neutral-50 border border-neutral-200 hover:border-maroon-800 hover:bg-white hover:-translate-y-0.5 shadow-2xs transition-all`}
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
              <LucideIcon className={`${lucideClass} text-maroon-800`} />
            )}

            {/* Hover-only tooltip */}
            <span className="pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg bg-neutral-950 px-2 py-1 text-[10px] font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover/tech:opacity-100">
              {tech.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
