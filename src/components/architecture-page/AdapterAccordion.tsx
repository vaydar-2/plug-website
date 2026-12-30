"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Info } from "../icons";
import { CodeBlock } from "../ui/CodeBlock";
import { MarkdownText } from "../docs/MarkdownText";
import { AdapterMark } from "./AdapterMark";
import { adapterProfiles } from "@/content/architecture";

export function AdapterAccordion() {
  const [openIds, setOpenIds] = useState<string[]>(["mock"]);

  const toggle = (id: string) => {
    setOpenIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <div className="space-y-3">
      {adapterProfiles.map((profile) => {
        const isOpen = openIds.includes(profile.id);

        return (
          <div
            key={profile.id}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isOpen
                ? "border-[#65A30D]/50 bg-white shadow-sm dark:border-[#A3E635]/40 dark:bg-neutral-950/80"
                : "border-neutral-200 bg-white hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-950/60 dark:hover:border-neutral-700"
            }`}
          >
            <h3>
              <button
                type="button"
                id={`adapter-trigger-${profile.id}`}
                aria-expanded={isOpen}
                aria-controls={`adapter-panel-${profile.id}`}
                onClick={() => toggle(profile.id)}
                className="flex w-full items-start justify-between gap-4 p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] sm:p-5"
              >
                <span className="flex min-w-0 items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">
                    <AdapterMark id={profile.id} />
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC] sm:text-lg">
                        {profile.name}
                      </span>
                      <span className="rounded border border-[#65A30D]/30 bg-[#A3E635]/20 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#4D7C0F] dark:border-[#A3E635]/20 dark:bg-[#A3E635]/10 dark:text-[#A3E635]">
                        {profile.status}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                      {profile.tagline} · {profile.transport}
                    </span>
                    <span className="mt-2 flex flex-wrap gap-1.5">
                      {profile.drivers.map((driver) => (
                        <code
                          key={driver}
                          className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[10px] text-[#171717] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                        >
                          driver: &quot;{driver}&quot;
                        </code>
                      ))}
                    </span>
                  </span>
                </span>

                <span className="flex shrink-0 items-center gap-2 pt-0.5">
                  <span className="hidden font-mono text-[10px] uppercase tracking-widest text-neutral-500 dark:text-neutral-500 sm:inline">
                    {isOpen ? "Hide" : "Details"}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#525252] transition-transform dark:text-neutral-400 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>

            {isOpen && (
              <div
                id={`adapter-panel-${profile.id}`}
                role="region"
                aria-labelledby={`adapter-trigger-${profile.id}`}
                className="border-t border-neutral-200 p-4 dark:border-neutral-800 sm:p-5"
              >
                <p className="text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
                  <MarkdownText text={profile.summary} />
                </p>

                <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <div className="min-w-0">
                    <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                      Key classes
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {profile.classes.map((item) => (
                        <li
                          key={item.name}
                          className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/60"
                        >
                          <code className="block break-words font-mono text-xs font-semibold text-[#171717] dark:text-neutral-200">
                            {item.name}
                          </code>
                          <p className="mt-1 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                            <MarkdownText text={item.role} />
                          </p>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                      Connection example
                    </p>
                    <CodeBlock
                      code={profile.connectionCode}
                      filename={profile.connectionFilename}
                      className="mt-2"
                      showLineNumbers={false}
                    />
                  </div>

                  <div className="min-w-0">
                    <h4 className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                      Supports
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {profile.supports.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
                            aria-hidden="true"
                          />
                          <span>
                            <MarkdownText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>

                    <h4 className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                      Boundaries
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {profile.limits.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm"
                        >
                          <Info
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-neutral-500"
                            aria-hidden="true"
                          />
                          <span>
                            <MarkdownText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={profile.docsHref}
                      className="mt-5 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-[#4D7C0F] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
                    >
                      <span>{profile.docsLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
