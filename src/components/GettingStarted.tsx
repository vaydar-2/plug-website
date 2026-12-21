"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "./icons";
import { AnimateIn } from "./AnimateIn";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";
import { CodeBlock } from "./ui/CodeBlock";
import { quickstartSteps } from "@/data/content";

const sampleScript = `plug.connect(
    host: "localhost",
    port: 5432,
    database: "mydb",
    username: "victor",
    password: "secret"
);

plug.use("users");

plug.get(name, country, balance)
    .where(
        (balance, GT, 10000)
        AND
        (country, NE, "Nigeria")
    )
    .limit(2);`;

export function GettingStarted() {
  const [copiedStep, setCopiedStep] = useState<string | null>(null);

  const handleCopy = async (step: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedStep(step);
      setTimeout(() => setCopiedStep((current) => (current === step ? null : current)), 2000);
    } catch {
      // Clipboard may be unavailable in insecure contexts.
    }
  };

  return (
    <Section id="quickstart" tone="muted">
      <AnimateIn>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Badge tone="neutral" className="mb-3">
            <Terminal className="h-3.5 w-3.5" />
            <span>Getting Started</span>
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-4xl">
            Running Plug in three steps
          </h2>
          <p className="mt-4 text-base text-[#525252] dark:text-neutral-400 sm:text-lg">
            The Windows preview includes a private Java runtime. Building from source requires a
            JDK 17+ and Maven.
          </p>
        </div>
      </AnimateIn>

      <div className="mx-auto max-w-4xl space-y-6">
        {quickstartSteps.map((item, idx) => (
          <AnimateIn key={item.step} delay={idx * 80}>
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6 shadow-xs transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 dark:shadow-none">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 font-mono text-xs font-bold text-[#4D7C0F] dark:text-[#A3E635]">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#171717] dark:text-[#F8FAFC] sm:text-lg">
                  {item.title}
                </h3>
              </div>

              <p className="mb-4 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:pl-10 sm:text-sm">
                {item.description}
              </p>

              <div className="flex items-center justify-between gap-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950 p-3 font-mono text-xs text-[#171717] dark:text-neutral-300 sm:ml-10">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="select-none font-bold text-[#4D7C0F] dark:text-[#A3E635]">$</span>
                  <span className="truncate">{item.command.split("\n")[0]}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(item.step, item.command)}
                  className="shrink-0 rounded p-1.5 text-[#525252] transition-colors hover:text-[#4D7C0F] dark:text-neutral-400 dark:hover:text-[#A3E635] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
                  aria-label={copiedStep === item.step ? "Copied step command" : `Copy command for step ${item.step}`}
                >
                  {copiedStep === item.step ? (
                    <Check className="h-4 w-4 text-[#4D7C0F] dark:text-[#A3E635]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {"note" in item && item.note && (
                <p className="mt-3 text-xs text-[#525252] dark:text-neutral-400 sm:ml-10">
                  {item.note}
                </p>
              )}

              {idx === 1 && (
                <div className="mt-4 sm:ml-10">
                  <CodeBlock code={sampleScript} filename="test.plug" />
                </div>
              )}
            </div>
          </AnimateIn>
        ))}
      </div>

      <AnimateIn delay={120}>
        <div className="mx-auto mt-8 max-w-4xl rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30 p-5 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 shadow-xs dark:shadow-none">
          <span className="font-semibold text-[#171717] dark:text-neutral-200">
            Building from source:
          </span>{" "}
          with JDK 17+ and Maven, run <code className="text-[#4D7C0F] dark:text-[#A3E635]">mvn package</code>{" "}
          to produce <code className="text-[#4D7C0F] dark:text-[#A3E635]">target/plug.jar</code> with
          bundled PostgreSQL and MongoDB drivers. Run it with{" "}
          <code className="text-[#4D7C0F] dark:text-[#A3E635]">java -jar target/plug.jar run test.plug</code>.
        </div>
      </AnimateIn>
    </Section>
  );
}
