import { Download, Monitor, Package } from "../icons";
import type { ReleaseDownload } from "@/data/release";

interface DownloadCardProps {
  download: ReleaseDownload;
  featured?: boolean;
}

export function DownloadCard({ download, featured = false }: DownloadCardProps) {
  const isInstaller = download.id === "msi";

  return (
    <div
      className={`plug-3d-card flex h-full flex-col rounded-xl border p-6 transition-colors ${
        featured
          ? "border-[#65A30D]/40 dark:border-[#A3E635]/30 bg-white dark:bg-neutral-900/70 shadow-md dark:shadow-none"
          : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50"
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950 text-[#4D7C0F] dark:text-[#A3E635]">
            {isInstaller ? <Monitor className="h-5 w-5" /> : <Package className="h-5 w-5" />}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#171717] dark:text-[#F8FAFC]">
              {download.name}
            </h3>
            <span className="font-mono text-xs text-[#525252] dark:text-neutral-400">
              {download.filename}
            </span>
          </div>
        </div>
        <span className="rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#4D7C0F] dark:text-[#A3E635]">
          {download.format}
        </span>
      </div>

      <p className="mb-4 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
        {download.description}
      </p>

      <ul className="mb-6 space-y-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
        {download.details.map((detail) => (
          <li key={detail} className="flex gap-2.5">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#65A30D] dark:bg-[#A3E635]" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-3">
        <a
          href={download.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[#A3E635] px-4 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#b5f04b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-offset-[#171717]"
        >
          <Download className="h-4 w-4" />
          <span>Download {download.format}</span>
        </a>
        <span className="font-mono text-xs text-[#525252] dark:text-neutral-400">
          {download.size}
        </span>
      </div>
    </div>
  );
}
