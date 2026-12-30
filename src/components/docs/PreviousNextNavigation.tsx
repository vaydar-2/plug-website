import Link from "next/link";
import { ArrowRight } from "../icons";

interface NavLink {
  title: string;
  href: string;
}

export function PreviousNextNavigation({
  previous,
  next,
}: {
  previous?: NavLink;
  next?: NavLink;
}) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Documentation pagination"
      className="mt-12 grid gap-3 border-t border-neutral-200 pt-6 dark:border-neutral-800 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          href={previous.href}
          className="group flex min-w-0 flex-col rounded-lg border border-neutral-200 bg-white p-4 transition-colors hover:border-[#4D7C0F]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-[#141414] dark:hover:border-[#A3E635]/50 dark:focus-visible:ring-[#A3E635]"
        >
          <span className="mb-1 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-neutral-400">
            <ArrowRight className="h-3.5 w-3.5 rotate-180" aria-hidden="true" />
            Previous
          </span>
          <span className="truncate font-heading text-sm font-semibold text-[#171717] group-hover:text-[#4D7C0F] dark:text-[#F8FAFC] dark:group-hover:text-[#A3E635]">
            {previous.title}
          </span>
        </Link>
      ) : (
        <span className="hidden sm:block" aria-hidden="true" />
      )}

      {next && (
        <Link
          href={next.href}
          className="group flex min-w-0 flex-col rounded-lg border border-neutral-200 bg-white p-4 text-left transition-colors hover:border-[#4D7C0F]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-[#141414] dark:hover:border-[#A3E635]/50 dark:focus-visible:ring-[#A3E635] sm:items-end sm:text-right"
        >
          <span className="mb-1 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-neutral-400">
            Next
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="max-w-full truncate font-heading text-sm font-semibold text-[#171717] group-hover:text-[#4D7C0F] dark:text-[#F8FAFC] dark:group-hover:text-[#A3E635]">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
