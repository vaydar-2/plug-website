import type { ReactNode } from "react";
import { Badge } from "../ui/Badge";

interface PageSectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description: ReactNode;
  icon: ReactNode;
}

export function PageSectionHeader({
  index,
  eyebrow,
  title,
  description,
  icon,
}: PageSectionHeaderProps) {
  return (
    <div className="mb-8 max-w-3xl sm:mb-10">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Badge>
          {icon}
          <span>{eyebrow}</span>
        </Badge>
        <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 dark:text-neutral-500">
          Section {index}
        </span>
      </div>
      <h2 className="font-heading text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-[#525252] dark:text-neutral-400">
        {description}
      </p>
    </div>
  );
}
