"use client";

import React, { useMemo } from "react";
import { CopyButton } from "./CopyButton";

interface CodeBlockProps {
  code: string;
  filename?: string;
  className?: string;
  showLineNumbers?: boolean;
}

const TOKEN_PATTERN =
  /(#[^\n]*|\/\/[^\n]*)|("(?:\\.|[^"\\])*")|(\b(?:plug|true|false|null|NOT|AND|OR|EQ|NE|GT|GTE|LT|LTE|IN|CONTAINS|BETWEEN|LIKE|IS|ASC|DESC|INT|DECIMAL|STRING|BOOL|primary_key|required|unique|default|on|driver|host|port|database|username|password|create|table|connect|use|get|where|and|or|sort|limit|join|insert|update|delete|close|count|sum|avg|min|max)\b)|(\b\d+(?:\.\d+)?\b)/g;

function highlightLine(line: string) {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  TOKEN_PATTERN.lastIndex = 0;

  while ((match = TOKEN_PATTERN.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }

    const [token, comment, string, keyword, number] = match;

    if (comment) {
      parts.push(
        <span key={`${match.index}-c`} className="text-neutral-500 italic">
          {token}
        </span>
      );
    } else if (string) {
      parts.push(
        <span key={`${match.index}-s`} className="text-[#4D7C0F] dark:text-[#A3E635]">
          {token}
        </span>
      );
    } else if (keyword) {
      parts.push(
        <span key={`${match.index}-k`} className="font-semibold text-[#171717] dark:text-white">
          {token}
        </span>
      );
    } else if (number) {
      parts.push(
        <span key={`${match.index}-n`} className="text-[#65A30D] dark:text-[#c2f25f]">
          {token}
        </span>
      );
    } else {
      parts.push(token);
    }

    lastIndex = TOKEN_PATTERN.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
}

export function CodeBlock({
  code,
  filename,
  className = "",
  showLineNumbers = true,
}: CodeBlockProps) {
  const lines = useMemo(() => code.split("\n"), [code]);

  return (
    <div
      className={`overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141414] shadow-lg dark:shadow-2xl ${className}`}
    >
      {filename && (
        <div className="flex items-center justify-between gap-3 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/90 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-neutral-300 dark:bg-neutral-700" />
            <span className="ml-1 truncate font-mono text-xs font-semibold text-[#171717] dark:text-neutral-300">
              {filename}
            </span>
          </div>
          <CopyButton text={code} label="Copy" />
        </div>
      )}
      <div className="overflow-x-auto p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed text-[#171717] dark:text-neutral-300">
        <pre className={showLineNumbers ? "grid grid-cols-[auto_1fr] gap-x-4" : ""}>
          {showLineNumbers && (
            <span
              aria-hidden="true"
              className="select-none border-r border-neutral-200 dark:border-neutral-800/80 pr-2 text-right text-neutral-400 dark:text-neutral-600"
            >
              {lines.map((_, i) => (
                <span key={i} className="block">
                  {i + 1}
                </span>
              ))}
            </span>
          )}
          <code className="block min-w-max">
            {lines.map((line, i) => (
              <span key={i} className="block min-h-[1.5em]">
                {line.length > 0 ? highlightLine(line) : " "}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
