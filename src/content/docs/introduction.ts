import { release } from "@/data/release";
import type { DocPageDefinition } from "./types";

export const overviewDoc: DocPageDefinition = {
  slug: "",
  title: "Overview",
  navTitle: "Overview",
  description:
    "What Plug is, the problem it solves, how its language, runtime, and adapters fit together, and what is implemented in the current preview.",
  lead:
    "Plug is a database-agnostic query language and runtime. You write one `.plug` script, and a pluggable adapter layer runs the same statements against a supported database — the language stays the same, only the connection driver changes.",
  blocks: [
    {
      type: "paragraph",
      text:
        "Plug is implemented in pure Java and targets Java 17+ runtimes. The packaged Windows preview bundles a private Java runtime together with its database drivers, so end users do not need to install Java separately. Scripts are plain `.plug` files with chained statements that end in `;`.",
    },
    {
      type: "heading",
      level: 2,
      text: "What problem does Plug solve?",
    },
    {
      type: "paragraph",
      text:
        "Query logic is usually tied to one database: relational SQL for PostgreSQL, document filters and pipelines for MongoDB, and driver-specific glue around both. Plug keeps the script in one grammar and moves backend mechanics behind adapters. Shared validation checks fields, types, joins, and condition folding before an adapter executes a plan, while each adapter compiles that plan to its native operations.",
    },
    {
      type: "heading",
      level: 2,
      text: "How Plug is organized",
    },
    {
      type: "table",
      headers: ["Layer", "Responsibility"],
      rows: [
        [
          "Language front end",
          "The Lexer and Parser turn `.plug` source into an AST and report lex and parse failures with line numbers.",
        ],
        [
          "Core runtime",
          "`Runtime` executes statements in order, maintains the connection and collection context, validates call shapes, and uses `Query`, `QueryPlanner`, `QueryValidation`, `ExecutionPlan`, `SchemaPlan`, and `ExecutionEngine` to prepare work.",
        ],
        [
          "Adapter contract",
          "`DatabaseAdapter` defines `connect`, `execute(plan)`, `executeSchema(plan)`, and `close`. `DatabaseAdapterRegistry` maps driver names to adapters.",
        ],
        [
          "Built-in adapters",
          "`mock` (in-memory reference engine), `postgres` / `postgresql` (JDBC), and `mongo` / `mongodb` (MongoDB sync driver).",
        ],
      ],
      caption: "Main layers in the current implementation",
    },
    {
      type: "paragraph",
      text:
        "The high-level path is `Plug Program → Plug Runtime → Database Adapter → Database`. The [Architecture](/docs/architecture) page follows that path in detail, including the full source-to-result pipeline and the separate DDL path.",
    },
    {
      type: "heading",
      level: 2,
      text: "Who is this documentation for?",
    },
    {
      type: "list",
      items: [
        "New users who want to install the Windows preview, write a first `.plug` file, and run it against the bundled mock adapter.",
        "Developers evaluating Plug who need to know the exact language syntax, CLI behavior, and supported database capabilities.",
        "Contributors who want to understand how the runtime, shared validation, and adapters fit together.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: `What is implemented in ${release.version}`,
    },
    {
      type: "list",
      items: [
        "`.plug` scripts with ordered call chains, comments, literal values, and field references.",
        "Reads with projections, expression and flat-chained filters, sorting, limits, inner joins, and aggregates.",
        "Scoped writes: `insert`, `update` with a required `where` condition, and `delete` with a required `where` condition.",
        "Foundational DDL: `plug.create.table(...)` and `plug.create.database(...)`, with adapter-specific behavior.",
        "Three registered adapter backends: in-memory `mock`, PostgreSQL over JDBC, and MongoDB over its sync driver.",
        "A CLI with `plug run`, `plug check`, `plug --version`, and `plug --help`.",
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "Preview scope",
      text:
        `This documentation describes ${release.version} (${release.channel}). Published builds are currently available for Windows x64 only. The interactive REPL is not supported. Schema operations such as alter table, indexes, and drop are not implemented, SQLite and other database drivers are not implemented, and PlugDB is a roadmap item, not an available product.`,
    },
    {
      type: "heading",
      level: 2,
      text: "Where to go next",
    },
    {
      type: "paragraph",
      text:
        "Start with [Installation](/docs/getting-started/installation) and [Quick Start](/docs/getting-started/quick-start) to run your first script. For the language itself, read [Program Structure](/docs/language/program-structure) and [Values & Expressions](/docs/language/values-and-expressions). To connect to a real server, see [Database Connections](/docs/database-connections) and the adapter pages for [PostgreSQL](/docs/adapters/postgresql) and [MongoDB](/docs/adapters/mongodb). Release downloads are listed on the [GitHub release page](" + release.releasesUrl + ").",
    },
  ],
};

export const architectureDoc: DocPageDefinition = {
  slug: "architecture",
  title: "Architecture",
  navTitle: "Architecture",
  description:
    "How a .plug program moves from source through the lexer, parser, runtime, planner, and adapter contract to a database.",
  lead:
    "Plug separates query-shaped rules from database mechanics. Every `.plug` program follows the same pipeline from source text to a validated plan, and then the selected adapter executes that plan against its backend.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "High-level architecture",
    },
    {
      type: "flow",
      title: "Plug execution path",
      steps: [
        {
          title: "Plug Program",
          detail: "A `.plug` source file containing chained statements.",
        },
        {
          title: "Plug Runtime",
          detail: "Lexer, Parser, AST, Runtime, shared validation, QueryPlanner, ExecutionEngine, and schema planning.",
        },
        {
          title: "Database Adapter",
          detail: "`DatabaseAdapter` implementation selected by driver name: mock, PostgreSQL, or MongoDB.",
        },
        {
          title: "Database",
          detail: "In-memory reference data, PostgreSQL over JDBC, or MongoDB over the sync driver.",
        },
      ],
      note:
        "At a glance: Plug Program → Plug Runtime → Database Adapter → Database. The runtime never contains PostgreSQL- or MongoDB-specific query logic.",
    },
    {
      type: "heading",
      level: 2,
      text: "End-to-end pipeline",
    },
    {
      type: "paragraph",
      text:
        "Under the top-level flow, source text passes through the following stages. Query statements (reads, writes, and aggregates) and schema statements (DDL) share the front end and runtime context, then branch into their own plan types.",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "**Lexer** tokenizes the source and tracks line numbers. Lex failures report the source line.",
        "**Parser** builds statements, calls, condition expressions, values, and column definitions into an AST. Parse failures also carry line numbers.",
        "**Runtime** executes statements in order, keeps the active connection and selected collection, validates language-level call shapes (for example, `update()` requires a `where()` condition), and builds a `Query` or `TableDefinition`.",
        "**QueryPlanner** turns the query into an `ExecutionPlan` (`READ`, `INSERT`, `UPDATE`, or `DELETE`, optionally with an aggregate) or turns DDL into a `SchemaPlan` (`CREATE_TABLE` or `CREATE_DATABASE`).",
        "**ExecutionEngine** sends the plan to the active adapter: `execute(plan)` for queries and writes, or `executeSchema(plan)` for DDL.",
        "**DatabaseAdapter** validates against its schema where needed, compiles to native operations, executes them against the backend, and returns a structured `QueryResult`.",
        "**Runtime** prints the result: `Records found/inserted/updated/deleted: N`, row maps, or aggregate output such as `COUNT = 20` or `SUM(balance) = 590700`.",
      ],
    },
    {
      type: "callout",
      variant: "note",
      title: "Who prints what",
      text:
        "Query and schema results are returned as `QueryResult` objects; adapters do not print query rows. The runtime handles result and error display. The mock adapter does print a short connection summary when `plug.connect()` uses it, which is why `Mock database connected:` and the host, port, database, and username lines appear in mock runs.",
    },
    {
      type: "heading",
      level: 2,
      text: "The DatabaseAdapter contract",
    },
    {
      type: "code",
      language: "java",
      filename: "DatabaseAdapter.java",
      code: `public interface DatabaseAdapter {

    void connect(ConnectionConfig config);

    QueryResult execute(ExecutionPlan plan);

    default QueryResult executeSchema(SchemaPlan plan) {
        throw new PlugException(
                "Adapter does not support schema operations."
        );
    }

    void close();
}`,
    },
    {
      type: "paragraph",
      text:
        "`connect` opens the backend and probes that it is usable. `execute` handles reads, writes, and aggregates through one plan shape. `executeSchema` is a separate method so DDL is never squeezed into the CRUD plan shape; adapters that cannot express a schema operation must reject it explicitly. `close` releases the backend connection.",
    },
    {
      type: "heading",
      level: 2,
      text: "Shared validation, native execution",
    },
    {
      type: "table",
      headers: ["Component", "What it owns"],
      rows: [
        [
          "Shared core",
          "`QueryValidation` checks field existence, field types, join-key structure, condition folding, and aggregate rules for every backend. `SchemaValidation` checks safe identifiers and typed defaults.",
        ],
        [
          "Mock adapter",
          "Reference implementation of Plug semantics using in-memory collections: filtering, sorting, limiting, nested-loop inner joins, aggregates, writes, and DDL.",
        ],
        [
          "PostgreSQL adapter",
          "`PostgresQueryCompiler` and `PostgresSchemaCompiler` turn validated plans into parameterized SQL. `PostgresDatabaseAdapter` owns JDBC connection mechanics, `information_schema` introspection, per-session schema caching, parameter binding, and result mapping.",
        ],
        [
          "MongoDB adapter",
          "`MongoQueryCompiler` compiles ordinary reads and write filters; `MongoJoinCompiler` / `MongoJoinExecutor` compile joined reads to `$lookup` / `$unwind`; `MongoAggregateCompiler` / `MongoAggregateExecutor` compile aggregates to `$match` and `$group`; `MongoSchemaResolver` resolves schemas; `MongoSchemaCompiler` / `MongoSchemaWriter` execute `CREATE TABLE`; `MongoWriteExecutor` executes writes.",
        ],
      ],
      caption: "Where validation and backend mechanics live",
    },
    {
      type: "heading",
      level: 2,
      text: "Adapter registration",
    },
    {
      type: "paragraph",
      text:
        "`DatabaseAdapterRegistry` maps driver names to adapter factories in a deterministic order. `plug.connect(driver: ...)` selects an adapter from that registry. The registered names in this preview are:",
    },
    {
      type: "table",
      headers: ["Driver name", "Adapter", "Notes"],
      rows: [
        ["`mock`", "Mock in-memory adapter", "Default when `driver` is omitted."],
        ["`postgres`", "PostgreSQL adapter", "JDBC backend."],
        ["`postgresql`", "PostgreSQL adapter", "Spelled-out alias for `postgres`."],
        ["`mongo`", "MongoDB adapter", "MongoDB sync driver backend."],
        ["`mongodb`", "MongoDB adapter", "Spelled-out alias for `mongo`."],
      ],
      caption: "Registered driver names and aliases",
    },
    {
      type: "paragraph",
      text:
        "An unregistered name fails with the list of registered drivers, for example: `Unknown driver: sqlite. Available drivers: mock, postgres, postgresql, mongo, mongodb`. There is no SQLite driver and no PlugDB driver in this release.",
    },
    {
      type: "heading",
      level: 2,
      text: "Source packages",
    },
    {
      type: "code",
      language: "text",
      title: "Java source layout",
      showLineNumbers: false,
      code: `dev.victor.plug
├── lexer/    # Tokenizer and line tracking
├── parser/   # Parser and AST construction
├── ast/      # Program, Statement, Call, Value, ConditionExpression, TableDefinition
├── runtime/  # Runtime, planning, validation, adapters, registry
└── cli/      # Cli, CliMain, Version`,
    },
    {
      type: "paragraph",
      text:
        "The CLI lives in its own package and handles argument dispatch, file reading, and exit codes only. Script handling is delegated to the existing Lexer, Parser, and Runtime.",
    },
  ],
};
