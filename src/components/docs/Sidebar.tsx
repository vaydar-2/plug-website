"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Search } from "../icons";
import { useDocsUI } from "./DocsUIProvider";

export interface SidebarPageLink {
  slug: string;
  title: string;
  href: string;
}

export interface SidebarGroupLink {
  id: string;
  title: string;
  pages: SidebarPageLink[];
}

export function Sidebar({
  groups,
  version,
  onNavigate,
}: {
  groups: SidebarGroupLink[];
  version: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { openSearch } = useDocsUI();
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.map((group) => [group.id, true]))
  );

  const toggleGroup = (id: string) => {
    setOpenGroups((current) => ({ ...current, [id]: !current[id] }));
  };

  const handleSearch = () => {
    onNavigate?.();
    openSearch();
  };

  return (
    <nav aria-label="Documentation navigation" className="flex flex-col gap-5">
      <button
        type="button"
        onClick={handleSearch}
        className="flex w-full items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-left text-sm text-[#525252] transition-colors hover:border-neutral-300 hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-neutral-200 dark:focus-visible:ring-[#A3E635]"
        aria-label="Search documentation (Ctrl+K)"
      >
        <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="flex-1 truncate">Search docs...</span>
        <kbd className="hidden shrink-0 rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[10px] text-[#525252] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400 sm:inline-block">
          Ctrl K
        </kbd>
      </button>

      <div className="space-y-4">
        {groups.map((group) => {
          const isOpen = openGroups[group.id] ?? true;
          const listId = `docs-group-${group.id}`;

          return (
            <div key={group.id}>
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                aria-expanded={isOpen}
                aria-controls={listId}
                className="flex w-full items-center justify-between gap-2 rounded px-1 py-1.5 text-left font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] transition-colors hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-neutral-400 dark:hover:text-neutral-200 dark:focus-visible:ring-[#A3E635]"
              >
                <span>{group.title}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                    isOpen ? "rotate-0" : "-rotate-90"
                  }`}
                  aria-hidden="true"
                />
              </button>

              <ul id={listId} className="mt-1 space-y-0.5" hidden={!isOpen}>
                {group.pages.map((page) => {
                  const isActive = normalizedPath === page.href;

                  return (
                    <li key={page.slug || "overview"}>
                      <Link
                        href={page.href}
                        onClick={onNavigate}
                        aria-current={isActive ? "page" : undefined}
                        className={`relative flex items-center rounded-md py-1.5 pl-3 pr-2 text-[13px] leading-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                          isActive
                            ? "bg-[#A3E635]/15 font-semibold text-[#171717] before:absolute before:left-0 before:top-1.5 before:h-[calc(100%-0.75rem)] before:w-0.5 before:rounded-full before:bg-[#4D7C0F] dark:bg-[#A3E635]/10 dark:text-[#F8FAFC] dark:before:bg-[#A3E635]"
                            : "text-[#525252] hover:bg-neutral-100 hover:text-[#171717] dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-200"
                        }`}
                      >
                        {page.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[#525252] dark:text-neutral-400">
          Docs version
        </p>
        <p className="mt-1 inline-flex items-center gap-2 rounded border border-neutral-200 bg-white px-2 py-1 font-mono text-[11px] text-[#525252] dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#65A30D] dark:bg-[#A3E635]"
            aria-hidden="true"
          />
          {version}
        </p>
      </div>
    </nav>
  );
}
