import { release } from "./release";

export const primaryNavLinks = [
  { name: "Overview", href: "/#overview" },
  { name: "Language", href: "/#language" },
  { name: "Adapters", href: "/#adapters" },
  { name: "Docs", href: "/docs" },
] as const;

export const resourceLinks = [
  { name: "Architecture", href: "/architecture" },
  { name: "Examples", href: "/examples" },
  { name: "Changelog", href: "/changelog" },
  { name: "Contributing", href: "/contributing" },
  { name: "Roadmap", href: "/roadmap" },
] as const;

export const downloadLink = {
  name: "Download",
  href: "/#downloads",
} as const;

export const externalLinks = {
  github: release.repositoryUrl,
  releases: release.releasesUrl,
  readme: release.readmeUrl,
  issues: release.issuesUrl,
} as const;

export interface ShowcaseSnippet {
  id: string;
  filename: string;
  title: string;
  description: string;
  code: string;
  output?: string;
  outputLabel?: string;
  notes: string[];
}

export const showcaseSnippets: ShowcaseSnippet[] = [
  {
    id: "mock",
    filename: "users.plug",
    title: "Query the in-memory mock adapter",
    description:
      "The same chained grammar runs against the bundled mock adapter, PostgreSQL, or MongoDB. Only the driver changes.",
    code: `plug.connect(
    host: "localhost",
    port: 5432,
    database: "mydb",
    username: "victor",
    password: "secret"
);

plug.use("users");

plug.get(name, balance)
    .where(
        (balance, GT, 10000)
        AND
        (country, NE, "Nigeria")
    )
    .sort(balance, DESC)
    .limit(2);`,
    output: `$ plug run examples/test.plug
Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
Records found: 2
{name=Thomas, balance=91000}
{name=James, balance=68000}`,
    outputLabel: "Documented mock output (excerpt)",
    notes: [
      "driver defaults to \"mock\" when omitted",
      "In-memory users, orders, and inventory collections are ready immediately",
      "Lexer and parser errors include line numbers",
    ],
  },
  {
    id: "postgres",
    filename: "postgres.plug",
    title: "PostgreSQL over JDBC",
    description:
      "Select driver \"postgres\" or \"postgresql\". Reads, joins, aggregates, writes, and DDL compile to parameterized SQL over JDBC.",
    code: `plug.connect(
    driver: "postgres",
    host: "localhost",
    port: 5432,
    database: "plugdb",
    username: "postgres",
    password: "your-password"
);

plug.use("users");

plug.get(name, orders.total)
    .join(orders, on: (users.id, EQ, orders.user_id))
    .where((country, EQ, "Ghana"))
    .sort(orders.total, DESC)
    .limit(3);

plug.get().where((country, EQ, "Ghana")).count();
plug.update(balance: 777).where((name, EQ, "Kwame"));`,
    notes: [
      "Values are bound as ? parameters — never interpolated into SQL text",
      "Schema is read from information_schema and cached per session",
      "Tables must already exist for queries; CREATE TABLE and CREATE DATABASE are supported",
    ],
  },
  {
    id: "mongo",
    filename: "mongo.plug",
    title: "MongoDB with BSON pipelines",
    description:
      "Select driver \"mongo\" or \"mongodb\". The same statements compile to find(), $lookup/$unwind joins, and $match/$group aggregates.",
    code: `plug.connect(
    driver: "mongo",
    host: "localhost",
    port: 27017,
    database: "plugdb",
    username: "",
    password: ""
);

plug.create.table("mongo_people") {
    id: INT primary_key,
    name: STRING required,
    email: STRING unique,
    age: INT,
    balance: DECIMAL default 0.0,
    active: BOOL
};

plug.use("mongo_people");
plug.insert(id: 1, name: "Alex", email: "alex@example.com", age: 30, active: true);

plug.get(name, age, balance)
    .where((age, GTE, 30))
    .sort(balance, DESC)
    .limit(1);

plug.get().where((age, GTE, 30)).count();`,
    notes: [
      "MongoDB requires explicit non-null primary keys on INSERT",
      "CREATE DATABASE is rejected — connect to an existing database",
      "Session-declared defaults apply to INSERTs only while that session is open",
    ],
  },
  {
    id: "ddl",
    filename: "create-table.plug",
    title: "Typed DDL and defaults",
    description:
      "Define tables with typed columns and constraints. Defaults and required fields are applied consistently across the mock and PostgreSQL adapters.",
    code: `plug.connect(
    driver: "mock",
    host: "localhost",
    port: 5432,
    database: "mydb",
    username: "victor",
    password: "secret"
);

plug.create.table("products") {
    id: INT primary_key,
    name: STRING required,
    category: STRING unique,
    price: DECIMAL default 9.99,
    active: BOOL default true
};

plug.use("products");
plug.insert(name: "Laptop", category: "electronics", price: 450.0);
plug.insert(name: "Book", category: "media");

plug.get(id, name, price, active).where((price, GTE, 10.0));
plug.get().sum(price);
plug.close();`,
    notes: [
      "Types: INT, DECIMAL, STRING, BOOL",
      "Constraints: primary_key, required, unique, default",
      "DDL cannot be chained with where(), sort(), limit(), or aggregates",
    ],
  },
];

