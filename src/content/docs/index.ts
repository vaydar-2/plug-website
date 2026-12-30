import { release } from "@/data/release";
import { architectureDoc, overviewDoc } from "./introduction";
import { installationDoc, quickStartDoc } from "./getting-started";
import {
  errorsAndExecutionDoc,
  joinsAndAggregatesDoc,
  programStructureDoc,
  readingDataDoc,
  schemaDoc,
  valuesAndExpressionsDoc,
  writingDataDoc,
} from "./language";
import { cliDoc } from "./cli";
import {
  databaseConnectionsDoc,
  mockAdapterDoc,
} from "./database";
import { mongoAdapterDoc, postgresAdapterDoc } from "./adapters";
import type {
  DocBlock,
  DocGroupDefinition,
  DocPageDefinition,
} from "./types";

export const docsVersion = release.version;

export const docGroups: DocGroupDefinition[] = [
  {
    id: "introduction",
    title: "Introduction",
    pages: [overviewDoc, architectureDoc],
  },
  {
    id: "getting-started",
    title: "Getting Started",
    pages: [installationDoc, quickStartDoc],
  },
  {
    id: "language",
    title: "Language Guide",
    pages: [
      programStructureDoc,
      valuesAndExpressionsDoc,
      readingDataDoc,
      joinsAndAggregatesDoc,
      writingDataDoc,
      schemaDoc,
      errorsAndExecutionDoc,
    ],
  },
  {
    id: "database",
    title: "Database",
    pages: [databaseConnectionsDoc],
  },
  {
    id: "adapters",
    title: "Adapters",
    pages: [mockAdapterDoc, postgresAdapterDoc, mongoAdapterDoc],
  },
  {
    id: "cli",
    title: "CLI",
    pages: [cliDoc],
  },
];

/*
 * Version structure for future releases. Today there is a single
 * version and docs URLs stay unversioned (/docs/...). Adding a new
 * release later means adding another entry here and routing it,
 * without restructuring page content or navigation.
 */
export interface DocsVersionDefinition {
  id: string;
  label: string;
  isCurrent: boolean;
  groups: DocGroupDefinition[];
}

export const docsVersions: DocsVersionDefinition[] = [
  {
    id: release.version,
    label: release.version,
    isCurrent: true,
    groups: docGroups,
  },
];

export const currentDocsVersion =
  docsVersions.find((version) => version.isCurrent) ?? docsVersions[0];

