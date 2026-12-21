import { architectureStages } from "@/data/content";

export function ArchitectureDiagram() {
  return (
    <div className="plug-3d-stage relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-5 shadow-sm sm:p-8">
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(23,23,23,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(23,23,23,0.04)_1px,transparent_1px)] bg-[size:32px_32px] dark:bg-[linear-gradient(to_right,rgba(248,250,252,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(248,250,252,0.035)_1px,transparent_1px)]"
        aria-hidden="true"
      />

      <div className="relative">
        <h3 className="mb-6 text-center font-mono text-xs uppercase tracking-widest text-[#525252] dark:text-neutral-400">
          Compilation &amp; execution pipeline
        </h3>

        <ol className="grid grid-cols-1 gap-3 md:grid-cols-5 md:gap-2">
          {architectureStages.map((stage, index) => (
            <li key={stage.step} className="relative flex md:block">
              <div
                className={`plug-3d-card relative flex h-full w-full flex-col rounded-xl border p-4 ${
                  index === 3
                    ? "border-[#65A30D]/50 dark:border-[#A3E635]/40 bg-[#A3E635]/10 dark:bg-neutral-950"
                    : "border-neutral-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950"
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#4D7C0F] dark:text-[#A3E635]">
                    {stage.step}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    {stage.label}
                  </span>
                </div>
                <h4 className="text-sm font-semibold leading-snug text-[#171717] dark:text-[#F8FAFC]">
                  {stage.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                  {stage.detail}
                </p>
              </div>
              {index < architectureStages.length - 1 && (
                <span
                  aria-hidden="true"
                  className="mx-auto flex items-center justify-center py-1 font-mono text-xs text-[#4D7C0F] dark:text-[#A3E635] md:absolute md:-right-2 md:top-1/2 md:z-10 md:-translate-y-1/2 md:rounded md:bg-white md:p-0.5 md:py-0 md:dark:bg-[#171717]"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
