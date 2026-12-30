"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Info } from "../icons";
import { MarkdownText } from "../docs/MarkdownText";
import {
  architectureGroupMeta,
  architectureNodes,
  type ArchitectureNode,
  type ArchitectureNodeGroup,
} from "@/content/architecture";

const groupOrder: ArchitectureNodeGroup[] = [
  "frontend",
  "core",
  "boundary",
  "adapters",
];

const nodeById = new Map(architectureNodes.map((node) => [node.id, node]));

function nodeLabel(id: string): string {
  return nodeById.get(id)?.label ?? id;
}

function NodeButton({
  node,
  selected,
  onSelect,
}: {
  node: ArchitectureNode;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const firstClass = node.classes.split(" · ")[0];

  return (
    <button
      type="button"
      onClick={() => onSelect(node.id)}
      aria-pressed={selected}
      aria-controls="system-node-detail"
      aria-label={`${node.title} — ${node.classes}`}
      className={`group flex h-full w-full min-w-0 items-start gap-2.5 rounded-xl border p-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
        selected
          ? "border-[#65A30D] bg-[#A3E635]/10 shadow-sm dark:border-[#A3E635]/60 dark:bg-[#A3E635]/10"
          : "border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950/60 dark:hover:border-neutral-700 dark:hover:bg-neutral-900/70"
      }`}
    >
      <span
        className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-semibold ${
          selected
            ? "bg-[#A3E635] text-[#171717]"
            : "bg-neutral-100 text-[#525252] dark:bg-neutral-900 dark:text-neutral-400"
        }`}
        aria-hidden="true"
      >
        {node.step}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-sm font-semibold leading-snug text-[#171717] dark:text-[#F8FAFC]">
          {node.label}
        </span>
        <span className="mt-1 block break-words font-mono text-[10px] leading-snug text-[#525252] dark:text-neutral-400">
          {firstClass}
        </span>
      </span>
    </button>
  );
}

export function SystemDiagram() {
  const [selectedId, setSelectedId] = useState<string>("runtime");
  const selectedNode = nodeById.get(selectedId) ?? architectureNodes[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
      <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
            Interactive system map
          </p>
          <p className="font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
            Select a node to inspect it
          </p>
        </div>

        {groupOrder.map((group, groupIndex) => {
          const meta = architectureGroupMeta[group];
          const nodes = architectureNodes.filter((node) => node.group === group);
          const isFlow = group === "frontend" || group === "core";

          return (
            <div key={group}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
                  {meta.label}
                </span>
                <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
                  {meta.eyebrow}
                </span>
              </div>

              <ol
                className={
                  isFlow
                    ? "flex flex-col gap-2 sm:flex-row sm:items-stretch"
                    : group === "adapters"
                      ? "grid grid-cols-1 gap-2 sm:grid-cols-3"
                      : "grid grid-cols-1 gap-2"
                }
              >
                {nodes.map((node, nodeIndex) => (
                  <li
                    key={node.id}
                    className={
                      isFlow
                        ? "flex min-w-0 flex-1 flex-col sm:flex-row sm:items-stretch"
                        : "min-w-0"
                    }
                  >
                    <div className={isFlow ? "min-w-0 flex-1" : "h-full"}>
                      <NodeButton
                        node={node}
                        selected={selectedId === node.id}
                        onSelect={setSelectedId}
                      />
                    </div>
                    {isFlow && nodeIndex < nodes.length - 1 && (
                      <span
                        className="mx-auto flex shrink-0 items-center justify-center py-0.5 text-neutral-400 dark:text-neutral-500 sm:px-0.5 sm:py-0"
                        aria-hidden="true"
                      >
                        <ArrowRight className="h-3.5 w-3.5 rotate-90 sm:rotate-0" />
                      </span>
                    )}
                  </li>
                ))}
              </ol>

              {groupIndex < groupOrder.length - 1 && (
                <div
                  className="flex flex-col items-center justify-center py-2.5 text-center"
                  aria-hidden="true"
                >
                  <span className="h-2.5 w-px bg-neutral-300 dark:bg-neutral-700" />
                  <ChevronDown className="h-4 w-4 text-[#4D7C0F] dark:text-[#A3E635]" />
                  {meta.connector && (
                    <span className="mt-0.5 max-w-full break-words px-2 font-mono text-[10px] leading-snug text-neutral-500 dark:text-neutral-500">
                      {meta.connector}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <aside
        id="system-node-detail"
        aria-live="polite"
        className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 lg:sticky lg:top-32 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#4D7C0F] dark:text-[#A3E635]">
            {architectureGroupMeta[selectedNode.group].label}
          </span>
          <span className="font-mono text-[10px] text-neutral-500 dark:text-neutral-500">
            Node {selectedNode.step} / {String(architectureNodes.length).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
          {selectedNode.title}
        </h3>
        <p className="mt-1 break-words font-mono text-[11px] leading-relaxed text-[#525252] dark:text-neutral-400">
          {selectedNode.classes}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
          <MarkdownText text={selectedNode.summary} />
        </p>

        <div className="mt-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
            Source classes
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {selectedNode.source.map((item) => (
              <code
                key={item}
                className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[10px] text-[#171717] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
              >
                {item}
              </code>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/60">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
              Inputs
            </p>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
              {selectedNode.inputs.map((item) => (
                <li key={item}>
                  <MarkdownText text={item} />
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900/60">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
              Outputs
            </p>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
              {selectedNode.outputs.map((item) => (
                <li key={item}>
                  <MarkdownText text={item} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
            Responsibilities
          </p>
          <ul className="mt-2 space-y-2">
            {selectedNode.responsibilities.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
                  aria-hidden="true"
                />
                <span>
                  <MarkdownText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-neutral-200 border-l-2 border-l-[#A3E635] bg-neutral-50 p-3 dark:border-neutral-800 dark:border-l-[#A3E635] dark:bg-neutral-900/60">
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]"
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
            <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#171717] dark:text-neutral-200">
              Boundary:
            </span>
            <MarkdownText text={selectedNode.boundary} />
          </p>
        </div>

        {(selectedNode.upstream.length > 0 || selectedNode.downstream.length > 0) && (
          <div className="mt-5 border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#525252] dark:text-neutral-400">
              Connected nodes
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {selectedNode.upstream.map((id) => (
                <button
                  key={`up-${id}`}
                  type="button"
                  onClick={() => setSelectedId(id)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#525252] transition-colors hover:border-neutral-300 hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
                >
                  <ArrowRight
                    className="h-3.5 w-3.5 rotate-180 text-neutral-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="sr-only">Upstream: </span>
                    {nodeLabel(id)}
                  </span>
                </button>
              ))}
              {selectedNode.downstream.map((id) => (
                <button
                  key={`down-${id}`}
                  type="button"
                  onClick={() => setSelectedId(id)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-[#525252] transition-colors hover:border-neutral-300 hover:text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white dark:focus-visible:ring-[#A3E635]"
                >
                  <span>
                    <span className="sr-only">Downstream: </span>
                    {nodeLabel(id)}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
