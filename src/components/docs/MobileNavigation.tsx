"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "../icons";
import { MobileSiteNav } from "../site-nav/MobileSiteNav";
import { useDocsUI } from "./DocsUIProvider";
import { Sidebar, type SidebarGroupLink } from "./Sidebar";

export function MobileNavigation({
  groups,
  version,
}: {
  groups: SidebarGroupLink[];
  version: string;
}) {
  const { mobileNavOpen, closeMobileNav } = useDocsUI();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!mobileNavOpen) return;

    previousFocus.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMobileNav();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled])'
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !panelRef.current?.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus.current?.focus();
    };
  }, [mobileNavOpen, closeMobileNav]);

  if (!mobileNavOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Close navigation menu"
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-[2px] focus:outline-none"
        onClick={closeMobileNav}
        tabIndex={-1}
      />
      <div
        ref={panelRef}
        id="docs-mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Documentation navigation"
        className="absolute inset-y-0 left-0 flex w-[min(20rem,86vw)] flex-col border-r border-neutral-200 bg-[#F8FAFC] shadow-2xl dark:border-neutral-800 dark:bg-[#171717]"
      >
        <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-neutral-200 px-4 dark:border-neutral-800">
          <Link
            href="/"
            onClick={closeMobileNav}
            className="flex items-center gap-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
          >
            <Image
              src="/assets/logo-light.svg"
              alt="Plug"
              width={110}
              height={42}
              className="block h-7 w-auto object-contain dark:hidden"
            />
            <Image
              src="/assets/logo-dark.svg"
              alt="Plug"
              width={110}
              height={42}
              className="hidden h-7 w-auto object-contain dark:block"
            />
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#525252] dark:text-neutral-400">
              Docs
            </span>
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeMobileNav}
            aria-label="Close navigation menu"
            className="rounded p-2 text-[#525252] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-neutral-400 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5">
          <MobileSiteNav onNavigate={closeMobileNav} />
          <div
            className="my-5 border-t border-neutral-200 dark:border-neutral-800"
            aria-hidden="true"
          />
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-neutral-400">
            Documentation
          </p>
          <Sidebar groups={groups} version={version} onNavigate={closeMobileNav} />
        </div>
      </div>
    </div>
  );
}
