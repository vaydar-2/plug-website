import { MarkdownText } from "./MarkdownText";

export function DocumentationTable({
  headers,
  rows,
  caption,
}: {
  headers: string[];
  rows: string[][];
  caption?: string;
}) {
  return (
    <div className="my-6">
      <div
        className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
        role="region"
        aria-label={caption ? `Table: ${caption}` : "Documentation table"}
        tabIndex={0}
      >
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          {caption && (
            <caption className="border-b border-neutral-200 bg-neutral-50 px-4 py-2.5 text-left font-mono text-[11px] uppercase tracking-wider text-[#525252] dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-400">
              {caption}
            </caption>
          )}
          <thead className="bg-neutral-100/80 dark:bg-neutral-900/80">
            <tr>
              {headers.map((header, index) => (
                <th
                  key={index}
                  scope="col"
                  className="border-b border-neutral-200 px-4 py-2.5 font-heading text-xs font-semibold uppercase tracking-wide text-[#171717] dark:border-neutral-800 dark:text-neutral-200"
                >
                  {header ? <MarkdownText text={header} /> : <span className="sr-only">Column {index + 1}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-neutral-200 last:border-b-0 even:bg-neutral-50/60 dark:border-neutral-800 dark:even:bg-neutral-900/30"
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="px-4 py-3 align-top leading-relaxed text-[#3f3f46] dark:text-neutral-300"
                  >
                    <MarkdownText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
