import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/Badge";

interface ResourcePageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function ResourcePageShell({
  eyebrow,
  title,
  description,
  children,
}: ResourcePageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#171717] dark:bg-[#171717] dark:text-[#F8FAFC]">
      <a
        href="#resource-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[80] focus:rounded-lg focus:bg-[#171717] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="resource-main" tabIndex={-1} className="flex-1 focus:outline-none">
        <section className="border-b border-neutral-200 bg-[#F8FAFC] py-16 dark:border-neutral-800 dark:bg-[#171717] sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Badge className="mb-4">{eyebrow}</Badge>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-lg">
              {description}
            </p>
            <div className="mt-10">{children}</div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
