import { AlertCircle, Check, GitBranch, Info } from "../icons";
import { AnimateIn } from "../AnimateIn";
import { Section } from "../ui/Section";
import { CodeBlock } from "../ui/CodeBlock";
import { MarkdownText } from "../docs/MarkdownText";
import { PageSectionHeader } from "./PageSectionHeader";
import { customAdapterSnippet, registrySnippet } from "@/content/architecture";

const extensionSteps = [
  {
    title: "Implement DatabaseAdapter",
    detail:
      "Provide `connect(ConnectionConfig)`, `execute(ExecutionPlan)`, `close()`, and override `executeSchema(SchemaPlan)` only if the backend supports DDL.",
  },
  {
    title: "Keep results structured",
    detail:
      "Return `QueryResult` with count, rows, and aggregate values. Never print query output from the adapter; the runtime owns display.",
  },
  {
    title: "Reuse shared validation",
    detail:
      "Call `QueryValidation` / `SchemaValidation` helpers so fields, types, joins, conditions, aggregates, and DDL follow the same core rules.",
  },
  {
    title: "Register a name and factory",
    detail:
      "Call `DatabaseAdapterRegistry.register(name, Supplier<DatabaseAdapter>)` before a script connects, then select it with `driver: \"<name>\"`.",
  },
];

const implementedToday = [
  "Drivers: `mock`, `postgres` / `postgresql`, `mongo` / `mongodb`",
  "Public Java registration hook: `DatabaseAdapterRegistry.register(name, factory)`",
  "Shared `QueryValidation` and `SchemaValidation` in the runtime package",
  "Fixed six-field `ConnectionConfig` shared by all adapters",
];

const roadmapOrAbsent = [
  "PlugDB, a native database using Plug as its query language, is planned — not available in this preview.",
  "More database categories are described as a future extension path; no other drivers ship today.",
  "SQLite is not implemented and is not a registered driver.",
  "Dynamic plugin loading, `ServiceLoader` discovery, and script-defined adapters are not present.",
  "Connection strings and database URIs are not accepted; connectivity uses the six named fields.",
];

export function ExtensibilitySection() {
  return (
    <Section
      id="extensibility"
      tone="muted"
      className="architecture-section"
      containerClassName="max-w-6xl"
    >
      <AnimateIn>
        <PageSectionHeader
          index="06"
          eyebrow="Extensibility"
          title="Add a backend behind the contract, not inside the core"
          description="New database mechanics belong in an adapter. The core runtime, parser, planner, and validation stay backend-neutral, while a small registry maps driver names to adapter factories."
          icon={<GitBranch className="h-3.5 w-3.5" aria-hidden="true" />}
        />
      </AnimateIn>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start">
        <AnimateIn className="min-w-0">
          <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
            <h3 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC]">
              Adding an adapter in four steps
            </h3>
            <ol className="mt-4 space-y-4">
              {extensionSteps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-3">
                  <span
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#A3E635]/20 font-mono text-[10px] font-semibold text-[#4D7C0F] dark:bg-[#A3E635]/10 dark:text-[#A3E635]"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                      <MarkdownText text={step.detail} />
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-neutral-200 border-l-2 border-l-[#A3E635] bg-neutral-50 p-3 dark:border-neutral-800 dark:border-l-[#A3E635] dark:bg-neutral-900/60">
              <AlertCircle
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#171717] dark:text-neutral-200">
                  Current boundary:
                </span>
                <MarkdownText text="Registration is a Java API on the classpath. There is no `ServiceLoader`, plugin JAR scanner, or dynamic discovery, and `.plug` scripts cannot define adapters." />
              </p>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={60} className="min-w-0">
          <CodeBlock
            code={customAdapterSnippet}
            filename="MyAdapter.java"
            language="java"
            showLineNumbers
          />
        </AnimateIn>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <AnimateIn delay={80} className="min-w-0">
          <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
            <h3 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC]">
              Registration API
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
              The registry is a static insertion-ordered map. Built-ins are registered first;
              additional names can be added through the public static method.
            </p>
            <CodeBlock
              code={registrySnippet}
              language="java"
              label="DatabaseAdapterRegistry.java"
              showLineNumbers={false}
              className="mt-4"
            />
          </div>
        </AnimateIn>

        <AnimateIn delay={120} className="min-w-0">
          <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
            <h3 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC]">
              Implemented today vs. roadmap
            </h3>

            <div className="mt-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Available in this preview
              </p>
              <ul className="mt-2 space-y-2">
                {implementedToday.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400"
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
            </div>

            <div className="mt-5 border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                Roadmap or not present
              </p>
              <ul className="mt-2 space-y-2">
                {roadmapOrAbsent.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600"
                      aria-hidden="true"
                    />
                    <span>
                      <MarkdownText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimateIn>
      </div>
    </Section>
  );
}
