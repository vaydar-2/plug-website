"use client";

import { useState } from "react";
import Link from "next/link";
import {
  downloadLink,
  primaryNavLinks,
  resourceLinks,
} from "@/data/content";
import { ChevronDown, Download } from "../icons";
import { useActiveNavigation } from "./useActiveNavigation";

export function MobileSiteNav({
  onNavigate,
  className = "",
}: {
  onNavigate?: () => void;
  className?: string;
}) {
  const { isLinkActive, isResourceActive, isResourceLinkActive } =
    useActiveNavigation();
  const [resourcesOpen, setResourcesOpen] = useState(isResourceActive);

  return (
    <nav aria-label="Mobile site navigation" className={`flex flex-col ${className}`}>
      <ul className="flex flex-col gap-0.5">
        {primaryNavLinks.map((link) => {
          const active = isLinkActive(link.href);

          return (
            <li key={link.name}>
              <Link
                href={link.href}
                onClick={onNavigate}
                aria-current={
                  active
                    ? link.href.includes("#")
                      ? "location"
                      : "page"
                    : undefined
                }
                className={`flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                  active
                    ? "bg-[#A3E635]/15 text-[#171717] dark:bg-[#A3E635]/10 dark:text-[#F8FAFC]"
                    : "text-[#171717] hover:bg-neutral-100 hover:text-[#4D7C0F] dark:text-neutral-200 dark:hover:bg-neutral-900 dark:hover:text-[#A3E635]"
                }`}
              >
                <span>{link.name}</span>
                {active && (
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4D7C0F] dark:bg-[#A3E635]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            </li>
          );
        })}

        <li>
          <button
            type="button"
            onClick={() => setResourcesOpen((current) => !current)}
            aria-expanded={resourcesOpen}
            aria-controls="mobile-resources-menu"
            className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
              isResourceActive
                ? "text-[#171717] dark:text-[#F8FAFC]"
                : "text-[#171717] hover:bg-neutral-100 hover:text-[#4D7C0F] dark:text-neutral-200 dark:hover:bg-neutral-900 dark:hover:text-[#A3E635]"
            }`}
          >
            <span>Resources</span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                resourcesOpen ? "rotate-180" : ""
              } ${isResourceActive ? "text-[#4D7C0F] dark:text-[#A3E635]" : ""}`}
              aria-hidden="true"
            />
          </button>

          {resourcesOpen && (
            <ul
              id="mobile-resources-menu"
              className="nav-submenu-enter ml-3 mt-0.5 flex flex-col gap-0.5 border-l border-neutral-200 pl-3 dark:border-neutral-800"
            >
              {resourceLinks.map((link) => {
                const active = isResourceLinkActive(link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                        active
                          ? "bg-[#A3E635]/15 text-[#171717] dark:bg-[#A3E635]/10 dark:text-[#F8FAFC]"
                          : "text-[#525252] hover:bg-neutral-100 hover:text-[#171717] dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white"
                      }`}
                    >
                      <span>{link.name}</span>
                      {active && (
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4D7C0F] dark:bg-[#A3E635]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </li>
      </ul>

      <div className="mt-4 border-t border-neutral-200 pt-4 dark:border-neutral-800">
        <Link
          href={downloadLink.href}
          onClick={onNavigate}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#A3E635] px-4 py-3 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#b5f04b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-[#A3E635] dark:focus-visible:ring-offset-[#171717]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download</span>
        </Link>
      </div>
    </nav>
  );
}
