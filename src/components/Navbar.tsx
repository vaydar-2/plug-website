"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Github, Download } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { downloadLink } from "@/data/content";
import { release } from "@/data/release";
import { SiteNavLinks } from "./site-nav/SiteNavLinks";
import { MobileSiteNav } from "./site-nav/MobileSiteNav";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [menuPathname, setMenuPathname] = useState(pathname);

  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setMobileMenuOpen(false);
  }

  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileMenuOpen(false);
    };

    desktopQuery.addEventListener("change", handleBreakpointChange);
    return () => desktopQuery.removeEventListener("change", handleBreakpointChange);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    previousFocus.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileMenuOpen(false);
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
      document.body.style.overflow = previousOverflow;
      const target = previousFocus.current;
      previousFocus.current = null;
      window.requestAnimationFrame(() => {
        if (target && document.contains(target)) target.focus();
      });
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-[#F8FAFC]/90 backdrop-blur-md dark:border-neutral-800 dark:bg-[#171717]/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
          >
            <Image
              src="/assets/logo-light.svg"
              alt="Plug"
              width={124}
              height={48}
              className="block h-8 w-auto object-contain transition-opacity group-hover:opacity-90 dark:hidden"
              priority
            />
            <Image
              src="/assets/logo-dark.svg"
              alt="Plug"
              width={124}
              height={48}
              className="hidden h-8 w-auto object-contain transition-opacity group-hover:opacity-90 dark:block"
              priority
            />
            <span className="hidden items-center rounded border border-neutral-200 bg-neutral-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#525252] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 sm:inline-flex">
              {release.version}
            </span>
          </Link>

          <SiteNavLinks className="hidden lg:flex" />

          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle />

            <a
              href={release.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-neutral-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#525252] transition-colors hover:border-neutral-300 hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
              aria-label="Plug on GitHub"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <Link
              href={downloadLink.href}
              className="inline-flex items-center gap-1.5 rounded bg-[#A3E635] px-3.5 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#b5f04b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-[#A3E635] dark:focus-visible:ring-offset-[#171717]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{downloadLink.name}</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <a
              href={release.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded p-2 text-[#525252] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-neutral-400 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
              aria-label="GitHub repository"
            >
              <Github className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((current) => !current)}
              className="rounded p-2 text-[#525252] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-neutral-400 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-haspopup="dialog"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <>
          <button
            type="button"
            aria-label="Close navigation menu"
            tabIndex={-1}
            onClick={closeMobileMenu}
            className="nav-overlay-enter fixed inset-x-0 bottom-0 top-16 z-40 cursor-default bg-black/40 backdrop-blur-[2px] focus:outline-none lg:hidden"
          />
          <div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="nav-drawer-enter fixed bottom-0 right-0 top-16 z-40 flex w-[min(21rem,88vw)] flex-col border-l border-neutral-200 bg-[#F8FAFC] shadow-2xl dark:border-neutral-800 dark:bg-[#171717] lg:hidden"
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-neutral-200 px-4 dark:border-neutral-800">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                Navigation
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="rounded-lg p-2 text-[#525252] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-neutral-400 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5">
              <MobileSiteNav onNavigate={closeMobileMenu} />
              <div className="mt-5 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                <a
                  href={release.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-[#525252] transition-colors hover:bg-neutral-100 hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
