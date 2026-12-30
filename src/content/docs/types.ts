import type { CodeLanguage } from "@/components/ui/CodeBlock";

export type CalloutVariant = "note" | "tip" | "warning" | "important";

export interface DocHeadingBlock {
  type: "heading";
  level: 2 | 3;
  text: string;
  id?: string;
}

export interface DocParagraphBlock {
  type: "paragraph";
  text: string;
}

export interface DocListBlock {
  type: "list";
  ordered?: boolean;
  items: string[];
}

export interface DocCodeBlock {
  type: "code";
  code: string;
  language?: CodeLanguage;
  filename?: string;
  title?: string;
  showLineNumbers?: boolean;
}

export interface DocTerminalBlock {
  type: "terminal";
  command?: string;
  output: string;
  label?: string;
}

export interface DocCalloutBlock {
  type: "callout";
  variant: CalloutVariant;
  title?: string;
  text: string;
}

export interface DocTableBlock {
  type: "table";
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface DocFlowBlock {
  type: "flow";
  title?: string;
  steps: Array<{
    title: string;
    detail?: string;
  }>;
  note?: string;
}

export type DocBlock =
  | DocHeadingBlock
  | DocParagraphBlock
  | DocListBlock
  | DocCodeBlock
  | DocTerminalBlock
  | DocCalloutBlock
  | DocTableBlock
  | DocFlowBlock;

export interface DocPageDefinition {
  /** Route segment after /docs. Use an empty string for /docs itself. */
  slug: string;
  title: string;
  navTitle?: string;
  description: string;
  lead: string;
  blocks: DocBlock[];
}

export interface DocGroupDefinition {
  id: string;
  title: string;
  pages: DocPageDefinition[];
}
