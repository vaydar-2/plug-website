import { AlertCircle, Check, Cpu } from "../icons";
import { AnimateIn } from "../AnimateIn";
import { Section } from "../ui/Section";
import { MarkdownText } from "../docs/MarkdownText";
import { PageSectionHeader } from "./PageSectionHeader";
import { RuntimeExplorer } from "./RuntimeExplorer";

const runtimeFiles = [
  "Runtime.java",
  "ConnectionManager.java",
  "DatabaseContext.java",
  "QueryPlanner.java",
  "ExecutionPlan.java",
  "SchemaPlan.java",
  "ExecutionEngine.java",
  "QueryValidation.java",
  "SchemaValidation.java",
];

const ownership = [
  "Statement order, connection state, and collection selection",
  "Language-level call-order and call-shape checks",
  "Building `Query` objects and packaging plans",
  "Printing results and auto-closing connections",
];

const notInRuntime = [
  "No compiler, bytecode VM, or query optimizer",
  "No PostgreSQL- or MongoDB-specific syntax",
  "No automatic schema migration",
];

export function RuntimeSection() {
  return (
    <Section
      id="runtime"
      className="architecture-section"
      containerClassName="max-w-6xl"
    >
      <AnimateIn>
        <PageSectionHeader
          index="03"
          eyebrow="The Runtime"
          title="A statement executor, not a virtual machine"
          description="Runtime is the orchestrator. It walks the AST in order, keeps connection and collection state, validates language-level call shapes, asks QueryPlanner for a plan, and lets an adapter do the database work. There is no compiler or cost-based optimizer in between."
          icon={<Cpu className="h-3.5 w-3.5" aria-hidden="true" />}
        />
      </AnimateIn>

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <AnimateIn className="min-w-0">
          <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A3E635]/20 text-[#4D7C0F] dark:bg-[#A3E635]/10 dark:text-[#A3E635]">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC]">
                What the runtime owns
              </h3>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ownership.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4D7C0F] dark:bg-[#A3E635]"
                    aria-hidden="true"
                  />
                  <span>
                    <MarkdownText text={item} />
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                Runtime package · source classes
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {runtimeFiles.map((file) => (
                  <code
                    key={file}
                    className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[10px] text-[#171717] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                  >
                    {file}
                  </code>
                ))}
              </div>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={60} className="min-w-0">
          <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100 text-[#525252] dark:bg-neutral-900 dark:text-neutral-400">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC]">
                What is explicitly not there
              </h3>
            </div>
            <ul className="mt-4 space-y-3">
              {notInRuntime.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#525252] dark:text-neutral-400"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-neutral-200 pt-4 text-xs leading-relaxed text-[#525252] dark:border-neutral-800 dark:text-neutral-400">
              <MarkdownText text="QueryPlanner constructs `ExecutionPlan` and `SchemaPlan` objects; it does not reorder, rewrite, or optimize queries. Any backend-specific query logic belongs to an adapter." />
            </p>
          </div>
        </AnimateIn>
      </div>

      <AnimateIn delay={100}>
        <div className="mb-4 max-w-3xl">
          <h3 className="font-heading text-xl font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-2xl">
            Operation explorer: what each statement shape produces
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
            Select a category to see the plan that reaches the adapter, the runtime checks that
            run first, and the output the runtime prints.
          </p>
        </div>
      </AnimateIn>

      <AnimateIn delay={140}>
        <RuntimeExplorer />
      </AnimateIn>
    </Section>
  );
}
