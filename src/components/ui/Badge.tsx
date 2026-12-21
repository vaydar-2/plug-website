import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  tone?: "accent" | "neutral" | "warning";
  className?: string;
}

const tones = {
  accent:
    "border-[#65A30D]/30 dark:border-[#A3E635]/20 bg-[#A3E635]/20 dark:bg-[#A3E635]/10 text-[#4D7C0F] dark:text-[#A3E635]",
  neutral:
    "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-[#525252] dark:text-neutral-300",
  warning:
    "border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-900 text-[#525252] dark:text-neutral-300",
};

export function Badge({ children, tone = "accent", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-[11px] font-mono font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
