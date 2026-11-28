"use client";

import React from "react";
import { useInView } from "@/hooks/useInView";

interface AnimateInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function AnimateIn({
  children,
  delay = 0,
  className = "",
  yOffset = 14,
}: AnimateInProps) {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`plug-animate-in ${isInView ? "is-visible" : ""} ${className}`}
      style={{
        transitionDelay: isInView && delay > 0 ? `${delay}ms` : "0ms",
        "--plug-y-offset": `${yOffset}px`,
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
