import { Boxes, Check } from "../icons";
import { AnimateIn } from "../AnimateIn";
import { Section } from "../ui/Section";
import { CodeBlock } from "../ui/CodeBlock";
import { PageSectionHeader } from "./PageSectionHeader";
import { AdapterAccordion } from "./AdapterAccordion";
import { adapterContractSnippet } from "@/content/architecture";

const contractMethods = [
  {
    signature: "connect(ConnectionConfig config)",
    detail: "Opens the backend and probes that it is usable. Failures surface as PlugException.",
  },
  {
    signature: "execute(ExecutionPlan plan)",
    detail: "Handles reads, joined reads, aggregates, inserts, updates, and deletes through one plan shape.",
  },
  {
    signature: "executeSchema(SchemaPlan plan)",
    detail:
      "Default method rejects schema operations. Adapters that support DDL override it for CREATE TABLE and CREATE DATABASE.",
  },
  {
    signature: "close()",
    detail: "Releases the backend session. Called by ConnectionManager on explicit close and on auto-close.",
  },
];

const driverEntries = [
  { names: "mock", adapter: "Mock in-memory", note: "Default when driver is omitted" },
  { names: "postgres · postgresql", adapter: "PostgreSQL (JDBC)", note: "Parameterized SQL" },
  { names: "mongo · mongodb", adapter: "MongoDB (sync driver)", note: "BSON filters and pipelines" },
];

export function AdapterArchitectureSection() {
  return (
    <Section
      id="adapter-architecture"
      tone="elevated"
      className="architecture-section"
      containerClassName="max-w-6xl"
    >
      <AnimateIn>
        <PageSectionHeader
          index="04"
          eyebrow="The Adapter Architecture"
          title="A small contract with native execution behind it"
          description="Every database backend implements the same four-method boundary, and each driver registers a factory under its name. Shared validation belongs to the core; compilation, transport, and schema mechanics belong to the adapter."
          icon={<Boxes className="h-3.5 w-3.5" aria-hidden="true" />}
        />
      </AnimateIn>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-start">
        <AnimateIn className="min-w-0">
          <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
            <h3 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC]">
              The four contract methods
            </h3>
            <ul className="mt-4 space-y-3">
              {contractMethods.map((method) => (
                <li
                  key={method.signature}
                  className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/60"
                >
                  <code className="block break-words font-mono text-xs font-semibold text-[#171717] dark:text-neutral-200">
                    {method.signature}
                  </code>
                  <p className="mt-1 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                    {method.detail}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-5 border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <h3 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC]">
                DatabaseAdapterRegistry
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                A static, insertion-ordered map from driver name to adapter factory. The order is
                also used when an unknown driver error lists the available drivers.
              </p>
              <ul className="mt-3 space-y-2">
                {driverEntries.map((entry) => (
                  <li
                    key={entry.names}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 dark:border-neutral-800 dark:bg-neutral-950/60"
                  >
                    <span className="flex min-w-0 flex-wrap items-center gap-2">
                      <code className="font-mono text-[11px] font-semibold text-[#4D7C0F] dark:text-[#A3E635]">
                        {entry.names}
                      </code>
                      <span className="text-xs text-[#525252] dark:text-neutral-400">
                        → {entry.adapter}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                      {entry.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={60} className="min-w-0">
          <CodeBlock
            code={adapterContractSnippet}
            filename="DatabaseAdapter.java"
            language="java"
            showLineNumbers
          />
        </AnimateIn>
      </div>

      <div className="mb-4 mt-10 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-heading text-xl font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-2xl">
            Built-in adapters
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
            Expand an adapter to compare its classes, supported operations, boundaries, and
            connection example.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#525252] dark:text-neutral-400">
          <Check className="h-3.5 w-3.5 text-[#4D7C0F] dark:text-[#A3E635]" aria-hidden="true" />
          3 built-in adapters · 5 registered driver names
        </span>
      </div>

      <AnimateIn delay={100}>
        <AdapterAccordion />
      </AnimateIn>
    </Section>
  );
}
