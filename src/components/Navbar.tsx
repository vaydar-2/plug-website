"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Github, ArrowRight, Download } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { navLinks } from "@/data/content";
import { release } from "@/data/release";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 dark:border-neutral-800 bg-[#F8FAFC]/90 dark:bg-[#171717]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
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
          <span className="hidden items-center rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#525252] dark:text-neutral-400 sm:inline-flex">
            {release.version}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-4 text-sm font-medium text-[#525252] dark:text-neutral-300 lg:flex xl:gap-5"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="transition-colors hover:text-[#4D7C0F] dark:hover:text-[#A3E635] focus:outline-none focus-visible:text-[#4D7C0F] dark:focus-visible:text-[#A3E635]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />

          <a
            href={release.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-1.5 font-mono text-xs font-medium text-[#525252] dark:text-neutral-300 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 hover:text-[#171717] dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
            aria-label="Plug on GitHub"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href="#downloads"
            className="inline-flex items-center gap-1.5 rounded bg-[#A3E635] px-3.5 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:bg-[#b5f04b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] focus-visible:ring-offset-2"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <a
            href={release.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded p-2 text-[#525252] transition-colors hover:text-[#171717] dark:text-neutral-400 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
            aria-label="GitHub repository"
          >
            <Github className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded p-2 text-[#525252] transition-colors hover:text-[#171717] dark:text-neutral-400 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-b border-neutral-200 dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#171717] px-4 pb-6 pt-3 lg:hidden"
        >
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded px-2 py-2 text-base font-medium text-[#171717] transition-colors hover:bg-neutral-100 hover:text-[#4D7C0F] dark:text-neutral-200 dark:hover:bg-neutral-900 dark:hover:text-[#A3E635]"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
              <a
                href="#downloads"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#A3E635] py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#b5f04b]"
              >
                <Download className="h-4 w-4" />
                <span>Download for Windows</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
