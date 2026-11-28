"use client";

import { useEffect, useRef } from "react";

interface MouseGlowProps {
  className?: string;
}

/**
 * Subtle radial lime glow that smoothly tracks the cursor within its parent container.
 * Uses direct DOM transform updates inside requestAnimationFrame to avoid React re-renders.
 * Automatically disabled on coarse-pointer (touch) devices and when prefers-reduced-motion is set.
 */
export function MouseGlow({ className = "" }: MouseGlowProps) {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const glowEl = glowRef.current;
    const parentEl = glowEl?.parentElement;
    if (!glowEl || !parentEl) return;

    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || prefersReducedMotion) return;

    let targetX = parentEl.clientWidth / 2;
    let targetY = parentEl.clientHeight / 3;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let active = false;

    const update = () => {
      // Smooth lerp toward target cursor position
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      glowEl.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;

      const dx = Math.abs(targetX - currentX);
      const dy = Math.abs(targetY - currentY);
      if (active || dx > 0.5 || dy > 0.5) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = parentEl.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      active = true;
      glowEl.style.opacity = "1";
      startLoop();
    };

    const handlePointerLeave = () => {
      active = false;
      glowEl.style.opacity = "0";
    };

    parentEl.addEventListener("pointermove", handlePointerMove, { passive: true });
    parentEl.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      parentEl.removeEventListener("pointermove", handlePointerMove);
      parentEl.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 left-0 w-[480px] h-[480px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform ${className}`}
      style={{
        background:
          "radial-gradient(circle, rgba(163, 230, 53, 0.14) 0%, rgba(163, 230, 53, 0.04) 40%, transparent 70%)",
      }}
    />
  );
}
