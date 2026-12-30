"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Info } from "../icons";
import { CodeBlock } from "../ui/CodeBlock";
import { MarkdownText } from "../docs/MarkdownText";
import { AdapterMark } from "./AdapterMark";
import { connectivityDrivers } from "@/content/architecture";

export function ConnectivityExplorer() {
  const [activeId, setActiveId] = useState<string>(connectivityDrivers[0].id);
  const active =
    connectivityDrivers.find((driver) => driver.id === activeId) ?? connectivityDrivers[0];

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Connection target driver"
      >
        {connectivityDrivers.map((driver) => {
          const isActive = driver.id === active.id;

          return (
            <button
              key={driver.id}
              type="button"
              onClick={() => setActiveId(driver.id)}
              aria-pressed={isActive}
              aria-controls="connectivity-driver-panel"
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                isActive
                  ? "border-[#65A30D] bg-[#A3E635]/10 text-[#171717] dark:border-[#A3E635]/60 dark:bg-[#A3E635]/10 dark:text-[#F8FAFC]"
                  : "border-neutral-200 bg-white text-[#525252] hover:border-neutral-300 hover:text-[#171717] dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white"
              }`}
            >
              <AdapterMark id={driver.id} size="sm" />
              <span>{driver.tabLabel}</span>
            </button>
          );
        })}
      </div>

      <div
        id="connectivity-driver-panel"
        aria-live="polite"
        className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] lg:items-start"
      >
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-heading text-lg font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
                {active.name}
              </h3>
              <p className="mt-0.5 font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                {active.transport}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {active.drivers.map((driver) => (
                <code
                  key={driver}
                  className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[10px] text-[#171717] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                >
                  {driver}
                </code>
              ))}
            </div>
          </div>
          <CodeBlock
            code={active.code}
            filename={active.filename}
            showLineNumbers={false}
          />
        </div>

        <div className="min-w-0">
          <h3 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
            Connection handshake
          </h3>
          <ol className="mt-2 space-y-2.5">
            {active.handshake.map((item, index) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#A3E635]/20 font-mono text-[10px] font-semibold text-[#4D7C0F] dark:bg-[#A3E635]/10 dark:text-[#A3E635]"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm">
                  <MarkdownText text={item} />
                </span>
              </li>
            ))}
          </ol>

          <h3 className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
            Adapter notes
          </h3>
          <ul className="mt-2 space-y-2">
            {active.notes.map((note) => (
              <li
                key={note}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm"
              >
                <Info
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-neutral-500"
                  aria-hidden="true"
                />
                <span>
                  <MarkdownText text={note} />
                </span>
              </li>
            ))}
          </ul>

          <Link
            href={active.docsHref}
            className="mt-4 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-[#4D7C0F] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
          >
            <span>{active.docsLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
