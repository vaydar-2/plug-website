import React from "react";
import { Boxes, ArrowRight } from "./icons";
import { AnimateIn } from "./AnimateIn";
import {
  PostgresIcon,
  MongoIcon,
  MockMemoryIcon,
  PlugDbIcon,
  RoadmapDbIcon,
} from "./adapter-icons";

interface AdapterInfo {
  name: string;
  driverId: string;
  status: "Implemented" | "Next in Line" | "Roadmap";
  type: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
}

export function Adapters() {
  const adapters: AdapterInfo[] = [
    {
      name: "PostgreSQL",
      driverId: 'driver: "postgres" / "postgresql"',
      status: "Implemented",
      type: "Relational (JDBC)",
      description: "Bundled JDBC driver compiling Plug statements into single parameterized SQL statements with schema caching.",
      features: [
        "Parameterized SQL generation with strict ? binding",
        "Schema introspection via information_schema",
        "Explicit INNER JOIN ... ON execution",
        "DDL support: CREATE TABLE & CREATE DATABASE",
      ],
      icon: <PostgresIcon className="w-7 h-7" />,
    },
    {
      name: "MongoDB",
      driverId: 'driver: "mongo" / "mongodb"',
      status: "Implemented",
      type: "Document (BSON)",
      description: "Bundled MongoDB sync driver translating the identical syntax into BSON queries, $lookup joins, and $match/$group pipelines.",
      features: [
        "Find() reads with server-side sort & limit",
        "Joined reads via pipeline $lookup + $unwind",
        "Aggregates via $match and $group pipelines",
        "CREATE TABLE with strict $jsonSchema validators",
      ],
      icon: <MongoIcon className="w-7 h-7" />,
    },
    {
      name: "Mock In-Memory",
      driverId: 'driver: "mock"',
      status: "Implemented",
      type: "Reference Engine",
      description: "Zero-configuration in-memory adapter bundled with sample collections (users, orders, inventory) for instant local execution.",
      features: [
        "Semantic reference implementation for the grammar",
        "In-memory nested-loop inner joins",
        "Schema and type validation checks",
        "No external server or database required",
      ],
      icon: <MockMemoryIcon className="w-7 h-7" />,
    },
    {
      name: "PlugDB",
      driverId: 'driver: "plugdb"',
      status: "Next in Line",
      type: "Native Engine",
      description: "A custom storage and execution database using Plug as its native query language without driver translation overhead.",
      features: [
        "Native execution of AST and query plans",
        "First-class storage primitives",
        "Status: Next major milestone in the roadmap",
      ],
      icon: <PlugDbIcon className="w-7 h-7" />,
    },
    {
      name: "SQLite",
      driverId: 'driver: "sqlite"',
      status: "Roadmap",
      type: "Embedded Relational",
      description: "Local embedded file-based relational driver planned for lightweight desktop and client workloads.",
      features: [
        "Zero-network local file database",
        "Planned for upcoming adapter milestones",
      ],
      icon: <RoadmapDbIcon className="w-7 h-7" />,
    },
    {
      name: "More Database Categories",
      driverId: "Community & RFCs",
      status: "Roadmap",
      type: "Extensible Ecosystem",
      description: "Pluggable DatabaseAdapter interface allowing new drivers to implement connect, execute(plan), and close.",
      features: [
        "Standardized DatabaseAdapter Java interface",
        "Registered via DatabaseAdapterRegistry",
      ],
      icon: <RoadmapDbIcon className="w-7 h-7" />,
    },
  ];

  return (
    <section id="adapters" className="py-20 md:py-28 border-b border-neutral-200 dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#171717]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimateIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 text-xs font-mono font-medium text-[#4D7C0F] dark:text-[#A3E635] bg-[#A3E635]/20 dark:bg-[#A3E635]/10 border border-[#65A30D]/30 dark:border-[#A3E635]/20 rounded mb-3">
              <Boxes className="w-3.5 h-3.5" />
              <span>Adapter Registry</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
              Supported Database Adapters
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#525252] dark:text-neutral-400">
              Plug decouples your query logic from the storage engine. Drivers register by name and compile common execution plans into native backend protocols.
            </p>
          </div>
        </AnimateIn>

        {/* Adapters Grid */}
        <div className="plug-3d-stage grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {adapters.map((adapter, idx) => {
            const isImplemented = adapter.status === "Implemented";
            const isNext = adapter.status === "Next in Line";

            return (
              <AnimateIn key={adapter.name} delay={idx * 60}>
                <div
                  className={`h-full p-6 rounded-xl border flex flex-col justify-between transition-colors shadow-xs dark:shadow-none ${
                    isImplemented
                      ? "plug-3d-card bg-white dark:bg-neutral-900/60 border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700"
                      : "bg-neutral-50/80 dark:bg-neutral-900/25 border-neutral-200/80 dark:border-neutral-800/60 hover:border-neutral-300 dark:hover:border-neutral-800 opacity-90"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono text-[#525252] dark:text-neutral-400">{adapter.type}</span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                          isImplemented
                            ? "bg-[#A3E635]/20 dark:bg-[#A3E635]/10 text-[#4D7C0F] dark:text-[#A3E635] border-[#65A30D]/30 dark:border-[#A3E635]/30 font-semibold"
                            : isNext
                            ? "bg-amber-100 dark:bg-amber-400/10 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-400/30"
                            : "bg-neutral-100 dark:bg-neutral-800 text-[#525252] dark:text-neutral-400 border-neutral-200 dark:border-neutral-700"
                        }`}
                      >
                        {adapter.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5 mb-2">
                      <div className="w-11 h-11 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950 flex items-center justify-center shrink-0">
                        {adapter.icon}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xl font-bold text-[#171717] dark:text-[#F8FAFC] leading-tight">
                          {adapter.name}
                        </h3>
                        <code className="text-xs font-mono text-[#4D7C0F] dark:text-[#A3E635] block mt-0.5 truncate">
                          {adapter.driverId}
                        </code>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#525252] dark:text-neutral-400 leading-relaxed mt-3 mb-5">
                      {adapter.description}
                    </p>

                    <div className="space-y-1.5 pt-4 border-t border-neutral-200 dark:border-neutral-800/80">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block mb-2">
                        Capabilities
                      </span>
                      {adapter.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#171717] dark:text-neutral-300">
                          <span className="w-1 h-1 rounded-full bg-[#65A30D] dark:bg-[#A3E635] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-800/60">
                    <span className="text-xs font-mono text-[#525252] dark:text-neutral-400">
                      {isImplemented ? (
                        <span className="text-[#525252] dark:text-neutral-300">
                          Pass via: <code className="text-[#4D7C0F] dark:text-[#A3E635]">plug.connect({adapter.driverId.split("/")[0].trim()})</code>
                        </span>
                      ) : (
                        <span className="text-neutral-500 italic">Planned on project roadmap</span>
                      )}
                    </span>
                  </div>
                </div>
              </AnimateIn>
            );
          })}
        </div>

        {/* Note on Adapter Registry */}
        <AnimateIn delay={120}>
          <div className="mt-12 p-6 bg-white dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-800 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs dark:shadow-none">
            <div>
              <h4 className="text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">The DatabaseAdapter Contract</h4>
              <p className="text-xs text-[#525252] dark:text-neutral-400 mt-1">
                Adapters implement <code>connect</code>, <code>execute(plan)</code>, and <code>close</code>. They return structured QueryResult objects and never print to stdout.
              </p>
            </div>
            <a
              href="https://github.com/plug-lang/plug"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-medium text-[#171717] dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 dark:hover:text-white rounded border border-neutral-200 dark:border-neutral-700 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
            >
              <span>Inspect Interface</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
