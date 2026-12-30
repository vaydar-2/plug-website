import type { DocBlock } from "@/content/docs/types";
import { ArrowRight } from "../icons";
import { CodeBlock } from "../ui/CodeBlock";
import { Callout } from "./Callout";
import { DocumentationTable } from "./DocumentationTable";
import { MarkdownText } from "./MarkdownText";
import { TerminalBlock } from "./TerminalBlock";

function FlowDiagram({
  title,
  steps,
  note,
}: {
  title?: string;
  steps: Array<{ title: string; detail?: string }>;
  note?: string;
}) {
  return (
    <figure className="my-6 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-[#141414] sm:p-5">
      {title && (
        <figcaption className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252] dark:text-neutral-400">
          {title}
        </figcaption>
      )}
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={`${step.title}-${index}`}
            className="relative rounded-lg border border-neutral-200 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-900/70"
          >
            <span className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
              Step {String(index + 1).padStart(2, "0")}
            </span>
            <p className="font-heading text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
              {step.title}
            </p>
            {step.detail && (
              <p className="mt-1.5 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                <MarkdownText text={step.detail} />
              </p>
            )}
            {index < steps.length - 1 && (
              <span
                className="absolute -right-2.5 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white p-0.5 text-[#4D7C0F] dark:border-neutral-700 dark:bg-[#171717] dark:text-[#A3E635] lg:flex"
                aria-hidden="true"
              >
                <ArrowRight className="h-3 w-3" />
              </span>
            )}
          </li>
        ))}
      </ol>
      {note && (
        <p className="mt-4 border-t border-neutral-200 pt-3 text-sm leading-relaxed text-[#525252] dark:border-neutral-800 dark:text-neutral-400">
          <MarkdownText text={note} />
        </p>
      )}
    </figure>
  );
}

function HeadingBlock({
  level,
  id,
  text,
}: {
  level: 2 | 3;
  id?: string;
  text: string;
}) {
  if (level === 2) {
    return (
      <h2
        id={id}
        tabIndex={-1}
        className="group mt-10 scroll-mt-24 rounded-sm border-b border-neutral-200 pb-2 font-heading text-2xl font-semibold tracking-tight text-[#171717] first:mt-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8FAFC] dark:border-neutral-800 dark:text-[#F8FAFC] dark:focus-visible:ring-[#A3E635] dark:focus-visible:ring-offset-[#171717]"
      >
        {text}
        {id && (
          <a
            href={`#${id}`}
            aria-label={`Link to section: ${text}`}
            className="ml-2 align-middle font-mono text-base font-normal text-neutral-400 opacity-0 transition-opacity hover:text-[#4D7C0F] focus:outline-none focus-visible:rounded focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-[#4D7C0F] group-hover:opacity-100 dark:text-neutral-600 dark:hover:text-[#A3E635] dark:focus-visible:ring-[#A3E635]"
          >
            <span aria-hidden="true">#</span>
          </a>
        )}
      </h2>
    );
  }

  return (
    <h3
      id={id}
      tabIndex={-1}
      className="group mt-8 scroll-mt-24 rounded-sm font-heading text-lg font-semibold tracking-tight text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F8FAFC] dark:text-[#F8FAFC] dark:focus-visible:ring-[#A3E635] dark:focus-visible:ring-offset-[#171717]"
    >
      {text}
      {id && (
        <a
          href={`#${id}`}
          aria-label={`Link to section: ${text}`}
          className="ml-2 align-middle font-mono text-sm font-normal text-neutral-400 opacity-0 transition-opacity hover:text-[#4D7C0F] focus:outline-none focus-visible:rounded focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-[#4D7C0F] group-hover:opacity-100 dark:text-neutral-600 dark:hover:text-[#A3E635] dark:focus-visible:ring-[#A3E635]"
        >
          <span aria-hidden="true">#</span>
        </a>
      )}
    </h3>
  );
}

export function DocBlocks({ blocks }: { blocks: DocBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <HeadingBlock
                key={index}
                level={block.level}
                id={block.id}
                text={block.text}
              />
            );

          case "paragraph":
            return (
              <p
                key={index}
                className="my-4 text-[15px] leading-7 text-[#3f3f46] dark:text-neutral-300"
              >
                <MarkdownText text={block.text} />
              </p>
            );

          case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
              <ListTag
                key={index}
                className={`my-4 space-y-2 pl-5 text-[15px] leading-7 text-[#3f3f46] marker:text-[#4D7C0F] dark:text-neutral-300 dark:marker:text-[#A3E635] ${
                  block.ordered ? "list-decimal" : "list-disc"
                }`}
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="pl-1">
                    <MarkdownText text={item} />
                  </li>
                ))}
              </ListTag>
            );
          }

          case "code":
            return (
              <CodeBlock
                key={index}
                code={block.code}
                language={block.language}
                filename={block.filename}
                label={block.title}
                showLineNumbers={block.showLineNumbers ?? true}
                className="my-6"
              />
            );

          case "terminal":
            return (
              <TerminalBlock
                key={index}
                command={block.command}
                output={block.output}
                label={block.label}
              />
            );

          case "callout":
            return (
              <Callout
                key={index}
                variant={block.variant}
                title={block.title}
                text={block.text}
              />
            );

          case "table":
            return (
              <DocumentationTable
                key={index}
                headers={block.headers}
                rows={block.rows}
                caption={block.caption}
              />
            );

          case "flow":
            return (
              <FlowDiagram
                key={index}
                title={block.title}
                steps={block.steps}
                note={block.note}
              />
            );

          default:
            return null;
        }
      })}
    </>
  );
}
