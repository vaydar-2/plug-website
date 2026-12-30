"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Code2 } from "../icons";
import { PageSectionHeader } from "../architecture-page/PageSectionHeader";
import { CodeBlock } from "../ui/CodeBlock";
import { Terminal } from "../ui/Terminal";
import {
  adapterMeta,
  completePrograms,
  type ExampleAdapterId,
} from "@/data/examples";

export function CompleteProgramsSection() {
  const [activeId, setActiveId] = useState<string>(
    completePrograms[0]?.id ?? ""
  );
  const active =
    completePrograms.find((program) => program.id === activeId) ??
    completePrograms[0];

  if (!active) return null;

  const adapterId = active.adapters[0] as ExampleAdapterId;

  return (
    <section
      id="complete"
      className="examples-section border-b border-neutral-200 bg-[#F8FAFC] py-14 dark:border-neutral-800 dark:bg-[#171717] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageSectionHeader
          index="07"
          eyebrow="Complete programs"
          title="Copy a complete program, run it locally"
          description="These programs are self-contained .plug files with captured stdout from the packaged preview CLI. Save the script, check its syntax, and run it against the in-memory mock adapter; no server or configuration file is needed."
          icon={<Code2 className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        <div
          className="flex flex-col gap-2 sm:flex-row sm:flex-wrap"
          role="group"
          aria-label="Complete program"
        >
          {completePrograms.map((program, index) => {
            const isActive = program.id === active.id;

            return (
              <button
                key={program.id}
                type="button"
                onClick={() => setActiveId(program.id)}
                aria-pressed={isActive}
                aria-controls="complete-program-panel"
                className={`flex min-w-0 flex-1 items-start gap-3 rounded-xl border p-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                  isActive
                    ? "border-[#65A30D] bg-[#A3E635]/10 dark:border-[#A3E635]/60 dark:bg-[#A3E635]/[0.06]"
                    : "border-neutral-200 bg-white hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-950/60 dark:hover:border-neutral-700"
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-semibold ${
                    isActive
                      ? "text-[#4D7C0F] dark:text-[#A3E635]"
                      : "text-neutral-400 dark:text-neutral-600"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-heading text-sm font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
                    {program.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                    {program.filename} · {program.difficulty} · {adapterMeta[adapterId].label}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="complete-program-panel"
          className="mt-5 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6"
        >
          <div className="mb-4">
            <h3 className="font-heading text-lg font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
              {active.title}
            </h3>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
              {active.description}
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
            <div className="min-w-0">
              <CodeBlock code={active.code} filename={active.filename} />
            </div>

            <div className="min-w-0 space-y-4">
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
                  Run locally
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                  Save the script as{" "}
                  <code className="font-mono text-[#171717] dark:text-neutral-200">
                    {active.filename}
                  </code>{" "}
                  in the current directory, then check syntax and execute it with the preview
                  CLI:
                </p>
                <CodeBlock
                  code={`plug check ${active.filename}\nplug run ${active.filename}`}
                  label="Terminal commands"
                  language="bash"
                  showLineNumbers={false}
                  className="mt-3 shadow-none"
                />
                <p className="mt-2.5 text-xs leading-relaxed text-neutral-500 dark:text-neutral-500">
                  Windows x64 preview. The mock adapter starts from the same seeded data on every
                  run and closes automatically; both commands exit with code 0 on success.
                </p>
              </div>

              {active.output && (
                <Terminal
                  output={active.output}
                  label={active.outputLabel ?? "Captured output"}
                  copyable
                  className="[&_pre]:max-h-[24rem] [&_pre]:overflow-y-auto"
                />
              )}

              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
                <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                  What this program demonstrates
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

              <div className="flex flex-wrap gap-x-4 gap-y-2">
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
      </div>
    </section>
  );
}