export const whyPlugCards = [
  {
    title: "One grammar, multiple engines",
    problem:
      "Switching between relational SQL and document pipelines usually means rewriting queries and driver glue.",
    solution:
      "Plug keeps the script identical while adapters compile validated plans into native SQL or MongoDB BSON operations.",
  },
  {
    title: "Validation before execution",
    problem:
      "Unknown fields and mismatched types often fail late — or silently map to the wrong thing.",
    solution:
      "Shared QueryValidation checks field existence, types, joins, and conditions before the adapter touches the database.",
  },
  {
    title: "Safe mutations by construction",
    problem:
      "A forgotten WHERE clause in an UPDATE or DELETE can rewrite or wipe an entire table.",
    solution:
      "update() and delete() require at least one where() condition, enforced by the runtime on every adapter.",
  },
  {
    title: "Parameterized backends",
    problem:
      "String-built queries risk injection, while ORMs can obscure the generated SQL or pipeline.",
    solution:
      "PostgreSQL values are bound as ? parameters over JDBC. MongoDB filters are compiled as structured BSON documents.",
  },
];

export interface FeatureGroup {
  title: string;
  eyebrow: string;
  description: string;
  items: string[];
  code: string;
}

export const featureGroups: FeatureGroup[] = [
  {
    title: "Reads & filtering",
    eyebrow: "Query",
    description:
      "Project fields, filter with expression or flat-chained conditions, sort, and limit.",
    items: [
      "Expression logic: AND, OR, NOT with grouping",
      "Flat chains fold strictly left-to-right",
      "Operators: EQ, NE, GT, GTE, LT, LTE, IN, CONTAINS, BETWEEN, LIKE, IS NULL, IS NOT NULL",
      "limit(0) returns an empty result rather than an unbounded query",
    ],
    code: `plug.get(name, balance)
    .where((country, EQ, "Ghana") AND (balance, GTE, 10000))
    .sort(balance, DESC)
    .limit(3);`,
  },
  {
    title: "Joins across collections",
    eyebrow: "Join",
    description:
      "Inner joins use qualified field keys and can chain across multiple collections.",
    items: [
      "Explicit inner-join semantics on every adapter",
      "Dotted field names resolve base-first or by collection qualifier",
      "Multiple sequential joins supported",
      "Ambiguous bare names fail with a clear error",
    ],
    code: `plug.get(name, orders.total)
    .join(orders, on: (users.id, EQ, orders.user_id))
    .where((country, EQ, "Ghana"))
    .sort(orders.total, DESC)
    .limit(3);`,
  },
  {
    title: "Aggregates",
    eyebrow: "Fold",
    description:
      "Terminal aggregate calls fold filtered records into one value with SQL-style null semantics.",
    items: [
      "count(), sum(field), avg(field), min(field), max(field)",
      "WHERE conditions scope the folded inputs",
      "Empty match set: COUNT = 0, other aggregates return null",
      "Aggregates cannot be combined with joins or sort/limit",
    ],
    code: `plug.get().where((country, EQ, "Ghana")).count();
plug.get().sum(balance);
plug.get().avg(balance);
plug.get().min(age);
plug.get().max(balance);`,
  },
  {
    title: "Scoped writes",
    eyebrow: "Mutate",
    description:
      "Insert, update, and delete records through the same execution plan contract as reads.",
    items: [
      "insert() accepts named literal field values",
      "update() and delete() require a where() condition",
      "Payloads and conditions are validated against the collection schema",
      "Affected record counts are reported after execution",
    ],
    code: `plug.insert(name: "Kwame", age: 22, balance: 500, active: true);
plug.update(balance: 777).where((name, EQ, "Kwame"));
plug.delete().where((id, IN, [100, 101]));`,
  },
];

