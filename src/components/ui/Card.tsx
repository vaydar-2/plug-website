import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({ children, className = "", interactive = false }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 ${
        interactive
          ? "plug-3d-card transition-colors hover:border-neutral-300 dark:hover:border-neutral-700"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
