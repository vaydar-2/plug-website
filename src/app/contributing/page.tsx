import type { Metadata } from "next";
import { BookOpen, ExternalLink, Github, GitBranch, GitPullRequest } from "@/components/icons";
import { ResourcePageShell } from "@/components/site/ResourcePageShell";
import { contributionTracks } from "@/data/content";
import { release } from "@/data/release";

const title = "Contributing — Plug";
const description =
  "Contribute to Plug across language and runtime work, database adapters, and examples or documentation.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/contributing",
  },
};

const trackIcons = [
  <GitPullRequest key="pr" className="h-5 w-5 text-[#4D7C0F] dark:text-[#A3E635]" aria-hidden="true" />,
  <GitBranch key="branch" className="h-5 w-5 text-[#4D7C0F] dark:text-[#A3E635]" aria-hidden="true" />,
  <BookOpen key="book" className="h-5 w-5 text-[#4D7C0F] dark:text-[#A3E635]" aria-hidden="true" />,
];

const contributionLinks = [
  {
    title: "Repository",
    description: "Read the source and project README on GitHub.",
    href: release.repositoryUrl,
    icon: Github,
  },
  {
    title: "Issue Tracker",
    description: "Report bugs or discuss proposals with maintainers.",
    href: release.issuesUrl,
    icon: GitPullRequest,
  },
  {
    title: "README",
    description: "Build, packaging, and project usage details.",
    href: release.readmeUrl,
    icon: BookOpen,
  },
];

export default function ContributingPage() {
  return (
    <ResourcePageShell
      eyebrow="Resources"
      title="Contributing"
      description="Plug is built in the open. Contributions are welcome across the language front end, runtime, database adapters, examples, and documentation."
    >
      <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-3">
        {contributionTracks.map((track, index) => (
          <div
            key={track.title}
            className="min-w-0 rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950/60"
          >
            <div className="mb-3">{trackIcons[index]}</div>
            <h2 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC]">
              {track.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
              {track.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 min-w-0 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-8">
        <h2 className="font-heading text-xl font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
          Start on GitHub
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
          Read the repository README, browse open issues, and open a pull request for language,
          adapter, or documentation improvements. Use the issue tracker to discuss bugs and
          proposals before starting significant work.
        </p>

        <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3">
          {contributionLinks.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 flex-col rounded-xl border border-neutral-200 bg-neutral-50 p-4 transition-colors hover:border-neutral-300 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-neutral-700 dark:hover:bg-neutral-900 dark:focus-visible:ring-[#A3E635]"
              >
                <span className="flex items-center justify-between gap-2">
                  <Icon
                    className="h-4 w-4 text-[#4D7C0F] dark:text-[#A3E635]"
                    aria-hidden="true"
                  />
                  <ExternalLink
                    className="h-3.5 w-3.5 text-neutral-400 transition-colors group-hover:text-[#171717] dark:group-hover:text-white"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-3 font-heading text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
                  {link.title}
                </span>
                <span className="mt-1 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                  {link.description}
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            );
          })}
        </div>
      </div>
    </ResourcePageShell>
  );
}
