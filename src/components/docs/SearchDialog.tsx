"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";
import type { SearchDocument } from "@/content/docs";
import { Search, X } from "../icons";
import { useDocsUI } from "./DocsUIProvider";

interface ScoredResult {
  document: SearchDocument;
  score: number;
}

function searchDocuments(documents: SearchDocument[], rawQuery: string): SearchDocument[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const tokens = query.split(/\s+/).filter(Boolean);
  const scored: ScoredResult[] = [];

  for (const document of documents) {
    const sectionTitle = document.sectionTitle.toLowerCase();
    const pageTitle = document.pageTitle.toLowerCase();
    const groupTitle = document.groupTitle.toLowerCase();
    const excerpt = document.excerpt.toLowerCase();
    const text = document.text.toLowerCase();
    const combined = `${document.groupTitle} ${document.pageTitle} ${document.sectionTitle} ${document.text}`.toLowerCase();

    if (!tokens.every((token) => combined.includes(token))) continue;

    let score = 0;

    if (sectionTitle === query) score += 80;
    else if (sectionTitle.includes(query)) score += 32;

    if (pageTitle === query) score += 60;
    else if (pageTitle.includes(query)) score += 20;

    if (text.includes(query)) score += 8;

    for (const token of tokens) {
      if (sectionTitle.includes(token)) score += 12;
      if (pageTitle.includes(token)) score += 7;
      if (groupTitle.includes(token)) score += 4;
      if (excerpt.includes(token)) score += 3;
      if (text.includes(token)) score += 1;
    }

    scored.push({ document, score });
  }

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, 12).map((entry) => entry.document);
}

