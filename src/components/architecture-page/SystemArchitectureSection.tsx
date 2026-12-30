import { Layers, ShieldCheck, RefreshCw, GitPullRequest } from "../icons";
import { AnimateIn } from "../AnimateIn";
import { Section } from "../ui/Section";
import { PageSectionHeader } from "./PageSectionHeader";
import { SystemDiagram } from "./SystemDiagram";

const invariants = [
  {
    icon: ShieldCheck,
    title: "Shared validation",
    text: "QueryValidation and SchemaValidation sit in the core runtime package and are called by every adapter before backend work runs.",
  },
  {
    icon: GitPullRequest,
    title: "Structured results",
    text: "Adapters return QueryResult with count, rows, and aggregateValue. The runtime — not the adapter — prints query rows and aggregate output.",
  },
  {
    icon: RefreshCw,
    title: "Guaranteed cleanup",
    text: "Runtime.execute() closes the active connection in a finally block. Connecting again also closes the previous connection first.",
  },
];

export function SystemArchitectureSection() {
  return (
    <Section
      id="system"
      className="architecture-section"
      containerClassName="max-w-6xl"
    >
      <AnimateIn>
        <PageSectionHeader
          index="01"
          eyebrow="High-level system architecture"
          title="One pipeline, four clear boundaries"
          description="A .plug script moves through a small front end, a backend-neutral runtime, a plan dispatcher, and a narrow adapter contract. Select any node in the map to inspect its inputs, outputs, source classes, and boundary."
          icon={<Layers className="h-3.5 w-3.5" aria-hidden="true" />}
        />
      </AnimateIn>

      <AnimateIn delay={60}>
        <SystemDiagram />
      </AnimateIn>

      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
        {invariants.map((item, index) => {
          const Icon = item.icon;

          return (
            <AnimateIn key={item.title} delay={100 + index * 60} className="min-w-0">
              <div className="flex h-full items-start gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950/60">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#A3E635]/20 text-[#4D7C0F] dark:bg-[#A3E635]/10 dark:text-[#A3E635]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                    {item.text}
                  </p>
                </div>
              </div>
            </AnimateIn>
          );
        })}
      </div>
    </Section>
  );
}
