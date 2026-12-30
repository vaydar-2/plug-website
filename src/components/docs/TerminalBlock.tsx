import { Terminal as TerminalIcon } from "../icons";
import { CopyButton } from "../ui/CopyButton";

export function TerminalBlock({
  command,
  output,
  label = "Terminal",
}: {
  command?: string;
  output: string;
  label?: string;
}) {
  const copyText = [command, output].filter(Boolean).join("\n");

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-neutral-200 bg-slate-100 shadow-sm dark:border-neutral-800 dark:bg-black/90">
      <div className="flex items-center justify-between gap-3 border-b border-neutral-200 px-4 py-2.5 dark:border-neutral-800">
        <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:text-neutral-400">
          <TerminalIcon
            className="h-3.5 w-3.5 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
            aria-hidden="true"
          />
          <span className="truncate normal-case tracking-normal">{label}</span>
        </div>
        <CopyButton text={copyText} label="Copy" />
      </div>
      <div
        className="overflow-x-auto p-4 font-mono text-xs leading-6 text-[#171717] dark:text-neutral-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] sm:text-[13px]"
        role="region"
        aria-label={`${label} terminal block`}
        tabIndex={0}
      >
        <pre className="min-w-max whitespace-pre">
          {command && (
            <span className="block">
              <span className="select-none text-neutral-400 dark:text-neutral-500" aria-hidden="true">
                ${" "}
              </span>
              <span className="font-semibold text-[#171717] dark:text-[#F8FAFC]">{command}</span>
            </span>
          )}
          {output && <code className="block">{output}</code>}
        </pre>
      </div>
    </div>
  );
}
