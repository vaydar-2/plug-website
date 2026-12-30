import Link from "next/link";
import React from "react";
import { ExternalLink } from "../icons";

const INLINE_PATTERN = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/g;

function renderToken(token: string, key: number): React.ReactNode {
  const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);

  if (linkMatch) {
    const [, label, href] = linkMatch;
    const isExternal = /^https?:\/\//.test(href);

    if (isExternal) {
      return (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-baseline gap-1 font-medium text-[#4D7C0F] underline decoration-[#4D7C0F]/40 underline-offset-2 transition-colors hover:decoration-[#4D7C0F] focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:decoration-[#A3E635]/40 dark:hover:decoration-[#A3E635] dark:focus-visible:ring-[#A3E635]"
        >
          {label}
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    }

    return (
      <Link
        key={key}
        href={href}
        className="font-medium text-[#4D7C0F] underline decoration-[#4D7C0F]/40 underline-offset-2 transition-colors hover:decoration-[#4D7C0F] focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:text-[#A3E635] dark:decoration-[#A3E635]/40 dark:hover:decoration-[#A3E635] dark:focus-visible:ring-[#A3E635]"
      >
        {label}
      </Link>
    );
  }

  if (token.startsWith("`") && token.endsWith("`")) {
    return (
      <code
        key={key}
        className="rounded border border-neutral-200 bg-neutral-100 px-1.5 py-0.5 font-mono text-[0.85em] text-[#171717] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
      >
        {token.slice(1, -1)}
      </code>
    );
  }

  if (token.startsWith("**") && token.endsWith("**")) {
    return (
      <strong key={key} className="font-semibold text-[#171717] dark:text-[#F8FAFC]">
        {token.slice(2, -2)}
      </strong>
    );
  }

  return <React.Fragment key={key}>{token}</React.Fragment>;
}

/** Renders the limited inline markdown used in doc content. */
export function MarkdownText({ text }: { text: string }) {
  const parts = text.split(INLINE_PATTERN);

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        if (
          /^\[[^\]]+\]\([^)]+\)$/.test(part) ||
          (part.startsWith("`") && part.endsWith("`")) ||
          (part.startsWith("**") && part.endsWith("**"))
        ) {
          return renderToken(part, index);
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
}
