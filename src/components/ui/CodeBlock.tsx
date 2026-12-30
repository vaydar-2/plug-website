"use client";

import React, { useMemo } from "react";
import { CopyButton } from "./CopyButton";

export type CodeLanguage =
  | "plug"
  | "bash"
  | "shell"
  | "powershell"
  | "text"
  | "json"
  | "sql"
  | "java"
  | "output";

interface CodeBlockProps {
  code: string;
  filename?: string;
  label?: string;
  language?: CodeLanguage | string;
  className?: string;
  showLineNumbers?: boolean;
}

const PLUG_TOKEN_PATTERN =
  /(#[^\n]*|\/\/[^\n]*)|("(?:\\.|[^"\\])*")|(\b(?:plug|true|false|null|NOT|AND|OR|EQ|NE|GT|GTE|LT|LTE|IN|CONTAINS|BETWEEN|LIKE|IS|ASC|DESC|INT|DECIMAL|STRING|BOOL|primary_key|required|unique|default|on|driver|host|port|database|username|password|create|table|connect|use|get|where|and|or|sort|limit|join|insert|update|delete|close|count|sum|avg|min|max)\b)|(\b\d+(?:\.\d+)?\b)/g;

const SHELL_TOKEN_PATTERN =
  /(#[^\n]*)|("(?:\\.|[^"\\])*"|'[^']*')|(\b(?:plug|java|mvn|jpackage|curl|Expand-Archive|Invoke-WebRequest|Rename-Item|cd|Copy-Item|New-Item)\b)|((?:^|\s)--?[a-zA-Z][\w-]*)/g;

type TokenKind = "comment" | "string" | "keyword" | "number" | "flag";

const TOKEN_CLASSES: Record<TokenKind, string> = {
  comment: "text-neutral-500 italic dark:text-neutral-400",
  string: "text-[#4D7C0F] dark:text-[#A3E635]",
  keyword: "font-semibold text-[#171717] dark:text-white",
  number: "text-[#4D7C0F] dark:text-[#c2f25f]",
  flag: "text-[#4D7C0F] dark:text-[#c2f25f]",
};

function highlightWithPattern(line: string, pattern: RegExp, kinds: Array<TokenKind | null>) {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  pattern.lastIndex = 0;

  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }

    const token = match[0];
    let kind: TokenKind | null = null;

    for (let i = 1; i < match.length; i += 1) {
      if (match[i] !== undefined) {
        kind = kinds[i - 1] ?? null;
        break;
      }
    }

    if (kind) {
      parts.push(
        <span key={`${match.index}-${kind}`} className={TOKEN_CLASSES[kind]}>
          {token}
        </span>
      );
    } else {
      parts.push(token);
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
}

function highlightLine(line: string, language: string) {
  const normalized = language.toLowerCase();

  if (normalized === "plug" || normalized === "") {
    return highlightWithPattern(line, PLUG_TOKEN_PATTERN, [
      "comment",
      "string",
      "keyword",
      "number",
    ]);
  }

  if (
    normalized === "bash" ||
    normalized === "sh" ||
    normalized === "shell" ||
    normalized === "powershell" ||
    normalized === "ps1" ||
    normalized === "terminal"
  ) {
    return highlightWithPattern(line, SHELL_TOKEN_PATTERN, [
      "comment",
      "string",
      "keyword",
      "flag",
    ]);
  }

  return line;
}

function languageLabel(language?: string) {
  if (!language) return "Code";
  const labels: Record<string, string> = {
    plug: "Plug",
    bash: "Bash",
    sh: "Shell",
    shell: "Shell",
    powershell: "PowerShell",
    ps1: "PowerShell",
    terminal: "Terminal",
    text: "Text",
    json: "JSON",
    sql: "SQL",
    java: "Java",
    output: "Output",
  };

  return labels[language.toLowerCase()] ?? language;
}

export function CodeBlock({
  code,
  filename,
  label,
  language,
  className = "",
  showLineNumbers = true,
}: CodeBlockProps) {
  const lines = useMemo(() => code.split("\n"), [code]);
  const activeLanguage = language ?? (filename?.endsWith(".plug") ? "plug" : undefined);
  const displayLabel = filename ?? label ?? (activeLanguage ? languageLabel(activeLanguage) : null);
  const hasHeader = Boolean(displayLabel);
  const showLanguageBadge = Boolean(activeLanguage && (filename || label));
  const accessibleLabel = `${displayLabel ?? languageLabel(activeLanguage)} code sample`;

  return (
    <div
      className={`overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414] shadow-lg dark:shadow-2xl ${className}`}
    >
      {hasHeader && (
        <div className="flex items-center justify-between gap-3 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/90 px-4 py-2.5">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="ml-1 truncate font-mono text-xs font-semibold text-[#171717] dark:text-neutral-300">
              {displayLabel}
            </span>
            {showLanguageBadge && activeLanguage && (
              <span className="hidden shrink-0 rounded border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#525252] dark:text-neutral-400 sm:inline-flex">
                {languageLabel(activeLanguage)}
              </span>
            )}
          </div>
          <CopyButton text={code} label="Copy" className="shrink-0" />
        </div>
      )}
      <div
        className="overflow-x-auto p-4 font-mono text-xs leading-6 text-[#171717] dark:text-neutral-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] sm:p-5 sm:text-[13px]"
        role="region"
        aria-label={accessibleLabel}
        tabIndex={0}
      >
        <pre className={showLineNumbers ? "grid grid-cols-[auto_1fr] gap-x-4" : ""}>
          {showLineNumbers && (
            <span
              aria-hidden="true"
              className="select-none border-r border-neutral-200 dark:border-neutral-800/80 pr-2 text-right text-neutral-400 dark:text-neutral-600"
            >
              {lines.map((_, i) => (
                <span key={i} className="block min-h-6">
                  {i + 1}
                </span>
              ))}
            </span>
          )}
          <code className="block min-w-max">
            {lines.map((line, i) => (
              <span key={i} className="block min-h-6">
                {line.length > 0 ? highlightLine(line, activeLanguage ?? "plug") : " "}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