function SearchDialogPanel({
  documents,
  onClose,
}: {
  documents: SearchDocument[];
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const results = useMemo(() => searchDocuments(documents, query), [documents, query]);

  useEffect(() => {
    previousFocus.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      window.cancelAnimationFrame(frame);
      previousFocus.current?.focus();
    };
  }, []);

  useEffect(() => {
    const active = document.getElementById(`docs-search-result-${activeIndex}`);
    active?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, results]);

  const openResult = (href: string) => {
    onClose();
    router.push(href);
  };

  const changeQuery = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
  };

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((index) => (index + 1) % results.length);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((index) => (index - 1 + results.length) % results.length);
      }
      return;
    }

    if (event.key === "Enter" && results.length > 0) {
      event.preventDefault();
      openResult(results[activeIndex].href);
      return;
    }

    if (event.key === "Tab") {
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled])'
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && (activeElement === first || !dialogRef.current?.contains(activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-3 pt-[10vh] sm:px-4 sm:pt-[12vh]">
      <button
        type="button"
        aria-label="Close search"
        className="fixed inset-0 cursor-default bg-black/60 backdrop-blur-[2px] focus:outline-none"
        onClick={onClose}
        tabIndex={-1}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="docs-search-title"
        onKeyDown={handleDialogKeyDown}
        className="relative z-10 flex max-h-[78vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-700 dark:bg-[#141414]"
      >
        <h2 id="docs-search-title" className="sr-only">
          Search documentation
        </h2>

        <div className="flex items-center gap-3 border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
          <Search className="h-4 w-4 shrink-0 text-[#525252] dark:text-neutral-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => changeQuery(event.target.value)}
            placeholder="Search documentation..."
            aria-label="Search documentation"
            aria-controls="docs-search-results"
            aria-describedby="docs-search-help"
            aria-activedescendant={
              results.length > 0 ? `docs-search-result-${activeIndex}` : undefined
            }
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-sm text-[#171717] outline-none placeholder:text-[#525252] dark:text-[#F8FAFC] dark:placeholder:text-neutral-400 [&::-webkit-search-cancel-button]:appearance-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded border border-neutral-200 p-1 text-[#525252] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-700 dark:text-neutral-400 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div id="docs-search-results" className="min-h-0 flex-1 overflow-y-auto p-2">
          {query.trim() === "" ? (
            <div className="px-3 py-8 text-center" id="docs-search-empty">
              <p className="text-sm font-medium text-[#171717] dark:text-neutral-200">
                Search the Plug documentation
              </p>
              <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                Results cover page titles, headings, tables, callouts, and body text. Try a
                feature like <span className="font-mono">join</span>, an operator, or a CLI
                command.
              </p>
              <p className="mt-4 font-mono text-[11px] text-[#525252] dark:text-neutral-400">
                Use ↑ ↓ to move, Enter to open, Esc to close
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="px-3 py-8 text-center" role="status">
              <p className="text-sm font-medium text-[#171717] dark:text-neutral-200">
                No results for “{query.trim()}”
              </p>
              <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                Check the spelling, use fewer keywords, or try a broader term such as{" "}
                <span className="font-mono">install</span>,{" "}
                <span className="font-mono">where</span>, or{" "}
                <span className="font-mono">adapter</span>.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    changeQuery("");
                    inputRef.current?.focus();
                  }}
                  className="rounded border border-neutral-200 px-2.5 py-1.5 text-xs font-medium text-[#171717] transition-colors hover:border-neutral-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-700 dark:text-neutral-200 dark:hover:border-neutral-600 dark:focus-visible:ring-[#A3E635]"
                >
                  Clear search
                </button>
                {[
                  { label: "Quick Start", href: "/docs/getting-started/quick-start" },
                  { label: "CLI Reference", href: "/docs/cli" },
                  { label: "Database Connections", href: "/docs/database-connections" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="rounded border border-neutral-200 px-2.5 py-1.5 text-xs font-medium text-[#4D7C0F] transition-colors hover:border-neutral-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-700 dark:text-[#A3E635] dark:hover:border-neutral-600 dark:focus-visible:ring-[#A3E635]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <>
              <p className="sr-only" role="status" aria-live="polite">
                {results.length} {results.length === 1 ? "result" : "results"} found.
                Selected: {results[activeIndex].sectionTitle} — {results[activeIndex].pageTitle}
              </p>
              <ul className="space-y-1">
                {results.map((result, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <li key={result.id}>
                      <Link
                        id={`docs-search-result-${index}`}
                        href={result.href}
                        onClick={onClose}
                        onMouseEnter={() => setActiveIndex(index)}
                        onFocus={() => setActiveIndex(index)}
                        aria-current={isActive ? "true" : undefined}
                        className={`block rounded-lg border px-3 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                          isActive
                            ? "border-[#A3E635] bg-[#A3E635]/10 dark:border-[#A3E635]/50 dark:bg-[#A3E635]/[0.08]"
                            : "border-transparent hover:bg-neutral-100 dark:hover:bg-neutral-900"
                        }`}
                      >
                        <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                          <span className="font-heading text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
                            {result.sectionTitle}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#525252] dark:text-neutral-400">
                            {result.sectionTitle === result.pageTitle
                              ? result.groupTitle
                              : `${result.pageTitle} · ${result.groupTitle}`}
                          </span>
                        </span>
                        <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                          {result.excerpt}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>

        <div
          id="docs-search-help"
          className="flex items-center justify-between gap-3 border-t border-neutral-200 bg-neutral-50 px-4 py-2 font-mono text-[10px] text-[#525252] dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-400"
        >
          <span className="hidden sm:inline">
            ↑ ↓ navigate · Enter open · Esc close
          </span>
          <span className="sm:hidden">Tap a result to open</span>
          {query.trim() !== "" && results.length > 0 && (
            <span className="shrink-0">
              {results.length} {results.length === 1 ? "result" : "results"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function SearchDialog({ documents }: { documents: SearchDocument[] }) {
  const { searchOpen, closeSearch } = useDocsUI();

  if (!searchOpen) return null;

  return <SearchDialogPanel documents={documents} onClose={closeSearch} />;
}
