import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, ExternalLink } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ResourcePageShell } from "@/components/site/ResourcePageShell";
import { release } from "@/data/release";

const title = "Changelog — Plug";
const description =
  "Current Plug preview release details, download bundles, and links to the full release history on GitHub.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/changelog",
  },
};

const releaseHighlights = [
  "Java 17+ runtime with three built-in adapters: in-memory mock, PostgreSQL over JDBC, and MongoDB over its sync driver.",
  "CLI commands for running scripts, validating syntax without opening a connection, and inspecting version or help.",
  "Windows x64 MSI installer and portable ZIP bundles that include a private Java runtime.",
];

export default function ChangelogPage() {
  return (
    <ResourcePageShell
      eyebrow="Resources"
      title="Changelog"
      description="The current preview release tracked by this site, with links to downloads and the release history on GitHub."
    >
      <article className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Preview release</Badge>
          <span className="font-mono text-xs text-[#525252] dark:text-neutral-400">
            {release.tag}
          </span>
        </div>

        <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-3xl">
          {release.version}
        </h2>
        <p className="mt-1 font-mono text-xs text-[#525252] dark:text-neutral-400">
          {release.channel} · Windows x64
        </p>

        <p className="mt-4 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
          {release.platformsNote}
        </p>

        <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#525252] dark:text-neutral-300">
          {releaseHighlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65A30D] dark:bg-[#A3E635]"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          {release.downloads.map((download, index) => (
            <Button
              key={download.id}
              href={download.url}
              external
              variant={index === 0 ? "primary" : "secondary"}
              size="sm"
              icon={<Download className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              <span>
                {download.name} ({download.format})
              </span>
            </Button>
          ))}
        </div>

        <div className="mt-6 border-t border-neutral-200 pt-5 dark:border-neutral-800">
          <a
            href={release.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded text-sm font-semibold text-[#4D7C0F] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
          >
            <span>View release assets and notes on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </article>

      <div className="mt-6 rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950/60">
        <p className="text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
          Earlier builds and detailed release notes are maintained on GitHub Releases. For the
          current preview scope and limitations, read the{" "}
          <Link
            href="/docs"
            className="inline-flex items-center gap-1 rounded font-medium text-[#4D7C0F] underline decoration-[#4D7C0F]/40 underline-offset-2 transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:decoration-[#A3E635]/40 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
          >
            <span>documentation overview</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          .
        </p>
      </div>
    </ResourcePageShell>
  );
}
