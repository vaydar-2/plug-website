import type { ResolvedDocPage } from "@/content/docs";
import { Breadcrumbs } from "./Breadcrumbs";
import { DocBlocks } from "./DocBlocks";
import { MarkdownText } from "./MarkdownText";
import { PreviousNextNavigation } from "./PreviousNextNavigation";

interface NavLink {
  title: string;
  href: string;
}

export function DocArticle({
  page,
  previous,
  next,
}: {
  page: ResolvedDocPage;
  previous?: NavLink;
  next?: NavLink;
}) {
  return (
    <article aria-labelledby="doc-title">
      <Breadcrumbs
        slug={page.slug}
        title={page.title}
        groupTitle={page.groupTitle}
      />

      <header className="mb-8">
        <p className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4D7C0F] dark:text-[#A3E635]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4D7C0F] dark:bg-[#A3E635]" aria-hidden="true" />
          {page.groupTitle}
        </p>
        <h1
          id="doc-title"
          className="scroll-mt-24 font-heading text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-4xl"
        >
          {page.title}
        </h1>
        <p className="mt-4 text-base leading-7 text-[#525252] dark:text-neutral-300">
          <MarkdownText text={page.lead} />
        </p>
      </header>

      <DocBlocks blocks={page.resolvedBlocks} />

      <PreviousNextNavigation previous={previous} next={next} />
    </article>
  );
}
