"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Info,
  Search,
  Terminal as TerminalIcon,
  X,
} from "../icons";
import { AdapterMark } from "../architecture-page/AdapterMark";
import { CodeBlock } from "../ui/CodeBlock";
import { Terminal } from "../ui/Terminal";
import {
  adapterMeta,
  type CookbookExample,
  type ExampleCategory,
} from "@/data/examples";

interface ExampleExplorerProps {
  examples: CookbookExample[];
  categories: ExampleCategory[];
}

const ALL_CATEGORIES = "All" as const;
type CategoryFilter = typeof ALL_CATEGORIES | ExampleCategory;

export function ExampleExplorer({ examples, categories }: ExampleExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>(ALL_CATEGORIES);
  const [selectedId, setSelectedId] = useState<string>(examples[0]?.id ?? "");
  const detailRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const categoryCounts = useMemo(() => {
    const counts = new Map<ExampleCategory, number>();
    for (const example of examples) {
      counts.set(example.category, (counts.get(example.category) ?? 0) + 1);
    }
    return counts;
  }, [examples]);

  const filtered = useMemo(() => {
    const terms = normalizedQuery.split(/\s+/).filter(Boolean);

    return examples.filter((example) => {
      if (category !== ALL_CATEGORIES && example.category !== category) {
        return false;
      }
      if (terms.length === 0) return true;

      const haystack = [
        example.title,
        example.description,
        example.category,
        example.difficulty,
        example.filename,
        example.operations.join(" "),
        example.adapters
          .map((adapter) => `${adapter} ${adapterMeta[adapter].label}`)
          .join(" "),
      ]
        .join(" ")
        .toLowerCase();

      return terms.every((term) => haystack.includes(term));
    });
  }, [examples, category, normalizedQuery]);

  const active =
    filtered.find((example) => example.id === selectedId) ?? filtered[0];

  const hasFilters = query.trim().length > 0 || category !== ALL_CATEGORIES;

  const clearFilters = () => {
    setQuery("");
    setCategory(ALL_CATEGORIES);
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);

    if (
      typeof window !== "undefined" &&
      window.innerWidth < 1024 &&
      detailRef.current
    ) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      window.requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  };

  return (
    <div className="min-w-0">
      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-5">
        <div className="min-w-0">
          <label
            htmlFor="example-search"
            className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400"
          >
            Search examples
          </label>
          <div className="relative mt-2">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 dark:text-neutral-500"
              aria-hidden="true"
            />
            <input
              id="example-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, adapter, operation, category..."
              autoComplete="off"
              className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-2.5 pl-9 pr-10 text-sm text-[#171717] placeholder:text-neutral-400 transition-colors focus:border-[#65A30D] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F]/30 dark:border-neutral-800 dark:bg-neutral-900 dark:text-[#F8FAFC] dark:placeholder:text-neutral-500 dark:focus:border-[#A3E635] dark:focus:bg-neutral-950 dark:focus-visible:ring-[#A3E635]/30"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 min-w-0">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
            Category
          </span>
          <div
            className="mt-2 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter examples by category"
          >
            <button
              type="button"
              onClick={() => setCategory(ALL_CATEGORIES)}
              aria-pressed={category === ALL_CATEGORIES}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                category === ALL_CATEGORIES
                  ? "border-[#65A30D] bg-[#A3E635]/10 text-[#171717] dark:border-[#A3E635]/60 dark:bg-[#A3E635]/10 dark:text-[#F8FAFC]"
                  : "border-neutral-200 bg-white text-[#525252] hover:border-neutral-300 hover:text-[#171717] dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white"
              }`}
            >
              <span>All</span>
              <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                {examples.length}
              </span>
            </button>
            {categories.map((item) => {
              const isActive = category === item;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                    isActive
                      ? "border-[#65A30D] bg-[#A3E635]/10 text-[#171717] dark:border-[#A3E635]/60 dark:bg-[#A3E635]/10 dark:text-[#F8FAFC]"
                      : "border-neutral-200 bg-white text-[#525252] hover:border-neutral-300 hover:text-[#171717] dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white"
                  }`}
                >
                  <span>{item}</span>
                  <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                    {categoryCounts.get(item) ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
          <p
            className="font-mono text-[11px] text-[#525252] dark:text-neutral-400"
            aria-live="polite"
          >
            Showing <span className="font-semibold text-[#171717] dark:text-[#F8FAFC]">{filtered.length}</span>{" "}
            of {examples.length} examples
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded text-xs font-semibold text-[#4D7C0F] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:items-start">
        <div className="min-w-0">
          {filtered.length > 0 ? (
            <ul className="space-y-2" aria-label="Example results">
              {filtered.map((example) => {
                const isSelected = active?.id === example.id;
                const originalIndex =
                  examples.findIndex((item) => item.id === example.id) + 1;

                return (
                  <li key={example.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(example.id)}
                      aria-pressed={isSelected}
                      aria-controls="example-detail"
                      className={`group w-full rounded-xl border p-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                        isSelected
                          ? "border-[#65A30D] bg-[#A3E635]/10 dark:border-[#A3E635]/60 dark:bg-[#A3E635]/[0.06]"
                          : "border-neutral-200 bg-white hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-950/60 dark:hover:border-neutral-700"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] font-semibold ${
                            isSelected
                              ? "text-[#4D7C0F] dark:text-[#A3E635]"
                              : "text-neutral-400 dark:text-neutral-600"
                          }`}
                        >
                          {String(originalIndex).padStart(2, "0")}
                        </span>
                        <span className="truncate font-mono text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-500">
                          {example.category}
                        </span>
                      </div>

                      <span className="mt-1.5 block font-heading text-sm font-semibold leading-snug tracking-tight text-[#171717] dark:text-[#F8FAFC]">
                        {example.title}
                      </span>
                      <span className="mt-1.5 block text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                        {example.description}
                      </span>

                      <span className="mt-3 flex flex-wrap items-center gap-1.5">
                        {example.adapters.map((adapter) => (
                          <span
                            key={adapter}
                            className="inline-flex items-center gap-1 rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[10px] text-[#525252] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
                          >
                            <AdapterMark id={adapter} size="sm" />
                            {adapterMeta[adapter].label}
                          </span>
                        ))}
                        <span className="ml-auto font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                          {example.difficulty}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="rounded-xl border border-dashed border-neutral-300 bg-white/60 px-4 py-6 text-center dark:border-neutral-700 dark:bg-neutral-950/40">
              <p className="text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
                Nothing on the left yet
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                Reset the filters or try a broader search to restore the example list.
              </p>
            </div>
          )}
        </div>

        <div
          ref={detailRef}
          id="example-detail"
          className="examples-detail-anchor min-w-0"
        >
          {active ? (
            <article className="min-w-0 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60">
              <div className="border-b border-neutral-200 p-5 dark:border-neutral-800 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-[#65A30D]/30 bg-[#A3E635]/20 px-2 py-0.5 font-mono text-[10px] font-medium text-[#4D7C0F] dark:border-[#A3E635]/20 dark:bg-[#A3E635]/10 dark:text-[#A3E635]">
                    {active.category}
                  </span>
                  <span className="rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[10px] text-[#525252] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                    {active.difficulty}
                  </span>
                  {active.adapters.map((adapter) => (
                    <span
                      key={adapter}
                      className="inline-flex items-center gap-1 rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[10px] text-[#525252] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
                    >
                      <AdapterMark id={adapter} size="sm" />
                      {adapterMeta[adapter].label}
                    </span>
                  ))}
                </div>

                <h3 className="mt-3 font-heading text-xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-2xl">
                  {active.title}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
                  {active.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                  <TerminalIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="rounded bg-neutral-100 px-1.5 py-0.5 text-[#171717] dark:bg-neutral-900 dark:text-neutral-300">
                    plug run {active.filename}
                  </span>
                  {active.serverRequirement && (
                    <span className="text-[#4D7C0F] dark:text-[#A3E635]">
                      external server required
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-5 p-5 dark:bg-neutral-950/30 sm:p-6">
                <div className="min-w-0">
                  <CodeBlock code={active.code} filename={active.filename} />
                </div>

                {active.output ? (
                  <Terminal
                    output={active.output}
                    label={active.outputLabel ?? "Captured output"}
                    copyable
                    className="[&_pre]:max-h-[28rem] [&_pre]:overflow-y-auto"
                  />
                ) : active.serverRequirement ? (
                  <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                        Requires external server
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm">
                        {active.serverRequirement}
                      </p>
                    </div>
                  </div>
                ) : null}

                <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="min-w-0 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
                    <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                      What to know
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {active.notes.map((note) => (
                        <li
                          key={note}
                          className="flex gap-2.5 text-xs leading-relaxed text-[#525252] dark:text-neutral-400"
                        >
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#65A30D] dark:bg-[#A3E635]"
                            aria-hidden="true"
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="min-w-0 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
                    <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                      Operations in this script
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {active.operations.map((operation) => (
                        <span
                          key={operation}
                          className="rounded border border-neutral-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#525252] dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400"
                        >
                          {operation}
                        </span>
                      ))}
                    </div>

                    <h4 className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                      Read next
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                      {active.docs.map((doc) => (
                        <Link
                          key={doc.href}
                          href={doc.href}
                          className="group inline-flex items-center gap-1.5 rounded text-xs font-semibold text-[#4D7C0F] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{doc.label}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ) : (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-white px-6 py-10 text-center dark:border-neutral-700 dark:bg-neutral-950/60">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500 dark:bg-neutral-900 dark:text-neutral-400">
                <Search className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
                No examples match these filters
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
                {query.trim()
                  ? `Nothing matched "${query.trim()}"${
                      category !== ALL_CATEGORIES ? ` in ${category}` : ""
                    }.`
                  : `There are no examples in ${category}.`}{" "}
                Try an operation such as join, count, or insert, or search for an adapter
                name like postgres or mongo.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#A3E635] px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#b5f04b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-[#A3E635] dark:focus-visible:ring-offset-neutral-950"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                Clear search and filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
