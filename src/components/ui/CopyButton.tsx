"use client";

import { useState } from "react";
import { Check, Copy } from "../icons";

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export function CopyButton({ text, label = "Copy", className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in insecure contexts.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900 px-2.5 py-1 text-xs font-mono text-[#525252] dark:text-neutral-300 transition-colors hover:border-neutral-300 dark:hover:border-neutral-700 hover:text-[#171717] dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${className}`}
      aria-label={copied ? "Copied" : label}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[#4D7C0F] dark:text-[#A3E635]" />
          <span className="text-[#4D7C0F] dark:text-[#A3E635]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
