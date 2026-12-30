import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { ResourcePageShell } from "@/components/site/ResourcePageShell";
import { release } from "@/data/release";

const title = "Roadmap — Plug";
const description =
  "What is available in the current Plug preview, what is not implemented, and which items such as PlugDB are roadmap work.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/roadmap",
  },
};

const available = [
  {
    title: "Windows x64 preview",
    detail: `${release.version} (${release.channel}) ships as an MSI installer and a portable ZIP, both with a private Java runtime.`,
  },
  {
    title: "Language and CLI",
    detail:
      "Reads, joins, aggregates, scoped writes, and foundational DDL through plug run and plug check.",
  },
  {
    title: "Three built-in adapters",
    detail:
      "In-memory mock, PostgreSQL over JDBC, and MongoDB over the MongoDB sync driver.",
  },
];

const unavailable = [
  {
    title: "PlugDB",
    status: "Roadmap item",
    detail: "A roadmap item — not an available product in the current preview.",
  },
  {
    title: "Interactive REPL",
    status: "Not supported",
    detail: "The interactive REPL is not supported in the current preview.",
  },
  {
    title: "SQLite and other drivers",
    status: "Not implemented",
    detail: "SQLite and other database drivers are not implemented.",
  },
  {
    title: "Advanced schema operations",
    status: "Not implemented",
    detail:
      "ALTER TABLE, indexes, and DROP are not implemented; only foundational CREATE TABLE and CREATE DATABASE are available.",
  },
  {
    title: "Linux and macOS builds",
    status: "Not published",
    detail: "Published builds are currently available for Windows x64 only.",
  },
];

export default function RoadmapPage() {
  return (
    <ResourcePageShell
      eyebrow="Resources"
      title="Roadmap"
      description="A factual snapshot of what works in the current preview and what remains roadmap work or is not implemented yet."
    >
      <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-2">
        <section aria-labelledby="available-heading" className="min-w-0">
          <div className="mb-3 flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-[#65A30D] dark:bg-[#A3E635]"
              aria-hidden="true"
            />
            <h2
              id="available-heading"
              className="font-heading text-lg font-semibold text-[#171717] dark:text-[#F8FAFC]"
            >
              Available today
            </h2>
          </div>
          <ul className="space-y-3">
            {available.map((item) => (
              <li
                key={item.title}
                className="min-w-0 rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950/60"
              >
                <h3 className="font-heading text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="planned-heading" className="min-w-0">
          <div className="mb-3 flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-neutral-400 dark:bg-neutral-600"
              aria-hidden="true"
            />
            <h2
              id="planned-heading"
              className="font-heading text-lg font-semibold text-[#171717] dark:text-[#F8FAFC]"
            >
              Not yet available
            </h2>
          </div>
          <ul className="space-y-3">
            {unavailable.map((item) => (
              <li
                key={item.title}
                className="min-w-0 rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <Badge tone="neutral">{item.status}</Badge>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-8 min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-8">
        <h2 className="font-heading text-xl font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
          Follow progress or raise a proposal
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
          Roadmap work is tracked in the open. Browse the issue tracker for current work, or read
          the documentation for the exact scope of the current preview.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={release.issuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded text-sm font-semibold text-[#4D7C0F] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
          >
            <span>Open the issue tracker</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link
            href="/docs"
            className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-[#525252] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-neutral-400 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
          >
            <span>Read the documentation</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </ResourcePageShell>
  );
}
