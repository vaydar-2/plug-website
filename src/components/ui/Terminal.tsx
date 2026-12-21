"use client";

import React from "react";
import { Terminal as TerminalIcon } from "../icons";
import { CopyButton } from "./CopyButton";

interface TerminalProps {
  output: string;
  label?: string;
  copyable?: boolean;
  className?: string;
}

export function Terminal({
  output,
  label = "Terminal output",
  copyable = false,
  className = "",
}: TerminalProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-slate-100 dark:bg-black/90 ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-neutral-200 dark:border-neutral-800 px-4 py-2.5">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#525252] dark:text-neutral-400">
          <TerminalIcon className="h-3.5 w-3.5 text-[#4D7C0F] dark:text-[#A3E635]" />
          <span>{label}</span>
        </div>
        {copyable && <CopyButton text={output} />}
      </div>
      <pre className="overflow-x-auto whitespace-pre p-4 font-mono text-xs leading-relaxed text-neutral-800 dark:text-neutral-300 sm:p-5">
        {output}
      </pre>
    </div>
  );
}
