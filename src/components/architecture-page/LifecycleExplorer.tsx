"use client";

import { useState } from "react";
import { Check, ChevronRight, Info } from "../icons";
import { CodeBlock } from "../ui/CodeBlock";
import { Terminal } from "../ui/Terminal";
import { MarkdownText } from "../docs/MarkdownText";
import {
  lifecycleCommand,
  lifecycleExample,
  lifecycleOutput,
  lifecycleSteps,
} from "@/content/architecture";

const exitCodes = [
  { code: "0", label: "success" },
  { code: "1", label: "file, parse, or runtime failure" },
  { code: "2", label: "usage error" },
];

export function LifecycleExplorer() {
  const [selectedId, setSelectedId] = useState<string>(lifecycleSteps[0].id);
  const selectedIndex = Math.max(
    0,
    lifecycleSteps.findIndex((step) => step.id === selectedId)
  );
  const selected = lifecycleSteps[selectedIndex];

  const move = (delta: number) => {
    const nextIndex = Math.min(
      lifecycleSteps.length - 1,
      Math.max(0, selectedIndex + delta)
    );
    setSelectedId(lifecycleSteps[nextIndex].id);
  };

  return (
    <div>
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="min-w-0">
          <CodeBlock
            code={lifecycleExample}
            filename="example.plug"
            showLineNumbers
          />
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          <Terminal
            output={lifecycleOutput}
            label="Expected output · mock adapter"
            copyable
            className="flex-1"
          />
          <div className="flex flex-wrap gap-2">
            {exitCodes.map((item) => (
              <span
                key={item.code}
                className="inline-flex items-center gap-1.5 rounded border border-neutral-200 bg-white px-2.5 py-1 font-mono text-[10px] text-[#525252] dark:border-neutral-800 dark:bg-neutral-950/60 dark:text-neutral-400"
              >
                <span className="font-semibold text-[#4D7C0F] dark:text-[#A3E635]">
                  exit {item.code}
                </span>
                <span>{item.label}</span>
              </span>
            ))}
          </div>
          <div className="flex items-start gap-2.5 rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/60">
            <Info
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
              This trace runs the mock adapter because{" "}
              <code className="rounded border border-neutral-200 bg-white px-1 py-0.5 font-mono text-[10px] text-[#171717] dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200">
                {lifecycleCommand}
              </code>{" "}
              omits <code className="font-mono text-[10px]">driver</code>. The runtime still
              closes the connection in a{" "}
              <code className="font-mono text-[10px]">finally</code> block, which is why the mock
              adapter prints the closing line.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-start">
        <div className="min-w-0 lg:sticky lg:top-32">
          <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
            Execution timeline · {lifecycleSteps.length} steps
          </p>
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1">
            {lifecycleSteps.map((step) => {
              const isSelected = step.id === selected.id;

              return (
                <li key={step.id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => setSelectedId(step.id)}
                    aria-pressed={isSelected}
                    aria-controls="lifecycle-step-detail"
                    className={`flex h-full w-full items-start gap-2.5 rounded-lg border p-2.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                      isSelected
                        ? "border-[#65A30D] bg-[#A3E635]/10 dark:border-[#A3E635]/60 dark:bg-[#A3E635]/10"
                        : "border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950/60 dark:hover:border-neutral-700 dark:hover:bg-neutral-900/70"
                    }`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-semibold ${
                        isSelected
                          ? "bg-[#A3E635] text-[#171717]"
                          : "bg-neutral-100 text-[#525252] dark:bg-neutral-900 dark:text-neutral-400"
                      }`}
                      aria-hidden="true"
                    >
                      {step.step}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-heading text-xs font-semibold leading-snug text-[#171717] dark:text-[#F8FAFC]">
                        {step.title}
                      </span>
                      <span className="mt-0.5 block truncate font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                        {step.actor}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div
          id="lifecycle-step-detail"
          aria-live="polite"
          className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
                Step {selected.step} of {String(lifecycleSteps.length).padStart(2, "0")}
              </p>
              <h3 className="mt-1.5 font-heading text-lg font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-xl">
                {selected.title}
              </h3>
              <p className="mt-1 break-words font-mono text-[11px] text-[#525252] dark:text-neutral-400">
                {selected.actor}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => move(-1)}
                disabled={selectedIndex === 0}
                aria-label="Previous lifecycle step"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 bg-white text-[#525252] transition-colors hover:border-neutral-300 hover:text-[#171717] disabled:cursor-not-allowed disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
              >
                <ChevronRight className="h-4 w-4 rotate-180" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                disabled={selectedIndex === lifecycleSteps.length - 1}
                aria-label="Next lifecycle step"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 bg-white text-[#525252] transition-colors hover:border-neutral-300 hover:text-[#171717] disabled:cursor-not-allowed disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
            <MarkdownText text={selected.summary} />
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/60">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                Input
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#171717] dark:text-neutral-300">
                <MarkdownText text={selected.input} />
              </p>
            </div>
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/60">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                Output
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#171717] dark:text-neutral-300">
                <MarkdownText text={selected.output} />
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-2">
            {selected.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
                  aria-hidden="true"
                />
                <span>
                  <MarkdownText text={detail} />
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-3">
            <CodeBlock
              code={selected.snippet}
              language={selected.snippetLanguage}
              label={selected.snippetTitle}
              showLineNumbers={selected.snippet.includes("\n")}
            />

            {selected.terminal && (
              <Terminal
                output={selected.terminal}
                label="Output at this step (excerpt)"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
