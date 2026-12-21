import { Github, GitBranch, GitPullRequest, BookOpen, ExternalLink } from "./icons";
import { AnimateIn } from "./AnimateIn";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";
import { contributionTracks } from "@/data/content";
import { release } from "@/data/release";

const trackIcons = [
  <GitPullRequest key="pr" className="h-5 w-5 text-[#4D7C0F] dark:text-[#A3E635]" />,
  <GitBranch key="branch" className="h-5 w-5 text-[#4D7C0F] dark:text-[#A3E635]" />,
  <BookOpen key="book" className="h-5 w-5 text-[#4D7C0F] dark:text-[#A3E635]" />,
];

export function Community() {
  return (
    <Section id="community" tone="elevated">
      <AnimateIn>
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-8 shadow-lg dark:shadow-2xl sm:p-12">
          <div
            className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#A3E635]/[0.1] blur-[100px] dark:bg-[#A3E635]/[0.03]"
            aria-hidden="true"
          />

          <div className="relative mx-auto mb-10 max-w-2xl text-center">
            <Badge className="mb-3">
              <Github className="h-3.5 w-3.5" />
              <span>Open Source &amp; Community</span>
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-4xl">
              Built in the open
            </h2>
            <p className="mt-4 text-sm text-[#525252] dark:text-neutral-400 sm:text-base">
              Follow development, read the source, report issues, and contribute language,
              adapter, and documentation improvements on GitHub.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={release.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#A3E635] px-5 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#b5f04b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
              >
                <Github className="h-4 w-4" />
                <span>View on GitHub</span>
              </a>

              <a
                href={release.readmeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 px-4 py-2.5 text-sm font-medium text-[#171717] dark:text-neutral-300 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
              >
                <span>Read the documentation</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#525252] dark:text-neutral-400" />
              </a>
            </div>
          </div>

          <div className="relative grid grid-cols-1 gap-6 border-t border-neutral-200 pt-8 dark:border-neutral-800/80 md:grid-cols-3">
            {contributionTracks.map((track, i) => (
              <div
                key={track.title}
                className="rounded-xl border border-neutral-200 dark:border-neutral-800/70 bg-slate-50 dark:bg-neutral-900/40 p-4"
              >
                <div className="mb-3">{trackIcons[i]}</div>
                <h3 className="mb-1.5 text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
                  {track.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                  {track.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimateIn>
    </Section>
  );
}
