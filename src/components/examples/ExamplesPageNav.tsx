"use client";

import { useEffect, useState } from "react";
import { Code2 } from "../icons";

const exampleSectionLinks = [
  { id: "explorer", label: "Explorer" },
  { id: "getting-started", label: "Getting started" },
  { id: "crud", label: "CRUD" },
  { id: "adapters", label: "Adapters" },
  { id: "compare", label: "Compare" },
  { id: "errors", label: "Errors" },
  { id: "complete", label: "Complete programs" },
];

export function ExamplesPageNav() {
  const [activeId, setActiveId] = useState<string>(exampleSectionLinks[0].id);

  useEffect(() => {
    let frame = 0;

    const updateActive = () => {
      frame = 0;
      const threshold = 144;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      let current = exampleSectionLinks[0].id;

      if (atBottom) {
        current = exampleSectionLinks[exampleSectionLinks.length - 1].id;
      } else {
        for (const section of exampleSectionLinks) {
          const element = document.getElementById(section.id);
          if (element && element.getBoundingClientRect().top <= threshold) {
            current = section.id;
          }
        }
      }

      setActiveId((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <nav
      aria-label="Examples page sections"
      className="sticky top-16 z-40 w-full border-b border-neutral-200 bg-[#F8FAFC]/95 backdrop-blur-md dark:border-neutral-800 dark:bg-[#171717]/95"
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <span className="hidden shrink-0 items-center gap-1.5 py-3 font-mono text-[10px] uppercase tracking-widest text-[#525252] dark:text-neutral-400 md:flex">
          <Code2
            className="h-3.5 w-3.5 text-[#4D7C0F] dark:text-[#A3E635]"
            aria-hidden="true"
          />
          <span>On this page</span>
        </span>

        <ul className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-2">
          {exampleSectionLinks.map((link) => {
            const isActive = activeId === link.id;

            return (
              <li key={link.id} className="shrink-0">
                <a
                  href={`#${link.id}`}
                  onClick={() => setActiveId(link.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`inline-flex items-center whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                    isActive
                      ? "bg-[#A3E635]/20 text-[#4D7C0F] dark:bg-[#A3E635]/10 dark:text-[#A3E635]"
                      : "text-[#525252] hover:bg-neutral-100 hover:text-[#171717] dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