export const architectureStages = [
  {
    step: "01",
    label: "Source",
    title: ".plug script",
    detail: "Chained statements ending in ;",
  },
  {
    step: "02",
    label: "Front end",
    title: "Lexer → Parser",
    detail: "Tokens, AST, and line-numbered errors",
  },
  {
    step: "03",
    label: "Core runtime",
    title: "Runtime → QueryPlanner",
    detail: "Query model, validation, ExecutionPlan / SchemaPlan",
  },
  {
    step: "04",
    label: "Adapter layer",
    title: "DatabaseAdapter",
    detail: "execute(plan), executeSchema(plan), close()",
  },
  {
    step: "05",
    label: "Backend",
    title: "Database",
    detail: "Mock · PostgreSQL (JDBC) · MongoDB (BSON)",
  },
];

export const architectureDetails = [
  {
    badge: "Lexer & Parser",
    title: "AST with accurate line numbers",
    description:
      "The Lexer and Parser turn .plug source into an AST. Lex and parse failures report exact line numbers, such as \"Error: line 3: Expected a value.\"",
    code: ".plug file → Lexer → Parser → AST",
  },
  {
    badge: "Runtime & Planner",
    title: "ExecutionPlan generation",
    description:
      "The Runtime builds a Query and delegates to QueryPlanner, producing a single unit of work: READ, INSERT, UPDATE, or DELETE — or a separate SchemaPlan for DDL.",
    code: "AST → Runtime → Query → QueryPlanner → ExecutionPlan",
  },
  {
    badge: "Adapter contract",
    title: "DatabaseAdapter & Registry",
    description:
      "DatabaseAdapter is the backend contract: connect, execute(plan), executeSchema(plan), and close. Adapters return structured QueryResult objects; result display is handled by the runtime.",
    code: `public interface DatabaseAdapter {
  void connect(ConnectionConfig config);
  QueryResult execute(ExecutionPlan plan);
  QueryResult executeSchema(SchemaPlan plan);
  void close();
}`,
  },
  {
    badge: "Driver execution",
    title: "Shared validation, native compilation",
    description:
      "QueryValidation enforces field existence, types, joins, and condition folding for every backend. PostgreSQL compiles to parameterized SQL; MongoDB compiles to find(), $lookup, and $match/$group pipelines.",
    code: "Postgres: SELECT ... WHERE c = ?  (JDBC)\nMongoDB:  find() / aggregate([$lookup, $match, $group])",
  },
];

export interface AdapterInfo {
  id: string;
  name: string;
  driverId: string;
  status: "Implemented" | "Planned";
  type: string;
  description: string;
  features: string[];
  limitations?: string[];
}

export const adapters: AdapterInfo[] = [
  {
    id: "mock",
    name: "Mock In-Memory",
    driverId: 'driver: "mock"',
    status: "Implemented",
    type: "Reference Engine",
    description:
      "Zero-configuration in-memory adapter with seeded users, orders, and inventory collections. The reference implementation for Plug semantics.",
    features: [
      "Seeded sample data for immediate local execution",
      "In-memory filtering, sorting, limiting, and inner joins",
      "Schema and type validation",
      "CREATE TABLE and CREATE DATABASE supported",
    ],
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    driverId: 'driver: "postgres" / "postgresql"',
    status: "Implemented",
    type: "Relational · JDBC",
    description:
      "Bundled PostgreSQL JDBC driver. Statements compile into parameterized SQL with schema introspection from information_schema.",
    features: [
      "Parameterized SQL with ? bindings",
      "Schema introspection and per-session caching",
      "INNER JOIN, aggregates, and scoped writes",
      "CREATE TABLE and CREATE DATABASE",
    ],
    limitations: [
      "Queried tables must already exist in the database",
    ],
  },
  {
    id: "mongo",
    name: "MongoDB",
    driverId: 'driver: "mongo" / "mongodb"',
    status: "Implemented",
    type: "Document · BSON",
    description:
      "Bundled MongoDB sync driver. The same grammar compiles into BSON filters, $lookup/$unwind joins, and $match/$group aggregates.",
    features: [
      "find() reads with server-side filter, sort, and limit",
      "Joined reads via $lookup + $unwind with null/missing key guards",
      "COUNT/SUM/AVG/MIN/MAX via $match and $group",
      "CREATE TABLE with strict $jsonSchema validators and unique indexes",
    ],
    limitations: [
      "INSERT requires an explicit non-null primary key",
      "CREATE DATABASE is not supported; connect to an existing database",
      "Declared defaults apply only while the declaring session is open",
    ],
  },
  {
    id: "plugdb",
    name: "PlugDB",
    driverId: "Native engine · planned",
    status: "Planned",
    type: "Roadmap",
    description:
      "A custom database using Plug as its native query language, planned as a future milestone.",
    features: [
      "Listed on the project roadmap",
      "Not yet available in the current release",
    ],
  },
  {
    id: "more",
    name: "More Database Categories",
    driverId: "Community & future adapters",
    status: "Planned",
    type: "Extensible Ecosystem",
    description:
      "New backends can implement the DatabaseAdapter interface and register by name through DatabaseAdapterRegistry.",
    features: [
      "Standardized DatabaseAdapter Java interface",
      "Registered via DatabaseAdapterRegistry",
    ],
  },
];

