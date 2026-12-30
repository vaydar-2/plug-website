import Link from "next/link";
import { AnimateIn } from "../AnimateIn";
import { ArrowRight, BookOpen, Code2, Layers, Terminal as TerminalIcon } from "../icons";
import { CodeBlock } from "../ui/CodeBlock";
import { Terminal } from "../ui/Terminal";
import { cookbookExamples, heroPreview } from "@/data/examples";

const backends = ["mock", "postgres", "mongo"];

export function ExamplesHero() {
  return (
    <section className="relative overflow-hidden border-b border-neutral-200 bg-[#F8FAFC] dark:border-neutral-800 dark:bg-[#171717]">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(23,23,23,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(23,23,23,0.035)_1px,transparent_1px)] bg-[size:40px_40px] dark:bg-[linear-gradient(to_right,rgba(248,250,252,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(248,250,252,0.03)_1px,transparent_1px)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(163,230,53,0.12),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_left,rgba(163,230,53,0.06),transparent_50%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          <div className="min-w-0">
            <AnimateIn>
              <div className="mb-6 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-neutral-200 bg-white/80 px-3 py-1.5 font-mono text-xs text-[#525252] backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-300 sm:rounded-full sm:py-1">
                <Code2
                  className="h-3.5 w-3.5 text-[#4D7C0F] dark:text-[#A3E635]"
                  aria-hidden="true"
                />
                <span className="font-semibold text-[#4D7C0F] dark:text-[#A3E635]">
                  Examples
                </span>
                <span className="text-neutral-400 dark:text-neutral-600">|</span>
                <span>Source-verified cookbook</span>
              </div>
            </AnimateIn>

            <AnimateIn delay={60}>
              <h1 className="max-w-2xl font-heading text-4xl font-bold leading-[1.06] tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-5xl">
                Plug in{" "}
                <span className="text-[#4D7C0F] dark:text-[#A3E635]">Practice.</span>
              </h1>
            </AnimateIn>

            <AnimateIn delay={120}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-lg">
                Copyable <code className="font-mono text-sm text-[#171717] dark:text-neutral-200">.plug</code>{" "}
                scripts for real language features: first queries, CRUD, joins, aggregates,
                typed DDL, and all three built-in adapters. Every program starts with{" "}
                <code className="font-mono text-sm text-[#171717] dark:text-neutral-200">
                  plug.connect(...)
                </code>{" "}
                and uses only operations implemented in the current preview.
              </p>
            </AnimateIn>

            <AnimateIn delay={180}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#explorer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#A3E635] px-5 py-3 text-sm font-semibold text-[#171717] shadow-sm shadow-[#A3E635]/20 transition-colors hover:bg-[#b5f04b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-[#A3E635] dark:focus-visible:ring-offset-[#171717]"
                >
                  <span>Explore the examples</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/docs"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-neutral-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-700 dark:focus-visible:ring-[#A3E635]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Documentation</span>
                </Link>
                <Link
                  href="/architecture"
                  className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-[#525252] transition-colors hover:bg-neutral-100 hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
                >
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Architecture</span>
                </Link>
              </div>
            </AnimateIn>

            <AnimateIn delay={220}>
              <ul className="mt-7 flex flex-wrap gap-2 font-mono text-[10px] text-[#525252] dark:text-neutral-400">
                <li className="inline-flex items-center gap-1.5 rounded border border-neutral-200 bg-white/70 px-2.5 py-1 dark:border-neutral-800 dark:bg-neutral-900/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#65A30D] dark:bg-[#A3E635]" aria-hidden="true" />
                  {cookbookExamples.length} examples
                </li>
                <li className="inline-flex items-center gap-1.5 rounded border border-neutral-200 bg-white/70 px-2.5 py-1 dark:border-neutral-800 dark:bg-neutral-900/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600" aria-hidden="true" />
                  mock · postgres · mongo
                </li>
                <li className="inline-flex items-center gap-1.5 rounded border border-neutral-200 bg-white/70 px-2.5 py-1 dark:border-neutral-800 dark:bg-neutral-900/60">
                  <TerminalIcon className="h-3 w-3" aria-hidden="true" />
                  plug run / plug check
                </li>
              </ul>
            </AnimateIn>
          </div>

          <AnimateIn delay={140} className="min-w-0">
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-4 rounded-2xl bg-[#A3E635]/10 blur-2xl dark:bg-[#A3E635]/[0.05]"
                aria-hidden="true"
              />
              <div className="examples-preview relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-3 shadow-xl dark:border-neutral-800 dark:bg-[#141414] sm:p-4">
                <div className="examples-beam" aria-hidden="true" />

                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
                    Same query, three adapters
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {backends.map((backend) => (
                      <span
                        key={backend}
                        className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[10px] text-[#525252] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
                      >
                        {backend}
                      </span>
                    ))}
                  </div>
                </div>

                <CodeBlock
                  code={heroPreview.code}
                  filename={heroPreview.filename}
                  showLineNumbers={false}
                  className="shadow-none"
                />

                <Terminal
                  output={heroPreview.output}
                  label={heroPreview.outputLabel}
                  copyable
                  className="mt-3"
                />

                <div className="mt-3 flex items-center gap-3 px-1 font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                  <span className="shrink-0">.plug</span>
                  <span className="examples-trace-line" aria-hidden="true" />
                  <span className="shrink-0">DatabaseAdapter</span>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>

        <AnimateIn delay={260}>
          <p className="mt-8 font-mono text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-500">
            Outputs labelled as captured were recorded with the packaged preview CLI against the
            mock adapter. PostgreSQL and MongoDB scripts state their server requirements instead of
            inventing results.
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
