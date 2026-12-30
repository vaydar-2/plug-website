"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { resourceLinks } from "@/data/content";

const HOME_SECTION_IDS = ["overview", "language", "adapters"] as const;

function normalizePath(pathname: string | null): string {
  if (!pathname) return "/";
  const normalized = pathname.replace(/\/+$/, "");
  return normalized || "/";
}

function matchesPath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function useActiveNavigation() {
  const pathname = normalizePath(usePathname());
  const [activeHomeHash, setActiveHomeHash] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      const resetFrame = window.requestAnimationFrame(() => setActiveHomeHash(null));
      return () => window.cancelAnimationFrame(resetFrame);
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const threshold = 120;
      let activeId: (typeof HOME_SECTION_IDS)[number] = HOME_SECTION_IDS[0];

      for (const id of HOME_SECTION_IDS) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= threshold) {
          activeId = id;
        }
      }

      const nextHash = `/#${activeId}`;
      setActiveHomeHash((current) => (current === nextHash ? current : nextHash));
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const settleTimers = [window.setTimeout(update, 150), window.setTimeout(update, 500)];

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      settleTimers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [pathname]);

  const isLinkActive = (href: string) => {
    if (href.startsWith("/#")) {
      if (pathname !== "/") return false;
      return href === (activeHomeHash ?? "/#overview");
    }

    if (href === "/docs") {
      return matchesPath(pathname, "/docs");
    }

    return matchesPath(pathname, href);
  };

  const isResourceLinkActive = (href: string) => matchesPath(pathname, href);
  const isResourceActive = resourceLinks.some((link) =>
    isResourceLinkActive(link.href)
  );

  return {
    pathname,
    isLinkActive,
    isResourceLinkActive,
    isResourceActive,
  };
}
