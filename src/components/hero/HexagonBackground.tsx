"use client";

import { useEffect, useRef } from "react";

interface HexagonBackgroundProps {
  className?: string;
}

interface HexCell {
  x: number;
  y: number;
}

/**
 * Single-canvas hexagonal grid that reacts subtly to pointer proximity.
 * One canvas element replaces hundreds of DOM nodes; the rAF loop stops
 * when the highlight settles, and touch / reduced-motion users get a
 * static grid with no animation loop.
 */
export function HexagonBackground({ className = "" }: HexagonBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const interactive = !reducedMotion && !coarsePointer;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cells: HexCell[] = [];
    let radius = 34;

    let pointerX = 0;
    let pointerY = 0;
    let currentX = 0;
    let currentY = 0;
    let hasPosition = false;
    let pointerPresent = false;
    let presence = 0;
    let visible = true;
    let rafId = 0;

    const isDark = () => document.documentElement.classList.contains("dark");

    const buildGrid = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      radius = width < 640 ? 28 : 36;
      const hexWidth = Math.sqrt(3) * radius;
      const verticalSpacing = radius * 1.5;
      const cols = Math.ceil(width / hexWidth) + 2;
      const rows = Math.ceil(height / verticalSpacing) + 2;

      cells = [];
      for (let row = -1; row < rows; row += 1) {
        for (let col = -1; col < cols; col += 1) {
          const offset = Math.abs(row) % 2 === 1 ? hexWidth / 2 : 0;
          cells.push({
            x: col * hexWidth + offset,
            y: row * verticalSpacing,
          });
        }
      }
    };

    const hexPath = (cx: number, cy: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const angle = (Math.PI / 3) * i;
        const px = cx + r * Math.cos(angle);
        const py = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    const draw = () => {
      const dark = isDark();
      ctx.clearRect(0, 0, width, height);

      const baseStroke = dark ? "rgba(248, 250, 252, 0.065)" : "rgba(23, 23, 23, 0.085)";
      const baseFill = dark ? "rgba(255, 255, 255, 0.008)" : "rgba(255, 255, 255, 0.18)";
      const accent = dark ? "163, 230, 53" : "77, 124, 15";
      const influence = 190;

      for (const cell of cells) {
        let proximity = 0;
        if (interactive && hasPosition && presence > 0.01) {
          const dx = cell.x - currentX;
          const dy = cell.y - currentY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < influence) {
            proximity = 1 - dist / influence;
            proximity = proximity * proximity * presence;
          }
        }

        hexPath(cell.x, cell.y, radius * 0.92);

        if (proximity > 0.01) {
          ctx.fillStyle = `rgba(${accent}, ${0.035 + proximity * 0.12})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(${accent}, ${0.12 + proximity * 0.34})`;
          ctx.lineWidth = 1;
        } else {
          ctx.fillStyle = baseFill;
          ctx.fill();
          ctx.strokeStyle = baseStroke;
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }
    };

    const tick = () => {
      const targetPresence = pointerPresent ? 1 : 0;

      currentX += (pointerX - currentX) * 0.16;
      currentY += (pointerY - currentY) * 0.16;
      presence += (targetPresence - presence) * 0.12;

      if (visible) draw();

      const settled =
        Math.abs(pointerX - currentX) < 0.5 &&
        Math.abs(pointerY - currentY) < 0.5 &&
        Math.abs(targetPresence - presence) < 0.01;

      if (settled) {
        presence = targetPresence;
        rafId = 0;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const start = () => {
      if (!rafId && visible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = parent.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
      if (!hasPosition) {
        currentX = pointerX;
        currentY = pointerY;
        hasPosition = true;
      }
      pointerPresent = true;
      start();
    };

    const onPointerLeave = () => {
      pointerPresent = false;
      start();
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
        pointerPresent = false;
        presence = 0;
      } else if (visible) {
        draw();
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
      draw();
    });

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          draw();
        }
      },
      { threshold: 0.01 }
    );

    const themeObserver = new MutationObserver(() => {
      draw();
    });

    buildGrid();
    draw();

    resizeObserver.observe(parent);
    intersectionObserver.observe(parent);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    document.addEventListener("visibilitychange", onVisibility);

    if (interactive) {
      parent.addEventListener("pointermove", onPointerMove, { passive: true });
      parent.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      parent.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerleave", onPointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
