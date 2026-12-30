import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArchitectureHero } from "@/components/architecture-page/ArchitectureHero";
import { ArchitecturePageNav } from "@/components/architecture-page/ArchitecturePageNav";
import { SystemArchitectureSection } from "@/components/architecture-page/SystemArchitectureSection";
import { LifecycleSection } from "@/components/architecture-page/LifecycleSection";
import { RuntimeSection } from "@/components/architecture-page/RuntimeSection";
import { AdapterArchitectureSection } from "@/components/architecture-page/AdapterArchitectureSection";
import { ConnectivitySection } from "@/components/architecture-page/ConnectivitySection";
import { ExtensibilitySection } from "@/components/architecture-page/ExtensibilitySection";
import { TechStackSection } from "@/components/architecture-page/TechStackSection";
import { ArchitectureCta } from "@/components/architecture-page/ArchitectureCta";

const title = "Architecture — Plug";
const description =
  "A source-verified tour of Plug's architecture: CLI, lexer, parser, runtime, planner, DatabaseAdapter contract, named database connectivity, extensibility, and the Java 17 technology stack.";
const path = "/architecture";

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

export default function ArchitecturePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#171717] dark:bg-[#171717] dark:text-[#F8FAFC]">
      <a
        href="#architecture-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[80] focus:rounded-lg focus:bg-[#171717] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
      >
        Skip to main content
      </a>

      <Navbar />
      <ArchitecturePageNav />

      <main id="architecture-main" tabIndex={-1} className="flex-1 focus:outline-none">
        <ArchitectureHero />
        <SystemArchitectureSection />
        <LifecycleSection />
        <RuntimeSection />
        <AdapterArchitectureSection />
        <ConnectivitySection />
        <ExtensibilitySection />
        <TechStackSection />
        <ArchitectureCta />
      </main>

      <Footer />
    </div>
  );
}
