"use client";

import React, { useEffect, useState } from "react";
import type { DocTocEntry } from "@/content/docs";

export function TableOfContents({
  headings,
  pageSlug,
}: {
  headings: DocTocEntry[];
  pageSlug: string;
}) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    let ticking = false;

    const updateActive = () => {
      ticking = false;
      const offset = 112;
      let current = headings[0]?.id ?? "";

      for (const heading of headings) {
        const element = document.getElementById(heading.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= offset) {
          current = heading.id;
        } else {
          break;
        }
      }

      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        current = headings[headings.length - 1]?.id ?? current;
      }

      setActiveId(current);
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateActive);
    };

    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && headings.some((heading) => heading.id === hash)) {
        setActiveId(hash);
      } else {
        updateActive();
      }
    };

    updateActive();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("popstate", handleHashChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("popstate", handleHashChange);
    };
  }, [headings, pageSlug]);

  if (headings.length === 0) return null;

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const element = document.getElementById(id);
    if (!element) return;

    event.preventDefault();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    element.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.pushState(null, "", `#${id}`);
    setActiveId(id);
    element.focus({ preventScroll: true });
  };

  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-neutral-400">
        On this page
      </p>
      <ul className="space-y-1.5 border-l border-neutral-200 dark:border-neutral-800">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;

          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                onClick={(event) => handleLinkClick(event, heading.id)}
                aria-current={isActive ? "location" : undefined}
                className={`-ml-px block border-l-2 py-0.5 pr-1 text-[13px] leading-5 transition-colors focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                  heading.level === 3 ? "pl-6" : "pl-3"
                } ${
                  isActive
                    ? "border-[#4D7C0F] font-semibold text-[#171717] dark:border-[#A3E635] dark:text-[#F8FAFC]"
                    : "border-transparent text-[#525252] hover:text-[#171717] dark:text-neutral-400 dark:hover:text-neutral-200"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
