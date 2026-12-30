import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Terminal as TerminalIcon,
} from "../icons";
import { PageSectionHeader } from "../architecture-page/PageSectionHeader";
import { CodeBlock } from "../ui/CodeBlock";
import { Terminal } from "../ui/Terminal";
import { docLinks, errorCases } from "@/data/examples";

export function ErrorsSection() {
  return (
    <section
      id="errors"
      className="examples-section border-b border-neutral-200 bg-[#F8FAFC] py-14 dark:border-neutral-800 dark:bg-[#171717] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageSectionHeader
          index="06"
          eyebrow="Error handling"
          title="Real errors, straight from the runtime"
          description="Each script below starts with a valid plug.connect(...) and fails for one specific reason. Messages were reproduced with the preview CLI; errors print as a single Error: line to stderr and exit with code 1. There is no multi-statement rollback."
          icon={<AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          {errorCases.map((errorCase, index) => (
            <article
              key={errorCase.id}
              className="flex min-w-0 flex-col rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold text-neutral-400 dark:text-neutral-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[10px] text-[#525252] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                      {errorCase.label}
                    </span>
                  </div>
                  <h3 className="mt-2 font-heading text-base font-semibold leading-snug tracking-tight text-[#171717] dark:text-[#F8FAFC]">
                    {errorCase.title}
                  </h3>
                </div>
                <span className="shrink-0 rounded border border-neutral-300 bg-neutral-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#525252] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
                  exit {errorCase.exitCode}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm">
                {errorCase.description}
              </p>

              <div className="mt-4 min-w-0">
                <CodeBlock code={errorCase.code} filename={errorCase.filename} />
              </div>

              <div className="mt-3 flex min-w-0 items-center gap-2 font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                <TerminalIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <code className="truncate">{errorCase.command}</code>
              </div>

              <div className="mt-2 min-w-0">
                <Terminal
                  output={errorCase.error}
                  label={`stderr · exit code ${errorCase.exitCode}`}
                  copyable
                  className="[&_pre]:whitespace-pre-wrap [&_pre]:break-words"
                />
              </div>

              <div className="mt-4 flex flex-1 flex-col justify-between gap-3 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                <p className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                  {errorCase.note}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {[docLinks.errors, docLinks.cli].map((doc) => (
                    <Link
                      key={doc.href}
                      href={doc.href}
                      className="group inline-flex items-center gap-1.5 rounded text-xs font-semibold text-[#4D7C0F] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{doc.label}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
