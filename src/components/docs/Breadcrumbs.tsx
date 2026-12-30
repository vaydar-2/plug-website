import Link from "next/link";
import { ChevronRight } from "../icons";

export function Breadcrumbs({
  slug,
  title,
  groupTitle,
}: {
  slug: string;
  title: string;
  groupTitle: string;
}) {
  const isOverview = slug === "";

  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[#525252] dark:text-neutral-400">
        <li>
          <Link
            href="/"
            className="rounded transition-colors hover:text-[#4D7C0F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:hover:text-[#A3E635] dark:focus-visible:ring-[#A3E635]"
          >
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5 text-neutral-400 dark:text-neutral-600" />
        </li>
        {isOverview ? (
          <li>
            <span aria-current="page" className="font-medium text-[#171717] dark:text-neutral-200">
              Docs
            </span>
          </li>
        ) : (
          <>
            <li>
              <Link
                href="/docs"
                className="rounded transition-colors hover:text-[#4D7C0F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:hover:text-[#A3E635] dark:focus-visible:ring-[#A3E635]"
              >
                Docs
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400 dark:text-neutral-600" />
            </li>
            <li className="hidden sm:block">
              <span>{groupTitle}</span>
            </li>
            <li aria-hidden="true" className="hidden sm:block">
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400 dark:text-neutral-600" />
            </li>
            <li className="min-w-0">
              <span
                aria-current="page"
                className="block truncate font-medium text-[#171717] dark:text-neutral-200"
              >
                {title}
              </span>
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}
