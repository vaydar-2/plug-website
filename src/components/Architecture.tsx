import Link from "next/link";
import { ArrowRight, Layers } from "./icons";
import { AnimateIn } from "./AnimateIn";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";
import { ArchitectureDiagram } from "./architecture/ArchitectureDiagram";
import { architectureDetails } from "@/data/content";

export function Architecture() {
  return (
    <Section id="architecture" tone="elevated">
      <AnimateIn>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Badge className="mb-3">
            <Layers className="h-3.5 w-3.5" />
            <span>Architecture &amp; Pipeline</span>
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-4xl">
            From script to execution plan
          </h2>
          <p className="mt-4 text-base text-[#525252] dark:text-neutral-400 sm:text-lg">
            Query-shaped rules live in the shared core. Each adapter owns only the mechanics of
            its database driver.
          </p>
        </div>
      </AnimateIn>

      <AnimateIn delay={60}>
        <ArchitectureDiagram />
      </AnimateIn>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {architectureDetails.map((layer, idx) => (
          <AnimateIn key={layer.badge} delay={idx * 70}>
            <div className="flex h-full flex-col rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950/60 p-6 shadow-xs transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 dark:shadow-none">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold text-[#4D7C0F] dark:text-[#A3E635]">
                  0{idx + 1}
                </span>
                <span className="rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 px-2 py-0.5 font-mono text-[11px] text-[#525252] dark:text-neutral-400">
                  {layer.badge}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[#171717] dark:text-[#F8FAFC]">
                {layer.title}
              </h3>
              <p className="mb-4 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm">
                {layer.description}
              </p>
              <div className="mt-auto overflow-x-auto whitespace-pre rounded-lg border border-neutral-200 dark:border-neutral-800/80 bg-slate-100 dark:bg-neutral-900/90 p-3 font-mono text-xs text-[#171717] dark:text-neutral-300">
                {layer.code}
              </div>
            </div>
          </AnimateIn>
        ))}
      </div>

      <AnimateIn delay={180}>
        <div className="mt-8 flex justify-center">
          <Link
            href="/architecture"
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-neutral-300 hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-neutral-950/60 dark:text-neutral-200 dark:hover:border-neutral-700 dark:hover:bg-neutral-900 dark:focus-visible:ring-[#A3E635]"
          >
            <span>Explore the full architecture</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </AnimateIn>
    </Section>
  );
}
