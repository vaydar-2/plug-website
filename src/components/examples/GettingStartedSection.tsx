import Link from "next/link";
import { ArrowRight, Terminal as TerminalIcon } from "../icons";
import { PageSectionHeader } from "../architecture-page/PageSectionHeader";
import { CodeBlock } from "../ui/CodeBlock";
import { Terminal } from "../ui/Terminal";
import { gettingStartedProgram, gettingStartedSteps } from "@/data/examples";

export function GettingStartedSection() {
  return (
    <section
      id="getting-started"
      className="examples-section border-b border-neutral-200 bg-[#F8FAFC] py-14 dark:border-neutral-800 dark:bg-[#171717] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PageSectionHeader
          index="02"
          eyebrow="Getting started"
          title="From a blank file to your first result"
          description="Install the Windows preview, save one .plug script, and run it locally. The first program uses the in-memory mock adapter, so there is no database server to configure."
          icon={<TerminalIcon className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <ol className="space-y-3">
            {gettingStartedSteps.map((step) => (
              <li
                key={step.step}
                className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#A3E635]/20 font-mono text-[11px] font-semibold text-[#4D7C0F] dark:bg-[#A3E635]/10 dark:text-[#A3E635]">
                    {step.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-base font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
                      {step.description}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                        {step.detail}
                      </span>
                      <Link
                        href={step.link.href}
                        className="group inline-flex items-center gap-1 rounded text-xs font-semibold text-[#4D7C0F] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
                      >
                        <span>{step.link.label}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="min-w-0 space-y-4">
            <CodeBlock
              code={gettingStartedProgram.code}
              filename={gettingStartedProgram.filename}
            />
            <Terminal
              output={gettingStartedProgram.output}
              label="Captured mock stdout · hello.plug"
              copyable
            />
          </div>
        </div>

        <div className="mt-6 grid min-w-0 grid-cols-1 gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
              Run it locally
            </p>
            <h3 className="mt-1.5 font-heading text-lg font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
              Check syntax, then execute
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm">
              Save the script as <code className="font-mono">hello.plug</code> in the current
              directory. <code className="font-mono">plug check</code> lexes and parses only;
              <code className="font-mono"> plug run</code> executes every statement in order and
              closes the mock connection automatically.
            </p>
          </div>
          <div className="min-w-0">
            <CodeBlock
              code={`plug check hello.plug\nplug run hello.plug`}
              label="Terminal commands"
              language="bash"
              showLineNumbers={false}
              className="shadow-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
