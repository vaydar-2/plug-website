import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Search } from "@/components/icons";
import { PageSectionHeader } from "@/components/architecture-page/PageSectionHeader";
import { ExamplesHero } from "@/components/examples/ExamplesHero";
import { ExamplesPageNav } from "@/components/examples/ExamplesPageNav";
import { ExampleExplorer } from "@/components/examples/ExampleExplorer";
import { GettingStartedSection } from "@/components/examples/GettingStartedSection";
import { CrudSection } from "@/components/examples/CrudSection";
import { AdaptersSection } from "@/components/examples/AdaptersSection";
import { CompareSection } from "@/components/examples/CompareSection";
import { ErrorsSection } from "@/components/examples/ErrorsSection";
import { CompleteProgramsSection } from "@/components/examples/CompleteProgramsSection";
import { ExamplesCta } from "@/components/examples/ExamplesCta";
import { cookbookExamples, exampleCategoryOrder } from "@/data/examples";

const title = "Examples — Plug";
const description =
  "Source-verified Plug examples: first queries, CRUD, joins, aggregates, typed DDL, error messages, complete programs, and the mock, PostgreSQL, and MongoDB adapters.";
const path = "/examples";

export const metadata: Metadata = {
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

export default function ExamplesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#171717] dark:bg-[#171717] dark:text-[#F8FAFC]">
      <a
        href="#examples-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[80] focus:rounded-lg focus:bg-[#171717] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
      >
        Skip to main content
      </a>

      <Navbar />
      <ExamplesPageNav />

      <main id="examples-main" tabIndex={-1} className="flex-1 focus:outline-none">
        <ExamplesHero />

        <section
          id="explorer"
          className="examples-section border-b border-neutral-200 bg-[#F8FAFC] py-14 dark:border-neutral-800 dark:bg-[#171717] sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <PageSectionHeader
              index="01"
              eyebrow="Example explorer"
              title="Find an example by task, adapter, or operation"
              description="Search across titles, descriptions, adapters, operations, and categories. Pick a result to inspect the complete script, captured output or server requirement, notes, and links into the documentation."
              icon={<Search className="h-3.5 w-3.5" aria-hidden="true" />}
            />
            <ExampleExplorer
              examples={cookbookExamples}
              categories={exampleCategoryOrder}
            />
          </div>
        </section>

        <GettingStartedSection />
        <CrudSection />
        <AdaptersSection />
        <CompareSection />
        <ErrorsSection />
        <CompleteProgramsSection />
        <ExamplesCta />
      </main>

      <Footer />
    </div>
  );
}
