import Link from "next/link";
import { AnimateIn } from "../AnimateIn";
import {
  ArrowRight,
  BookOpen,
  Github,
  Info,
  Layers,
} from "../icons";
import { release } from "@/data/release";

const pipelineRows = [
  {
    label: "Source",
    detail: "example.plug → Cli → Lexer → Parser",
  },
  {
    label: "Core",
    detail: "Program AST → Runtime → QueryPlanner",
  },
  {
    label: "Plans",
    detail: "ExecutionPlan / SchemaPlan → ExecutionEngine",
  },
  {
    label: "Boundary",
    detail: "DatabaseAdapter + Registry (driver name)",
  },
  {
    label: "Backends",
    detail: "Mock · PostgreSQL (JDBC) · MongoDB (BSON)",
  },
];

const stats = [
  {
    value: "3",
    label: "built-in adapters",
    detail: "mock · postgres · mongo and aliases",
  },
  {
    value: "2",
    label: "plan types",
    detail: "ExecutionPlan · SchemaPlan",
  },
  {
    value: "6",
    label: "named connect fields",
    detail: "carried by ConnectionConfig",
  },
  {
    value: "Java 17",
    label: "bytecode target",
    detail: "compiled with release 17",
  },
];

const clarifications = [
  "No compiler, bytecode VM, or cost-based optimizer",
  "No connection string — named arguments only",
  "No dynamic plugin loader — Java registry API only",
];

export function ArchitectureHero() {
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
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div className="min-w-0">
            <AnimateIn>
              <div className="mb-6 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-neutral-200 bg-white/80 px-3 py-1.5 font-mono text-xs text-[#525252] backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-300 sm:rounded-full sm:py-1">
                <Layers className="h-3.5 w-3.5 text-[#4D7C0F] dark:text-[#A3E635]" aria-hidden="true" />
                <span className="font-semibold text-[#4D7C0F] dark:text-[#A3E635]">
                  Architecture
                </span>
                <span className="text-neutral-400 dark:text-neutral-600">|</span>
                <span>Source-verified · {release.version}</span>
              </div>
            </AnimateIn>

            <AnimateIn delay={60}>
              <h1 className="max-w-2xl font-heading text-4xl font-bold leading-[1.06] tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-5xl">
                From{" "}
                <span className="font-mono text-[0.82em] font-semibold text-[#4D7C0F] dark:text-[#A3E635]">
                  .plug
                </span>{" "}
                script to database work
              </h1>
            </AnimateIn>

            <AnimateIn delay={120}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-lg">
                A guided tour of how Plug actually works: the CLI and front end, the runtime and
                planner, the <code className="font-mono text-sm text-[#171717] dark:text-neutral-200">DatabaseAdapter</code>{" "}
                contract, named database connectivity, and the Java stack behind the preview
                release.
              </p>
            </AnimateIn>

            <AnimateIn delay={180}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#system"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#A3E635] px-5 py-3 text-sm font-semibold text-[#171717] shadow-sm shadow-[#A3E635]/20 transition-colors hover:bg-[#b5f04b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-[#A3E635] dark:focus-visible:ring-offset-[#171717]"
                >
                  <span>Explore the system</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/docs/architecture"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Architecture docs</span>
                </Link>
                <a
                  href={release.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-[#525252] transition-colors hover:bg-neutral-100 hover:text-[#171717] dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>Source on GitHub</span>
                </a>
              </div>
            </AnimateIn>

            <AnimateIn delay={240}>
              <p className="mt-6 font-mono text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-500">
                Verified against the Plug Java source tree, pom.xml, and README for{" "}
                {release.tag}.
              </p>
            </AnimateIn>
          </div>

          <AnimateIn delay={140} className="min-w-0">
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-4 rounded-2xl bg-[#A3E635]/10 blur-2xl dark:bg-[#A3E635]/[0.05]"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl dark:border-neutral-800 dark:bg-[#141414]">
                <div className="flex items-center justify-between gap-3 border-b border-neutral-200 bg-neutral-50 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900/90">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <span className="ml-1 font-mono text-xs font-semibold text-[#171717] dark:text-neutral-300">
                      pipeline.txt
                    </span>
                  </div>
                  <span className="rounded border border-[#65A30D]/30 bg-[#A3E635]/20 px-2 py-0.5 font-mono text-[10px] font-medium text-[#4D7C0F] dark:border-[#A3E635]/20 dark:bg-[#A3E635]/10 dark:text-[#A3E635]">
                    at a glance
                  </span>
                </div>

                <ol className="divide-y divide-neutral-200 dark:divide-neutral-800">
                  {pipelineRows.map((row, index) => (
                    <li
                      key={row.label}
                      className="flex items-start gap-3 px-4 py-3 sm:px-5"
                    >
                      <span className="mt-0.5 w-5 shrink-0 font-mono text-[10px] text-neutral-400 dark:text-neutral-600">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
                          {row.label}
                        </p>
                        <p className="mt-1 break-words font-mono text-xs leading-relaxed text-[#171717] dark:text-neutral-300">
                          {row.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="flex items-start gap-2.5 border-t border-neutral-200 bg-neutral-50 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900/70 sm:px-5">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]" aria-hidden="true" />
                  <p className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                    Shared rules live in the core; adapters own only backend mechanics.
                  </p>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>

        <AnimateIn delay={220}>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200 dark:border-neutral-800 dark:bg-neutral-800 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white px-4 py-5 dark:bg-neutral-950/70 sm:px-5"
              >
                <dt className="font-mono text-[10px] uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                  {stat.label}
                </dt>
                <dd className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                  {stat.detail}
                </dd>
              </div>
            ))}
          </dl>
        </AnimateIn>

        <AnimateIn delay={260}>
          <ul className="mt-5 flex flex-wrap gap-2">
            {clarifications.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-1.5 rounded border border-neutral-200 bg-white/70 px-2.5 py-1 font-mono text-[10px] text-[#525252] dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </AnimateIn>
      </div>
    </section>
  );
}
