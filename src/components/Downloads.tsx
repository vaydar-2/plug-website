import { Download, ExternalLink, Github } from "./icons";
import { AnimateIn } from "./AnimateIn";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";
import { DownloadCard } from "./downloads/DownloadCard";
import { release } from "@/data/release";

export function Downloads() {
  return (
    <Section id="downloads">
      <AnimateIn>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Badge className="mb-3">
            <Download className="h-3.5 w-3.5" />
            <span>Downloads</span>
          </Badge>
          <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
            <h2 className="text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-4xl">
              Get Plug for Windows
            </h2>
            <Badge tone="warning">{release.version}</Badge>
          </div>
          <p className="mt-4 text-base text-[#525252] dark:text-neutral-400 sm:text-lg">
            {release.platformsNote}
          </p>
        </div>
      </AnimateIn>

      <div className="plug-3d-stage grid grid-cols-1 gap-6 md:grid-cols-2">
        {release.downloads.map((download, idx) => (
          <AnimateIn key={download.id} delay={idx * 80}>
            <DownloadCard download={download} featured={idx === 0} />
          </AnimateIn>
        ))}
      </div>

      <AnimateIn delay={120}>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30 p-5 text-center shadow-xs dark:shadow-none sm:flex-row sm:text-left">
          <div>
            <p className="text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
              Preview release · {release.channel}
            </p>
            <p className="mt-1 text-xs text-[#525252] dark:text-neutral-400">
              This is a preview build of Plug {release.version}. Source, release notes, and
              issue tracking live on GitHub.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={release.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2 font-mono text-xs font-medium text-[#171717] dark:text-neutral-200 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-700 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
            >
              <span>GitHub Releases</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={release.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2 font-mono text-xs font-medium text-[#171717] dark:text-neutral-200 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-700 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub Repository</span>
            </a>
          </div>
        </div>
      </AnimateIn>
    </Section>
  );
}