export interface DocTocEntry {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ResolvedDocPage extends DocPageDefinition {
  href: string;
  groupId: string;
  groupTitle: string;
  headings: DocTocEntry[];
  /** The page's blocks with generated heading ids filled in. */
  resolvedBlocks: DocBlock[];
}

function baseSlugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function withUniqueId(
  base: string,
  used: Map<string, number>,
  fallback: string
): string {
  const normalized = base || fallback;
  const seen = used.get(normalized) ?? 0;
  used.set(normalized, seen + 1);
  return seen === 0 ? normalized : `${normalized}-${seen + 1}`;
}

function resolvePage(
  page: DocPageDefinition,
  group: DocGroupDefinition
): ResolvedDocPage {
  const used = new Map<string, number>();
  const headings: DocTocEntry[] = [];
  let headingCount = 0;

  const resolvedBlocks = page.blocks.map((block): DocBlock => {
    if (block.type !== "heading") return block;

    const generated = block.id ?? baseSlugify(block.text);
    const id = withUniqueId(
      generated,
      used,
      `section-${(headingCount += 1)}`
    );
    headings.push({ id, text: block.text, level: block.level });
    return { ...block, id };
  });

  return {
    ...page,
    href: docHref(page.slug),
    groupId: group.id,
    groupTitle: group.title,
    headings,
    resolvedBlocks,
  };
}

export function docHref(slug: string): string {
  return slug ? `/docs/${slug}` : "/docs";
}

const groupsWithResolvedPages = currentDocsVersion.groups.map((group) => ({
  ...group,
  pages: group.pages.map((page) => resolvePage(page, group)),
}));

export const navigationGroups = groupsWithResolvedPages.map((group) => ({
  id: group.id,
  title: group.title,
  pages: group.pages.map((page) => ({
    slug: page.slug,
    title: page.navTitle ?? page.title,
    href: page.href,
  })),
}));

export const docsPages: ResolvedDocPage[] = groupsWithResolvedPages.flatMap(
  (group) => group.pages
);

const pageIndex = new Map<string, ResolvedDocPage>();
const pagePosition = new Map<string, number>();

docsPages.forEach((page, index) => {
  pageIndex.set(page.slug, page);
  pagePosition.set(page.slug, index);
});

export function getDocBySlug(slug: string | string[] | undefined): ResolvedDocPage | undefined {
  const key = Array.isArray(slug) ? slug.join("/") : slug ?? "";
  return pageIndex.get(key);
}

export function getDocNavigation(slug: string): {
  previous?: { title: string; href: string };
  next?: { title: string; href: string };
} {
  const index = pagePosition.get(slug);
  if (index === undefined) return {};

  const toLink = (page: ResolvedDocPage) => ({
    title: page.navTitle ?? page.title,
    href: page.href,
  });

  return {
    previous: index > 0 ? toLink(docsPages[index - 1]) : undefined,
    next: index < docsPages.length - 1 ? toLink(docsPages[index + 1]) : undefined,
  };
}

export function getStaticDocParams(): Array<{ slug: string[] }> {
  return docsPages.map((page) => ({
    slug: page.slug ? page.slug.split("/") : [],
  }));
}

/** Strip the limited inline markdown used by doc content to plain text. */
export function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function blockPlainText(block: DocBlock): string {
  switch (block.type) {
    case "paragraph":
    case "callout":
      return stripInlineMarkdown(block.text);
    case "list":
      return block.items.map(stripInlineMarkdown).join(" ");
    case "table":
      return [block.headers, ...block.rows]
        .flat()
        .map(stripInlineMarkdown)
        .join(" ");
    case "heading":
      return stripInlineMarkdown(block.text);
    case "code":
      return block.title ?? block.filename ?? "";
    case "terminal":
      return [block.label, block.command, block.output]
        .filter(Boolean)
        .join(" ");
    case "flow":
      return [
        block.title,
        ...block.steps.map((step) => `${step.title} ${step.detail ?? ""}`),
        block.note,
      ]
        .filter(Boolean)
        .join(" ");
    default:
      return "";
  }
}

export interface SearchDocument {
  id: string;
  pageTitle: string;
  sectionTitle: string;
  groupTitle: string;
  href: string;
  excerpt: string;
  text: string;
}

function truncate(text: string, max = 180): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : max)}…`;
}

export function buildSearchIndex(pages: ResolvedDocPage[]): SearchDocument[] {
  const documents: SearchDocument[] = [];

  for (const page of pages) {
    let currentHeading = { id: "", text: page.title, level: 2 as 2 | 3 };
    let buffer: string[] = [];
    let sectionNumber = 0;

    const flush = () => {
      const body = buffer.join(" ").replace(/\s+/g, " ").trim();
      const isIntro = sectionNumber === 0;
      const sectionTitle = isIntro ? page.title : currentHeading.text;
      const excerpt = truncate(
        isIntro
          ? stripInlineMarkdown(page.lead)
          : body || page.description
      );
      const text = [
        page.title,
        page.description,
        page.lead,
        currentHeading.text,
        body,
      ]
        .filter(Boolean)
        .join(" ");

      documents.push({
        id: `${page.slug || "overview"}#${currentHeading.id || "intro"}`,
        pageTitle: page.title,
        sectionTitle,
        groupTitle: page.groupTitle,
        href: currentHeading.id
          ? `${page.href}#${currentHeading.id}`
          : page.href,
        excerpt,
        text,
      });
      sectionNumber += 1;
      buffer = [];
    };

    buffer.push(stripInlineMarkdown(page.lead));

    for (const block of page.resolvedBlocks) {
      if (block.type === "heading") {
        flush();
        currentHeading = {
          id: block.id ?? "",
          text: block.text,
          level: block.level,
        };
        continue;
      }

      const plain = blockPlainText(block);
      if (plain) buffer.push(plain);
    }

    flush();
  }

  return documents;
}

export const searchIndex: SearchDocument[] = buildSearchIndex(docsPages);
