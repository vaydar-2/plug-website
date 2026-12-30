"use client";

import { useState } from "react";
import { Check, Info } from "../icons";
import { CodeBlock } from "../ui/CodeBlock";
import { Terminal } from "../ui/Terminal";
import { MarkdownText } from "../docs/MarkdownText";
import { runtimeModes } from "@/content/architecture";

export function RuntimeExplorer() {
  const [activeId, setActiveId] = useState<string>(runtimeModes[0].id);
  const active = runtimeModes.find((mode) => mode.id === activeId) ?? runtimeModes[0];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
      <div
        className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2"
        role="group"
        aria-label="Runtime operation categories"
      >
        {runtimeModes.map((mode) => {
          const isActive = mode.id === active.id;

          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => setActiveId(mode.id)}
              aria-pressed={isActive}
              aria-controls="runtime-mode-panel"
              className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                isActive
                  ? "border-[#65A30D] bg-[#A3E635]/10 text-[#171717] dark:border-[#A3E635]/60 dark:bg-[#A3E635]/10 dark:text-[#F8FAFC]"
                  : "border-neutral-200 bg-white text-[#525252] hover:border-neutral-300 hover:text-[#171717] dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white"
              }`}
            >
              {mode.label}
            </button>
          );
        })}
      </div>

      <div
        id="runtime-mode-panel"
        aria-live="polite"
        className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start"
      >
        <div className="min-w-0">
          <h3 className="font-heading text-lg font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-xl">
            {active.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
            <MarkdownText text={active.summary} />
          </p>

          <div className="mt-4 space-y-2.5">
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/60">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                Plan produced
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#171717] dark:text-neutral-300">
                <MarkdownText text={active.plan} />
              </p>
            </div>
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/60">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                Execution entry
              </p>
              <p className="mt-1 break-words text-xs leading-relaxed text-[#171717] dark:text-neutral-300">
                <MarkdownText text={active.entry} />
              </p>
            </div>
          </div>

          <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
            Runtime checks
          </p>
          <ul className="mt-2 space-y-2">
            {active.checks.map((check) => (
              <li
                key={check}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
                  aria-hidden="true"
                />
                <span>
                  <MarkdownText text={check} />
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-neutral-200 border-l-2 border-l-[#A3E635] bg-neutral-50 p-3 dark:border-neutral-800 dark:border-l-[#A3E635] dark:bg-neutral-900/60">
            <Info
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
              <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#171717] dark:text-neutral-200">
                Display:
              </span>
              <MarkdownText text={active.output} />
            </p>
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          <CodeBlock
            code={active.snippet}
            language={active.snippetLanguage}
            label={active.snippetTitle}
            showLineNumbers={active.snippet.includes("\n")}
          />
          <Terminal output={active.terminal} label="Example output" />
        </div>
      </div>
    </div>
  );
}