export interface CliCommand {
  id: string;
  cmd: string;
  name: string;
  summary: string;
  details: string[];
  output: string;
}

export const cliCommands: CliCommand[] = [
  {
    id: "run",
    cmd: "plug run examples/test.plug",
    name: "run",
    summary:
      "Execute a .plug script file. Results go to stdout; errors go to stderr with exit code 1.",
    details: [
      "Accepts exactly one script file; quoted paths with spaces are supported",
      "Exit codes: 0 success, 1 file / parse / runtime failure, 2 usage error",
      "Packaged JAR equivalent: java -jar plug.jar run <file.plug>",
    ],
    output: `$ plug run examples/test.plug
Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
Records found: 2
{name=Thomas, balance=91000}
{name=James, balance=68000}`,
  },
  {
    id: "check",
    cmd: "plug check examples/create-table.plug",
    name: "check",
    summary:
      "Validate syntax only — lexing and parsing, including DDL definitions — without opening a database connection.",
    details: [
      "Never connects to a database or validates live schemas",
      "Prints ok: <file> on success",
      "Parse errors report line numbers",
    ],
    output: `$ plug check examples/create-table.plug
ok: examples/create-table.plug

$ plug check invalid.plug
Error: line 3: Expected a value.`,
  },
  {
    id: "help",
    cmd: "plug --help",
    name: "help",
    summary:
      "Print command-line usage information. The interactive REPL is not yet supported.",
    details: [
      "Single entry point for run, check, --version, and --help",
      "Bare <file.plug> invocation runs that script directly",
      "plug repl reports that the interactive REPL is not yet supported",
    ],
    output: `$ plug --help
Plug - a database-agnostic query language.

Usage:
  plug run <file.plug>    Execute a Plug script
  plug check <file.plug>  Validate syntax only (lex + parse; nothing executes)
  plug --version          Show CLI and language versions
  plug --help             Show this help

A bare <file.plug> argument (exactly one file) runs that script directly.

Exit codes: 0 success, 1 script or file failure, 2 usage error.
The interactive REPL is not yet supported.`,
  },
];

export const quickstartSteps = [
  {
    step: "01",
    title: "Install Plug for Windows",
    description:
      "Download the MSI installer for a standard installation, or extract the portable ZIP and run plug.exe directly. Both include a private Java runtime.",
    command: "plug --version",
    note: "The installer adds Plug to your PATH. For the portable bundle, run plug.exe from the extracted folder.",
  },
  {
    step: "02",
    title: "Write a .plug script",
    description:
      "Create test.plug in any text editor. The script below runs against the bundled in-memory mock adapter because it omits driver.",
    command: "notepad test.plug",
    note: "Use the script shown below, or copy it from examples/test.plug in the repository.",
  },
  {
    step: "03",
    title: "Run or syntax-check it",
    description:
      "Execute the script, or verify its syntax with check — which lexes and parses only and never opens a database connection.",
    command: "plug run test.plug",
    note: "Use plug check test.plug to validate syntax without executing.",
  },
];

export const contributionTracks = [
  {
    title: "Language & Runtime",
    description:
      "Work on the lexer, parser, runtime, query planner, validation, and execution model.",
  },
  {
    title: "Database Adapters",
    description:
      "Implement or improve backends behind the DatabaseAdapter contract and DatabaseAdapterRegistry.",
  },
  {
    title: "Examples & Documentation",
    description:
      "Contribute example scripts, clarify behavior, and document adapter-specific semantics and limitations.",
  },
];
