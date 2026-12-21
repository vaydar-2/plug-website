import { Check, X, ShieldCheck } from "./icons";
import { AnimateIn } from "./AnimateIn";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";
import { whyPlugCards } from "@/data/content";

export function ProblemSolution() {
  return (
    <Section id="language">
      <AnimateIn>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <Badge tone="neutral" className="mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Why Plug</span>
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-4xl">
            A query language designed around adapters
          </h2>
          <p className="mt-4 text-base text-[#525252] dark:text-neutral-400 sm:text-lg">
            Plug keeps the query grammar stable while pushing database-specific details into
            validated, isolated adapter implementations.
          </p>
        </div>
      </AnimateIn>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {whyPlugCards.map((item, idx) => (
          <AnimateIn key={item.title} delay={idx * 70}>
            <div className="plug-3d-card flex h-full flex-col rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700">
              <h3 className="mb-4 block font-mono text-xs font-semibold uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
                {item.title}
              </h3>

              <div className="mb-4 flex items-start gap-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 p-3.5">
                <div className="mt-0.5 rounded bg-neutral-200 dark:bg-neutral-800 p-1 text-[#525252] dark:text-neutral-400">
                  <X className="h-3.5 w-3.5" />
                </div>
                <p className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                  {item.problem}
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-[#65A30D]/30 dark:border-[#A3E635]/25 bg-[#A3E635]/15 dark:bg-[#A3E635]/[0.06] p-3.5">
                <div className="mt-0.5 rounded bg-[#A3E635]/30 dark:bg-[#A3E635]/20 p-1 text-[#4D7C0F] dark:text-[#A3E635]">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <p className="text-xs leading-relaxed text-[#171717] dark:text-neutral-300">
                  {item.solution}
                </p>
              </div>
            </div>
          </AnimateIn>
        ))}
      </div>
    </Section>
  );
}
