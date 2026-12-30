import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocumentationLayout } from "@/components/docs/DocumentationLayout";
import { DocArticle } from "@/components/docs/DocArticle";
import {
  docsVersion,
  getDocBySlug,
  getDocNavigation,
  getStaticDocParams,
  navigationGroups,
  searchIndex,
} from "@/content/docs";

export const dynamicParams = false;

export function generateStaticParams() {
  return getStaticDocParams();
}

interface DocsPageProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateMetadata({
  params,
}: DocsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getDocBySlug(slug);

  if (!page) {
    return {};
  }

  const title = `${page.title} — Plug Documentation`;
  const path = page.href;
  const description = page.description;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "article",
      siteName: "Plug",
      locale: "en_US",
      title,
      description,
      url: path,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Plug — Database-Agnostic Query Language & Runtime",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/twitter-image"],
    },
  };
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { slug } = await params;
  const page = getDocBySlug(slug);

  if (!page) {
    notFound();
  }

  const { previous, next } = getDocNavigation(page.slug);

  return (
    <DocumentationLayout
      page={page}
      groups={navigationGroups}
      searchIndex={searchIndex}
      version={docsVersion}
    >
      <DocArticle page={page} previous={previous} next={next} />
    </DocumentationLayout>
  );
}
