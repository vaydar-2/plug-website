"use client";

import Image from "next/image";
import Link from "next/link";
import { Download, Github, Menu, Search } from "../icons";
import { ThemeToggle } from "../ThemeToggle";
import { release } from "@/data/release";
import { downloadLink } from "@/data/content";
import { SiteNavLinks } from "../site-nav/SiteNavLinks";
import { useDocsUI } from "./DocsUIProvider";

export function DocsHeader({ version }: { version: string }) {
  const { openSearch, openMobileNav, mobileNavOpen } = useDocsUI();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-[#F8FAFC]/95 backdrop-blur-md dark:border-neutral-800 dark:bg-[#171717]/95">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:gap-4 lg:px-8">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={openMobileNav}
            aria-label="Open navigation menu"
            aria-controls="docs-mobile-navigation"
            aria-expanded={mobileNavOpen}
            className="-ml-1 rounded p-2 text-[#525252] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-neutral-400 dark:hover:text-white dark:focus-visible:ring-[#A3E635] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
            aria-label="Plug home"
          >
            <Image
              src="/assets/logo-light.svg"
              alt="Plug"
              width={124}
              height={48}
              className="block h-7 w-auto object-contain dark:hidden"
              priority
            />
            <Image
              src="/assets/logo-dark.svg"
              alt="Plug"
              width={124}
              height={48}
              className="hidden h-7 w-auto object-contain dark:block"
              priority
            />
          </Link>

          <span
            className="hidden h-5 w-px bg-neutral-200 dark:bg-neutral-800 sm:block"
            aria-hidden="true"
          />

          <Link
            href="/docs"
            className="hidden rounded font-heading text-sm font-semibold text-[#171717] transition-colors hover:text-[#4D7C0F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#F8FAFC] dark:hover:text-[#A3E635] dark:focus-visible:ring-[#A3E635] sm:inline"
          >
            Documentation
          </Link>

          <span className="hidden items-center rounded border border-neutral-200 bg-neutral-100 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#525252] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 xl:inline-flex">
            {version}
          </span>
        </div>

        <SiteNavLinks className="hidden lg:flex" />

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-2.5 py-2 text-sm text-[#525252] transition-colors hover:border-neutral-300 hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-neutral-200 dark:focus-visible:ring-[#A3E635] xl:min-w-56"
            aria-label="Search documentation (Ctrl+K)"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden flex-1 text-left text-xs xl:inline">Search docs...</span>
            <kbd className="hidden rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[10px] text-[#525252] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400 xl:inline-block">
              Ctrl K
            </kbd>
          </button>

          <a
            href={release.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded p-2 text-[#525252] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-neutral-400 dark:hover:text-white dark:focus-visible:ring-[#A3E635] sm:inline-flex"
            aria-label="Plug on GitHub (opens in a new tab)"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <ThemeToggle />

          <Link
            href={downloadLink.href}
            className="inline-flex items-center gap-1.5 rounded bg-[#A3E635] px-2.5 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#b5f04b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-[#A3E635] dark:focus-visible:ring-offset-[#171717]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{downloadLink.name}</span>
            <span className="sr-only sm:hidden">{downloadLink.name}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
