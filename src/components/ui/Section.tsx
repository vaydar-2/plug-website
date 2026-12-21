import React from "react";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  tone?: "default" | "muted" | "elevated";
}

const toneClasses = {
  default: "bg-[#F8FAFC] dark:bg-[#171717]",
  muted: "bg-neutral-100/70 dark:bg-neutral-950/60",
  elevated: "bg-slate-100/80 dark:bg-[#141414]",
};

export function Section({
  id,
  children,
  className = "",
  containerClassName = "",
  tone = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 border-b border-neutral-200 dark:border-neutral-800 py-20 md:py-28 ${toneClasses[tone]} ${className}`}
    >
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}
