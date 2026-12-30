import Link from "next/link";
import type { ReactNode } from "react";
import type { ResolvedDocPage, SearchDocument } from "@/content/docs";
import { release } from "@/data/release";
import { DocsHeader } from "./DocsHeader";
import { DocsUIProvider } from "./DocsUIProvider";
import { MobileNavigation } from "./MobileNavigation";
import { SearchDialog } from "./SearchDialog";
import { Sidebar, type SidebarGroupLink } from "./Sidebar";
import { TableOfContents } from "./TableOfContents";

function DocsFooter({ version }: { version: string }) {
  return (
    <footer className="border-t border-neutral-200 bg-slate-100 text-xs text-[#525252] dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-400">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-heading text-sm font-semibold text-[#171717] dark:text-neutral-200">
            Plug Documentation
          </p>
          <p className="mt-1 font-mono text-[11px]">
            {version} · {release.channel}
          </p>
        </div>
        <nav aria-label="Documentation footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link
                href="/"
                className="rounded transition-colors hover:text-[#4D7C0F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:hover:text-[#A3E635] dark:focus-visible:ring-[#A3E635]"
              >
                Plug website
              </Link>
            </li>
            <li>
              <Link
                href="/#downloads"
                className="rounded transition-colors hover:text-[#4D7C0F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:hover:text-[#A3E635] dark:focus-visible:ring-[#A3E635]"
              >
                Downloads
              </Link>
            </li>
            <li>
              <a
                href={release.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded transition-colors hover:text-[#4D7C0F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:hover:text-[#A3E635] dark:focus-visible:ring-[#A3E635]"
              >
                GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={release.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded transition-colors hover:text-[#4D7C0F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:hover:text-[#A3E635] dark:focus-visible:ring-[#A3E635]"
              >
                Releases
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={release.issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded transition-colors hover:text-[#4D7C0F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:hover:text-[#A3E635] dark:focus-visible:ring-[#A3E635]"
              >
                Issues
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export function DocumentationLayout({
  page,
  groups,
  searchIndex,
  version,
  children,
}: {
  page: ResolvedDocPage;
  groups: SidebarGroupLink[];
  searchIndex: SearchDocument[];
  version: string;
  children: ReactNode;
}) {
  return (
    <DocsUIProvider>
      <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#171717] dark:bg-[#171717] dark:text-[#F8FAFC]">
        <a
          href="#docs-main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[80] focus:rounded-lg focus:bg-[#171717] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
        >
          Skip to main content
        </a>

        <DocsHeader version={version} />
        <MobileNavigation groups={groups} version={version} />

        <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-start">
          <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-neutral-200 px-4 py-6 dark:border-neutral-800 lg:block">
            <Sidebar groups={groups} version={version} />
          </aside>

          <div className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10">
            <div className="mx-auto flex max-w-5xl items-start gap-10">
              <main
                id="docs-main"
                tabIndex={-1}
                className="min-w-0 flex-1 focus:outline-none"
              >
                {children}
              </main>

              {page.headings.length > 0 && (
                <aside className="sticky top-24 hidden max-h-[calc(100vh-7rem)] w-52 shrink-0 overflow-y-auto pb-8 pr-1 xl:block">
                  <TableOfContents
                    key={page.slug}
                    headings={page.headings}
                    pageSlug={page.slug}
                  />
                </aside>
              )}
            </div>
          </div>
        </div>

        <SearchDialog documents={searchIndex} />
        <DocsFooter version={version} />
      </div>
    </DocsUIProvider>
  );
}
