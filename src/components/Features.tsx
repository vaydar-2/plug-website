import { Zap } from "./icons";
import { AnimateIn } from "./AnimateIn";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";
import { CodeBlock } from "./ui/CodeBlock";
import { featureGroups } from "@/data/content";

export function Features() {
  return (
    <Section tone="muted">
      <AnimateIn>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <Badge className="mb-3">
            <Zap className="h-3.5 w-3.5" />
            <span>Language Capabilities</span>
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-4xl">
            A focused query language, implemented end to end
          </h2>
          <p className="mt-4 text-base text-[#525252] dark:text-neutral-400 sm:text-lg">
            Reads, joins, aggregates, scoped writes, and foundational DDL share one validation
            model across every adapter.
          </p>
        </div>
      </AnimateIn>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {featureGroups.map((group, idx) => (
          <AnimateIn key={group.title} delay={idx * 60}>
            <div className="flex h-full flex-col rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-5 sm:p-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-[#171717] dark:text-[#F8FAFC]">
                  {group.title}
                </h3>
                <Badge tone="neutral">{group.eyebrow}</Badge>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
                {group.description}
              </p>
              <ul className="mb-5 space-y-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#65A30D] dark:bg-[#A3E635]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <CodeBlock code={group.code} showLineNumbers={false} />
              </div>
            </div>
          </AnimateIn>
        ))}
      </div>
    </Section>
  );
}
