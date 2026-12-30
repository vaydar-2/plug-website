import Link from "next/link";
import { ArrowRight, BookOpen, Info, Layers } from "../icons";
import { AdapterMark } from "../architecture-page/AdapterMark";
import { PageSectionHeader } from "../architecture-page/PageSectionHeader";
import { CodeBlock } from "../ui/CodeBlock";
import { Terminal } from "../ui/Terminal";
import {
  adapterMeta,
  comparisonPrograms,
  docLinks,
  type ExampleAdapterId,
} from "@/data/examples";

const compareDocs: Record<ExampleAdapterId, { label: string; href: string }> = {
  mock: docLinks.mock,
  postgres: docLinks.postgres,
  mongo: docLinks.mongo,
};

export function CompareSection() {
  return (
    <section
      id="compare"
      className="examples-section border-b border-neutral-200 bg-[#F8FAFC] py-14 dark:border-neutral-800 dark:bg-[#171717] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageSectionHeader
          index="05"
          eyebrow="Compare"
          title="Same Logic, Different Databases"
          description="Three complete programs run the identical users query. Only plug.connect(...) changes: the driver name, connection details, and the MongoDB port. The mock program shows its captured result; PostgreSQL and MongoDB state what their servers must provide."
          icon={<Layers className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {comparisonPrograms.map((program) => {
            const adapterId = program.id as ExampleAdapterId;

            return (
              <article
                key={program.id}
                className="flex min-w-0 flex-col rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">
                      <AdapterMark id={adapterId} size="md" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading text-base font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
                        {program.label}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                        {program.connectionNote}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 min-w-0">
                  <CodeBlock
                    code={program.code}
                    filename={program.filename}
                    showLineNumbers={false}
                    className="shadow-none"
                  />
                </div>

                <div className="mt-4 flex-1">
                  {"output" in program && program.output ? (
                    <Terminal
                      output={program.output}
                      label={program.outputLabel}
                      copyable
                    />
                  ) : (
                    <div className="flex h-full items-start gap-2.5 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
                        aria-hidden="true"
                      />
                      <p className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                        {program.setup}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                  <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                    {adapterMeta[adapterId].driver}
                  </span>
                  <Link
                    href={compareDocs[adapterId].href}
                    className="group inline-flex shrink-0 items-center gap-1.5 rounded text-xs font-semibold text-[#4D7C0F] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{compareDocs[adapterId].label}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-neutral-200 bg-white/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/40">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm">
            The <code className="font-mono">plug.use(&quot;users&quot;)</code> and{" "}
            <code className="font-mono">plug.get(name, balance)</code> chain is character-for-character
            identical across all three programs, including the filter, descending sort, and limit.
            Port 27017 is explicit for MongoDB because the CLI default port is 5432 for every driver.
          </p>
        </div>
      </div>
    </section>
  );
}
