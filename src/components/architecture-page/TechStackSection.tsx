import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Cpu,
  Database,
  Layers,
  Monitor,
  Package,
} from "../icons";
import { AnimateIn } from "../AnimateIn";
import { Section } from "../ui/Section";
import { CodeBlock } from "../ui/CodeBlock";
import { MarkdownText } from "../docs/MarkdownText";
import { PageSectionHeader } from "./PageSectionHeader";
import { sourceLayoutSnippet, stackGroups } from "@/content/architecture";

const groupIcons = {
  runtime: Cpu,
  build: Package,
  dependencies: Database,
  distribution: Monitor,
} as const;

const referenceLinks = [
  { label: "Architecture docs", href: "/docs/architecture" },
  { label: "Database connections", href: "/docs/database-connections" },
  { label: "CLI reference", href: "/docs/cli" },
];

export function TechStackSection() {
  return (
    <Section
      id="stack"
      tone="elevated"
      className="architecture-section"
      containerClassName="max-w-6xl"
    >
      <AnimateIn>
        <PageSectionHeader
          index="07"
          eyebrow="Technology Stack"
          title="Verified from the build and source tree"
          description="The preview is pure Java compiled for Java 17, built with Maven, and packaged as a shaded executable JAR plus a self-contained Windows app image. Every version and behavior on this page comes from the repository's source files, pom.xml, and README."
          icon={<Layers className="h-3.5 w-3.5" aria-hidden="true" />}
        />
      </AnimateIn>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {stackGroups.map((group, index) => {
          const Icon = groupIcons[group.id as keyof typeof groupIcons] ?? Cpu;

          return (
            <AnimateIn key={group.id} delay={index * 60} className="min-w-0">
              <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#A3E635]/20 text-[#4D7C0F] dark:bg-[#A3E635]/10 dark:text-[#A3E635]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
                      {group.eyebrow}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
                      {group.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
                  <MarkdownText text={group.description} />
                </p>

                <dl className="mt-4 space-y-3 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="grid grid-cols-1 gap-1 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-3"
                    >
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525252] dark:text-neutral-400">
                        {item.name}
                      </dt>
                      <dd className="min-w-0">
                        <p className="break-words font-mono text-xs font-semibold text-[#171717] dark:text-neutral-200">
                          {item.value}
                        </p>
                        {item.note && (
                          <p className="mt-1 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                            <MarkdownText text={item.note} />
                          </p>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </AnimateIn>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
        <AnimateIn delay={80} className="min-w-0">
          <CodeBlock
            code={sourceLayoutSnippet}
            label="Java source layout"
            language="text"
            showLineNumbers={false}
          />
        </AnimateIn>

        <AnimateIn delay={120} className="min-w-0">
          <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-[#525252] dark:bg-neutral-900 dark:text-neutral-400">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC]">
                  Verification notes
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                  What this page does and does not claim.
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm">
              <p>
                Class names, plan types, defaults, exit codes, adapter boundaries, and dependency
                versions were checked against the read-only Plug language repository: the Java
                source under{" "}
                <code className="font-mono text-xs text-[#171717] dark:text-neutral-200">
                  dev.victor.plug
                </code>
                ,{" "}
                <code className="font-mono text-xs text-[#171717] dark:text-neutral-200">
                  pom.xml
                </code>
                ,{" "}
                <code className="font-mono text-xs text-[#171717] dark:text-neutral-200">
                  README.md
                </code>
                , and the example scripts.
              </p>
              <p>
                Items marked planned or absent are not presented as available. No benchmarks,
                throughput numbers, or comparative performance claims are made.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-neutral-200 pt-4 dark:border-neutral-800">
              {referenceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#525252] transition-colors hover:border-neutral-300 hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </AnimateIn>
      </div>
    </Section>
  );
}
