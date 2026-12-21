"use client";

import { useState, type KeyboardEvent } from "react";
import { Code2 } from "./icons";
import { AnimateIn } from "./AnimateIn";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";
import { CodeBlock } from "./ui/CodeBlock";
import { Terminal } from "./ui/Terminal";
import { showcaseSnippets } from "@/data/content";

export function CodeShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const current = showcaseSnippets[activeTab];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = showcaseSnippets.length - 1;
    let next = index;

    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    setActiveTab(next);
    document.getElementById(`showcase-tab-${showcaseSnippets[next].id}`)?.focus();
  };

  return (
    <Section id="showcase" tone="muted">
      <AnimateIn>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Badge className="mb-3">
            <Code2 className="h-3.5 w-3.5" />
            <span>Product Showcase</span>
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-4xl">
            One syntax across relational and document stores
          </h2>
          <p className="mt-4 text-base text-[#525252] dark:text-neutral-400 sm:text-lg">
            The runtime validates and plans each statement, then the selected adapter compiles it
            to native SQL, BSON filters, or in-memory execution.
          </p>
        </div>
      </AnimateIn>

      <div className="mb-6 flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Plug examples">
        {showcaseSnippets.map((snippet, idx) => (
          <button
            key={snippet.id}
            type="button"
            role="tab"
            aria-selected={activeTab === idx}
            aria-controls="showcase-panel"
            id={`showcase-tab-${snippet.id}`}
            tabIndex={activeTab === idx ? 0 : -1}
            onClick={() => setActiveTab(idx)}
            onKeyDown={(event) => handleTabKeyDown(event, idx)}
            className={`rounded border px-3.5 py-2 font-mono text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] sm:text-sm ${
              activeTab === idx
                ? "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#171717] text-[#4D7C0F] dark:text-[#A3E635] shadow-sm"
                : "border-transparent text-[#525252] dark:text-neutral-400 hover:text-[#171717] dark:hover:text-neutral-200"
            }`}
          >
            <span className="mr-1.5 opacity-60">$</span>
            {snippet.filename}
          </button>
        ))}
      </div>

      <AnimateIn delay={60}>
        <div
          id="showcase-panel"
          role="tabpanel"
          aria-labelledby={`showcase-tab-${current.id}`}
          className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]"
        >
          <div className="min-w-0">
            <div className="mb-3">
              <h3 className="text-lg font-semibold text-[#171717] dark:text-[#F8FAFC]">
                {current.title}
              </h3>
              <p className="mt-1 text-sm text-[#525252] dark:text-neutral-400">
                {current.description}
              </p>
            </div>
            <CodeBlock code={current.code} filename={current.filename} />
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            {current.output && (
              <Terminal
                output={current.output}
                label={current.outputLabel ?? "Terminal output"}
                copyable
              />
            )}

            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-5">
              <span className="mb-3 block font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                Execution notes
              </span>
              <ul className="space-y-3 text-sm text-[#525252] dark:text-neutral-400">
                {current.notes.map((note) => (
                  <li key={note} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#65A30D] dark:bg-[#A3E635]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </AnimateIn>
    </Section>
  );
}
