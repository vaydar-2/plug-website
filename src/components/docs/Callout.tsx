import type { CalloutVariant } from "@/content/docs/types";
import { AlertCircle, AlertTriangle, Info, Lightbulb } from "../icons";
import { MarkdownText } from "./MarkdownText";

const CALLOUT_STYLES: Record<
  CalloutVariant,
  {
    label: string;
    container: string;
    iconWrap: string;
    title: string;
    Icon: typeof Info;
  }
> = {
  note: {
    label: "Note",
    container:
      "border-neutral-300 bg-neutral-100/80 dark:border-neutral-700 dark:bg-neutral-900/70",
    iconWrap: "text-[#525252] dark:text-neutral-300",
    title: "text-[#171717] dark:text-[#F8FAFC]",
    Icon: Info,
  },
  tip: {
    label: "Tip",
    container:
      "border-[#A3E635]/60 bg-[#A3E635]/10 dark:border-[#A3E635]/30 dark:bg-[#A3E635]/[0.06]",
    iconWrap: "text-[#4D7C0F] dark:text-[#A3E635]",
    title: "text-[#171717] dark:text-[#F8FAFC]",
    Icon: Lightbulb,
  },
  warning: {
    label: "Warning",
    container:
      "border-amber-400/70 bg-amber-50 dark:border-amber-500/40 dark:bg-amber-500/[0.08]",
    iconWrap: "text-amber-700 dark:text-amber-400",
    title: "text-[#171717] dark:text-[#F8FAFC]",
    Icon: AlertTriangle,
  },
  important: {
    label: "Important",
    container:
      "border-[#4D7C0F]/50 bg-[#4D7C0F]/[0.07] dark:border-[#A3E635]/40 dark:bg-[#A3E635]/[0.07]",
    iconWrap: "text-[#4D7C0F] dark:text-[#A3E635]",
    title: "text-[#171717] dark:text-[#F8FAFC]",
    Icon: AlertCircle,
  },
};

export function Callout({
  variant,
  title,
  text,
}: {
  variant: CalloutVariant;
  title?: string;
  text: string;
}) {
  const style = CALLOUT_STYLES[variant];
  const heading = title ?? style.label;
  const Icon = style.Icon;

  return (
    <aside
      className={`my-6 flex gap-3 rounded-lg border-l-4 border-y border-r px-4 py-4 sm:gap-4 sm:px-5 ${style.container}`}
      aria-label={`${style.label}: ${heading}`}
    >
      <span className={`mt-0.5 shrink-0 ${style.iconWrap}`} aria-hidden="true">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 space-y-1.5 text-sm leading-relaxed text-[#3f3f46] dark:text-neutral-300">
        <p className={`font-heading text-sm font-semibold ${style.title}`}>
          <span className="sr-only">{style.label}: </span>
          {heading}
        </p>
        <p>
          <MarkdownText text={text} />
        </p>
      </div>
    </aside>
  );
}
