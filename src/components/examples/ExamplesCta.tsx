import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Github,
  Layers,
  Terminal as TerminalIcon,
} from "../icons";
import { release } from "@/data/release";

const docsLinks = [
  {
    title: "Documentation",
    description: "Quick start, language guide, adapters, DDL, CLI, and error reference.",
    href: "/docs",
    icon: BookOpen,
  },
  {
    title: "Quick Start",
    description: "Install the Windows preview and run a first .plug script.",
    href: "/docs/getting-started/quick-start",
    icon: Code2,
  },
  {
    title: "Architecture",
    description: "Follow a script through the lexer, parser, planner, and adapter contract.",
    href: "/architecture",
    icon: Layers,
  },
  {
    title: "CLI Reference",
    description: "Exact invocations, output, exit codes, and stream behavior for plug.",
    href: "/docs/cli",
    icon: TerminalIcon,
  },
];

export function ExamplesCta() {
  return (
    <section className="border-b border-neutral-200 bg-[#F8FAFC] py-14 dark:border-neutral-800 dark:bg-[#171717] sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
              Keep building
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-3xl">
              Read the reference or inspect the source
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
              The cookbook only covers implemented behavior. The documentation explains every
              statement form and adapter rule; the GitHub repository is the source of truth for
              this preview release.
            </p>
            <a
              href={release.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded text-sm font-semibold text-[#4D7C0F] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>github.com/vaydar-2/plug</span>
            </a>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
            {docsLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex h-full flex-col rounded-xl border border-neutral-200 bg-neutral-50 p-4 transition-colors hover:border-neutral-300 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-neutral-900/60 dark:hover:border-neutral-700 dark:hover:bg-neutral-900 dark:focus-visible:ring-[#A3E635]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A3E635]/20 text-[#4D7C0F] dark:bg-[#A3E635]/10 dark:text-[#A3E635]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="mt-3 flex items-center gap-1.5 font-heading text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
                    {link.title}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                    {link.description}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
