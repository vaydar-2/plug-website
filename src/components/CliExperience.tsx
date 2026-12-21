"use client";

import { useState, type KeyboardEvent } from "react";
import { Terminal as TerminalIcon } from "./icons";
import { AnimateIn } from "./AnimateIn";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";
import { Terminal } from "./ui/Terminal";
import { cliCommands } from "@/data/content";

export function CliExperience() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = cliCommands[activeIdx];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = cliCommands.length - 1;
    let next = index;

    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    setActiveIdx(next);
    document.getElementById(`cli-tab-${cliCommands[next].id}`)?.focus();
  };

  return (
    <Section id="cli" tone="muted">
      <AnimateIn>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Badge className="mb-3">
            <TerminalIcon className="h-3.5 w-3.5" />
            <span>Command-Line Interface</span>
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-4xl">
            CLI &amp; packaging
          </h2>
          <p className="mt-4 text-base text-[#525252] dark:text-neutral-400 sm:text-lg">
            A focused CLI for script execution and syntax checking. The packaged JAR bundles the
            PostgreSQL and MongoDB drivers; Windows builds ship with a private Java runtime.
          </p>
        </div>
      </AnimateIn>

      <AnimateIn delay={60}>
        <div className="overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#171717] shadow-lg dark:shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/90 p-3 sm:px-4">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" role="tablist" aria-label="CLI commands">
              {cliCommands.map((command, i) => (
                <button
                  key={command.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIdx === i}
                  aria-controls="cli-panel"
                  id={`cli-tab-${command.id}`}
                  tabIndex={activeIdx === i ? 0 : -1}
                  onClick={() => setActiveIdx(i)}
                  onKeyDown={(event) => handleTabKeyDown(event, i)}
                  className={`rounded px-3 py-1.5 font-mono text-xs transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                    activeIdx === i
                      ? "border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#171717] font-semibold text-[#4D7C0F] dark:text-[#A3E635] shadow-xs dark:shadow-none"
                      : "text-[#525252] dark:text-neutral-400 hover:text-[#171717] dark:hover:text-white"
                  }`}
                >
                  plug {command.name}
                </button>
              ))}
            </div>
          </div>

          <div
            id="cli-panel"
            role="tabpanel"
            aria-labelledby={`cli-tab-${active.id}`}
            className="grid gap-0 lg:grid-cols-[0.85fr_1.15fr]"
          >
            <div className="border-b border-neutral-200 p-4 dark:border-neutral-800/80 sm:p-6 lg:border-b-0 lg:border-r">
              <div className="mb-2 flex items-center gap-2 font-mono text-sm text-[#171717] dark:text-[#F8FAFC] sm:text-base">
                <span className="font-bold text-[#4D7C0F] dark:text-[#A3E635]">$</span>
                <span className="break-all">{active.cmd}</span>
              </div>
              <p className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm">
                {active.summary}
              </p>

              <div className="mt-5 border-t border-neutral-200 pt-4 dark:border-neutral-800/60">
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                  Behavior &amp; notes
                </span>
                <ul className="space-y-1.5 font-mono text-xs text-[#525252] dark:text-neutral-400">
                  {active.details.map((detail) => (
                    <li key={detail}>• {detail}</li>
                  ))}
                </ul>
              </div>
            </div>

            <Terminal output={active.output} label="Terminal output" copyable className="rounded-none border-0" />
          </div>
        </div>
      </AnimateIn>
    </Section>
  );
}
