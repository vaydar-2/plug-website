import { Play } from "../icons";
import { AnimateIn } from "../AnimateIn";
import { Section } from "../ui/Section";
import { PageSectionHeader } from "./PageSectionHeader";
import { LifecycleExplorer } from "./LifecycleExplorer";

export function LifecycleSection() {
  return (
    <Section
      id="lifecycle"
      tone="muted"
      className="architecture-section"
      containerClassName="max-w-6xl"
    >
      <AnimateIn>
        <PageSectionHeader
          index="02"
          eyebrow="Program execution lifecycle"
          title="What happens during plug run example.plug"
          description="Follow one real script from command-line argument to printed rows. Every step below maps to an actual class and method in the preview runtime; select a step to inspect the code and output at that point."
          icon={<Play className="h-3.5 w-3.5" aria-hidden="true" />}
        />
      </AnimateIn>

      <AnimateIn delay={60}>
        <LifecycleExplorer />
      </AnimateIn>
    </Section>
  );
}
