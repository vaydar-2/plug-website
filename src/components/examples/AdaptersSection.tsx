"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Boxes, Info } from "../icons";
import { AdapterMark } from "../architecture-page/AdapterMark";
import { PageSectionHeader } from "../architecture-page/PageSectionHeader";
import { CodeBlock } from "../ui/CodeBlock";
import { Terminal } from "../ui/Terminal";
import {
  adapterExamples,
  adapterMeta,
  type ExampleAdapterId,
} from "@/data/examples";

export function AdaptersSection() {
  const [activeId, setActiveId] = useState<string>(
    adapterExamples[0]?.id ?? ""
  );
  const active =
    adapterExamples.find((example) => example.id === activeId) ??
    adapterExamples[0];

  if (!active) return null;

  const primaryAdapter = active.adapters[0] as ExampleAdapterId;
  const meta = adapterMeta[primaryAdapter];

  return (
    <section
      id="adapters"
      className="examples-section border-b border-neutral-200 bg-[#F8FAFC] py-14 dark:border-neutral-800 dark:bg-[#171717] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageSectionHeader
          index="04"
          eyebrow="Adapters"
          title="One grammar, three built-in adapters"
          description="The same chained statements compile to in-memory filters, parameterized JDBC SQL, or MongoDB BSON pipelines. Switch the driver and connection fields; adapter-specific requirements are called out beside each program."
          icon={<Boxes className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Adapter example"
          >
            {adapterExamples.map((example) => {
              const adapterId = example.adapters[0] as ExampleAdapterId;
              const isActive = example.id === active.id;

              return (
                <button
                  key={example.id}
                  type="button"
                  onClick={() => setActiveId(example.id)}
                  aria-pressed={isActive}
                  aria-controls="adapter-example-panel"
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                    isActive
                      ? "border-[#65A30D] bg-[#A3E635]/10 text-[#171717] dark:border-[#A3E635]/60 dark:bg-[#A3E635]/10 dark:text-[#F8FAFC]"
                      : "border-neutral-200 bg-white text-[#525252] hover:border-neutral-300 hover:text-[#171717] dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white"
                  }`}
                >
                  <AdapterMark id={adapterId} size="sm" />
                  <span>{adapterMeta[adapterId].label}</span>
                </button>
              );
            })}
          </div>

          <div
            id="adapter-example-panel"
            aria-live="polite"
            className="mt-5 border-t border-neutral-200 pt-5 dark:border-neutral-800"
          >
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
                    {active.title}
                  </h3>
                  <span className="rounded border border-[#65A30D]/30 bg-[#A3E635]/20 px-2 py-0.5 font-mono text-[10px] font-medium text-[#4D7C0F] dark:border-[#A3E635]/20 dark:bg-[#A3E635]/10 dark:text-[#A3E635]">
                    Implemented
                  </span>
                </div>
                <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
                  {active.description}
                </p>
              </div>
              <div className="shrink-0 text-left sm:text-right">
                <p className="font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                  {meta.driver}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-neutral-400 dark:text-neutral-600">
                  {active.filename}
                </p>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
              <div className="min-w-0">
                <CodeBlock code={active.code} filename={active.filename} />
              </div>

              <div className="min-w-0 space-y-4">
                {active.output ? (
                  <Terminal
                    output={active.output}
                    label={active.outputLabel ?? "Captured output"}
                    copyable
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
                      <p className="mt-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-500">
                        No output is shown because this script was syntax-checked with{" "}
                        <code className="font-mono">plug check</code> but not run without a live{" "}
                        {meta.label} server.
                      </p>
                    </div>
                  </div>
                ) : null}

                <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                    Adapter notes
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
      </div>
    </section>
  );
}
