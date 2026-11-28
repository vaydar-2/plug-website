import { Layers } from "./icons";
import { AnimateIn } from "./AnimateIn";

export function Architecture() {
  const layers = [
    {
      step: "01",
      badge: "Lexer & Parser",
      title: "AST with Accurate Line Numbers",
      description:
        "The Lexer and Parser parse .plug statements into an AST. Lexer and parser errors report exact line numbers (e.g. 'line 3: Expected a value').",
      code: ".plug file → Lexer → Parser → AST",
    },
    {
      step: "02",
      badge: "Query Planner",
      title: "ExecutionPlan Generation",
      description:
        "The QueryPlanner compiles chained statements into an ExecutionPlan—a single unit of work (READ, INSERT, UPDATE, DELETE with conditions and payloads; or a SchemaPlan for DDL).",
      code: "AST → Runtime → Query → QueryPlanner → ExecutionPlan",
    },
    {
      step: "03",
      badge: "Adapter Contract",
      title: "DatabaseAdapter & Registry",
      description:
        "DatabaseAdapter is the backend contract: connect, execute(plan) → QueryResult, executeSchema(plan), and close. Adapters return structured results and never print directly.",
      code: "public interface DatabaseAdapter {\n  QueryResult execute(ExecutionPlan plan);\n  QueryResult executeSchema(SchemaPlan plan);\n}",
    },
    {
      step: "04",
      badge: "Driver Execution",
      title: "PostgreSQL & MongoDB Drivers",
      description:
        "PostgresQueryCompiler translates plans to parameterized SQL with ? bindings over JDBC. MongoQueryCompiler translates plans to BSON find(), $lookup, and $match/$group pipelines.",
      code: "Postgres: SELECT * FROM t WHERE c = ?\nMongoDB:  db.collection.aggregate([...])",
    },
  ];

  return (
    <section id="architecture" className="py-20 md:py-28 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/70 dark:bg-[#141414]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimateIn>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 text-xs font-mono font-medium text-[#4D7C0F] dark:text-[#A3E635] bg-[#A3E635]/20 dark:bg-[#A3E635]/10 border border-[#65A30D]/30 dark:border-[#A3E635]/20 rounded mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Architecture & Pipeline</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC]">
              From Script to Execution Plan
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#525252] dark:text-neutral-400">
              How Plug compiles chained script statements into native backend queries through a clean, decoupled execution pipeline.
            </p>
          </div>
        </AnimateIn>

        {/* Visual Pipeline Flow Diagram */}
        <AnimateIn delay={60}>
          <div className="plug-3d-stage mb-14 p-6 sm:p-8 bg-white dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-xs dark:shadow-none">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#525252] dark:text-neutral-400 mb-6 text-center">
              Plug Compilation & Execution Pipeline
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              {/* Stage 1 */}
              <div className="plug-3d-card p-4 bg-slate-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-center relative group">
                <span className="text-[10px] font-mono text-[#525252] dark:text-neutral-500 uppercase block mb-1">Source Code</span>
                <h4 className="text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">.plug File</h4>
                <p className="text-xs text-[#525252] dark:text-neutral-400 mt-1">Lexer & Parser</p>
              </div>

              {/* Stage 2 */}
              <div className="plug-3d-card p-4 bg-slate-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-center relative group">
                <span className="text-[10px] font-mono text-[#4D7C0F] dark:text-[#A3E635] uppercase block mb-1">Query Planner</span>
                <h4 className="text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">ExecutionPlan</h4>
                <p className="text-xs text-[#525252] dark:text-neutral-400 mt-1">READ / WRITE / DDL</p>
              </div>

              {/* Stage 3 */}
              <div className="plug-3d-card p-4 bg-[#A3E635]/10 dark:bg-neutral-950 border border-[#65A30D]/50 dark:border-[#A3E635]/40 rounded-lg text-center relative group shadow-sm shadow-[#A3E635]/10 dark:shadow-[#A3E635]/5 md:-translate-y-0.5">
                <span className="text-[10px] font-mono text-[#4D7C0F] dark:text-[#A3E635] uppercase block mb-1">Adapter Layer</span>
                <h4 className="text-sm font-semibold text-[#4D7C0F] dark:text-[#A3E635]">DatabaseAdapter</h4>
                <p className="text-xs text-[#525252] dark:text-neutral-300 mt-1">execute(plan) Contract</p>
              </div>

              {/* Stage 4 */}
              <div className="plug-3d-card p-4 bg-slate-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-center relative group">
                <span className="text-[10px] font-mono text-[#525252] dark:text-neutral-500 uppercase block mb-1">Storage Drivers</span>
                <h4 className="text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">Target Database</h4>
                <p className="text-xs text-[#525252] dark:text-neutral-400 mt-1">PostgreSQL & MongoDB</p>
              </div>
            </div>
          </div>
        </AnimateIn>

        {/* Detailed Breakdown Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {layers.map((layer, idx) => (
            <AnimateIn key={layer.step} delay={idx * 75}>
              <div className="h-full p-6 bg-white dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-xl hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors flex flex-col justify-between shadow-xs dark:shadow-none">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#4D7C0F] dark:text-[#A3E635] font-semibold">{layer.step}</span>
                    <span className="text-[11px] font-mono text-[#525252] dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-2 py-0.5 rounded">
                      {layer.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#171717] dark:text-[#F8FAFC] mb-2">{layer.title}</h3>
                  <p className="text-xs sm:text-sm text-[#525252] dark:text-neutral-400 leading-relaxed mb-4">{layer.description}</p>
                </div>
                <div className="p-3 bg-slate-100 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800/80 rounded font-mono text-xs text-[#171717] dark:text-neutral-300 overflow-x-auto whitespace-pre">
                  {layer.code}
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
