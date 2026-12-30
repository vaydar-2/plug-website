"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Database } from "../icons";
import { PageSectionHeader } from "../architecture-page/PageSectionHeader";
import { CodeBlock } from "../ui/CodeBlock";
import { Terminal } from "../ui/Terminal";
import { crudTabs } from "@/data/examples";

export function CrudSection() {
  const [activeId, setActiveId] = useState<string>(crudTabs[0].id);
  const active = crudTabs.find((tab) => tab.id === activeId) ?? crudTabs[0];

  return (
    <section
      id="crud"
      className="examples-section border-b border-neutral-200 bg-[#F8FAFC] py-14 dark:border-neutral-800 dark:bg-[#171717] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageSectionHeader
          index="03"
          eyebrow="CRUD"
          title="Create, read, update, delete"
          description="Four focused programs show each write and read operation with the real mock output. Every statement is validated before it reaches the adapter, and updates and deletes must include a where() condition."
          icon={<Database className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="CRUD operation"
          >
            {crudTabs.map((tab) => {
              const isActive = tab.id === active.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  aria-pressed={isActive}
                  aria-controls="crud-panel"
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                    isActive
                      ? "border-[#65A30D] bg-[#A3E635]/10 text-[#171717] dark:border-[#A3E635]/60 dark:bg-[#A3E635]/10 dark:text-[#F8FAFC]"
                      : "border-neutral-200 bg-white text-[#525252] hover:border-neutral-300 hover:text-[#171717] dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isActive
                        ? "text-[#4D7C0F] dark:text-[#A3E635]"
                        : "text-neutral-400 dark:text-neutral-600"
                    }`}
                  >
                    {String(crudTabs.findIndex((item) => item.id === tab.id) + 1).padStart(2, "0")}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id="crud-panel"
            aria-live="polite"
            className="mt-5 border-t border-neutral-200 pt-5 dark:border-neutral-800"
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
                <Terminal
                  output={active.output}
                  label="Captured mock output"
                  copyable
                />

                <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                    Notes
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
