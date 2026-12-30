export interface ArchitectureSectionLink {
  id: string;
  label: string;
}

export const architectureSectionLinks: ArchitectureSectionLink[] = [
  { id: "system", label: "System" },
  { id: "lifecycle", label: "Lifecycle" },
  { id: "runtime", label: "Runtime" },
  { id: "adapter-architecture", label: "Adapters" },
  { id: "connectivity", label: "Connectivity" },
  { id: "extensibility", label: "Extensibility" },
  { id: "stack", label: "Tech stack" },
];

export type ArchitectureNodeGroup =
  | "frontend"
  | "core"
  | "boundary"
  | "adapters";

export interface ArchitectureNode {
  id: string;
  group: ArchitectureNodeGroup;
  step: string;
  label: string;
  title: string;
  classes: string;
  summary: string;
  source: string[];
  inputs: string[];
  outputs: string[];
  responsibilities: string[];
  upstream: string[];
  downstream: string[];
  boundary: string;
}

export const architectureGroupMeta: Record<
  ArchitectureNodeGroup,
  { label: string; eyebrow: string; connector?: string }
> = {
  frontend: {
    label: "CLI & front end",
    eyebrow: "Source in",
    connector: "Program AST",
  },
  core: {
    label: "Core runtime",
    eyebrow: "Shared, backend-neutral",
    connector: "execute(plan) / executeSchema(plan)",
  },
  boundary: {
    label: "Adapter contract",
    eyebrow: "Backend boundary",
    connector: "driver name → factory",
  },
  adapters: {
    label: "Built-in adapters",
    eyebrow: "Selected at connect time",
  },
};

export const architectureNodes: ArchitectureNode[] = [
  {
    id: "cli",
    group: "frontend",
    step: "01",
    label: "CLI",
    title: "CLI entry",
    classes: "Cli · CliMain · Version",
    summary:
      "The user-facing entry point. It dispatches commands, reads the `.plug` file, delegates parsing and execution, and maps failures to process exit codes.",
    source: ["Cli", "CliMain", "Version"],
    inputs: ["Command-line arguments", "Path to one `.plug` file"],
    outputs: ["Source text passed to `parse()`", "Exit code: `0`, `1`, or `2`"],
    responsibilities: [
      "Dispatches `run`, `check`, `--version`, `--help`, and a legacy bare `.plug` path.",
      "Reads the script with `Files.readString(Path.of(target))`.",
      "Owns argument dispatch, file handling, and exit codes only — no script semantics.",
      "Sends results to stdout and failures to stderr; usage errors return `2`.",
    ],
    upstream: [],
    downstream: ["lexer"],
    boundary:
      "`check` stops after parsing: it never opens a connection or validates live schemas. `plug repl` is rejected with exit code `2`.",
  },
  {
    id: "lexer",
    group: "frontend",
    step: "02",
    label: "Lexer",
    title: "Lexer",
    classes: "Lexer · Token · TokenType",
    summary:
      "Scans source characters into a deterministic token stream and tracks line numbers so diagnostics can point back to the script.",
    source: ["Lexer", "Token", "TokenType"],
    inputs: ["`.plug` source text"],
    outputs: ["`List<Token>` ending in an `EOF` token"],
    responsibilities: [
      "Recognizes identifiers, strings, numbers, punctuation, and `AND`, `OR`, `NOT`.",
      "Tracks the source line for each token.",
      "Appends an explicit `EOF` token for the parser.",
    ],
    upstream: ["cli"],
    downstream: ["parser"],
    boundary:
      "No parsing, schema validation, or database access happens in the lexer.",
  },
  {
    id: "parser",
    group: "frontend",
    step: "03",
    label: "Parser",
    title: "Parser & AST",
    classes: "Parser · Program · Statement · Call",
    summary:
      "Builds a `Program` AST from the token stream: statements of chained calls, condition expressions, values, and table definitions.",
    source: [
      "Parser",
      "ast/Program",
      "ast/Statement",
      "ast/Call",
      "ast/Value",
      "ast/ConditionExpression",
      "ast/TableDefinition",
    ],
    inputs: ["`List<Token>`"],
    outputs: ["`Program` AST"],
    responsibilities: [
      "Parses chained `plug` calls, named and positional arguments, and DDL blocks.",
      "Builds statements, calls, values, condition expressions, and table definitions.",
      "Reports parse failures with line numbers.",
    ],
    upstream: ["lexer"],
    downstream: ["runtime"],
    boundary:
      "Syntax only. Field names, value types, and database semantics are checked later.",
  },
  {
    id: "runtime",
    group: "core",
    step: "04",
    label: "Runtime",
    title: "Runtime",
    classes: "Runtime · ConnectionManager · DatabaseContext",
    summary:
      "Executes statements in source order. It owns the active connection, selected collection, language-level call checks, plan creation, result display, and guaranteed cleanup.",
    source: ["Runtime", "ConnectionManager", "DatabaseContext"],
    inputs: ["`Program` AST"],
    outputs: [
      "`Query` or `TableDefinition`",
      "Printed results and status lines",
      "Exceptions for the CLI to map to exit code `1`",
    ],
    responsibilities: [
      "Interprets `connect`, `use`, `close`, `create.table`, `create.database`, reads, writes, and aggregates.",
      "Validates call order and shape — for example, `update()` and `delete()` require a `where()` condition.",
      "Prints `QueryResult` rows, affected-record counts, and aggregate output such as `COUNT = 11`.",
      "Closes the active connection in a `finally` block after every run, even on error.",
    ],
    upstream: ["parser"],
    downstream: ["planner"],
    boundary:
      "No PostgreSQL- or MongoDB-specific query logic lives in the runtime. Adapters do not print query rows.",
  },
  {
    id: "planner",
    group: "core",
    step: "05",
    label: "Planner",
    title: "QueryPlanner & plans",
    classes: "QueryPlanner · ExecutionPlan · SchemaPlan",
    summary:
      "Packages the built query or schema definition into one unit of work for the adapter. It constructs plans; it does not optimize or rewrite them.",
    source: ["QueryPlanner", "ExecutionPlan", "SchemaPlan", "Query"],
    inputs: [
      "`Query` + selected collection",
      "Write data or aggregate choice",
      "Validated `TableDefinition` or database name",
    ],
    outputs: ["`ExecutionPlan`", "`SchemaPlan`"],
    responsibilities: [
      "`ExecutionPlan` carries `READ` / `INSERT` / `UPDATE` / `DELETE`, the query, collection, optional write data, and optional aggregate.",
      "`ExecutionPlan.Aggregate` is one of `NONE`, `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`.",
      "`SchemaPlan` carries `CREATE_TABLE` or `CREATE_DATABASE` separately from the CRUD plan shape.",
    ],
    upstream: ["runtime"],
    downstream: ["engine"],
    boundary:
      "There is no cost model, optimizer, or query rewriting. `plan()` simply constructs a plan from the validated inputs.",
  },
  {
    id: "engine",
    group: "core",
    step: "06",
    label: "Engine",
    title: "ExecutionEngine",
    classes: "ExecutionEngine · DatabaseContext",
    summary:
      "A thin dispatcher that checks for an active connection context and forwards the plan to the active adapter through the `DatabaseAdapter` contract.",
    source: ["ExecutionEngine", "DatabaseContext"],
    inputs: ["`ExecutionPlan` or `SchemaPlan`", "`DatabaseContext`"],
    outputs: ["`QueryResult`"],
    responsibilities: [
      "`execute(plan, context)` calls `context.getAdapter().execute(plan)`.",
      "`executeSchema(plan, context)` calls `context.getAdapter().executeSchema(plan)`.",
      "Fails with `No database connection.` when the context is null.",
    ],
    upstream: ["planner"],
    downstream: ["contract"],
    boundary:
      "No compilation or backend logic; it only guards the context and delegates.",
  },
  {
    id: "contract",
    group: "boundary",
    step: "07",
    label: "Adapter contract",
    title: "DatabaseAdapter & registry",
    classes: "DatabaseAdapter · DatabaseAdapterRegistry",
    summary:
      "The backend boundary. The registry maps driver names to adapter factories; the interface defines `connect`, `execute`, `executeSchema`, and `close`.",
    source: ["DatabaseAdapter", "DatabaseAdapterRegistry", "ConnectionConfig"],
    inputs: ["`ConnectionConfig`", "`ExecutionPlan`", "`SchemaPlan`"],
    outputs: ["`QueryResult`", "Opened or closed backend session"],
    responsibilities: [
      "Resolves `mock`, `postgres` / `postgresql`, and `mongo` / `mongodb` in deterministic `LinkedHashMap` order.",
      "Provides a default `executeSchema(plan)` that rejects unsupported schema operations with a `PlugException`.",
      "Keeps results structured: adapters return `QueryResult` and never print query rows.",
      "Exposes `register(name, Supplier<DatabaseAdapter>)` for Java code to add a name and factory.",
    ],
    upstream: ["engine", "runtime"],
    downstream: ["mock", "postgres", "mongo"],
    boundary:
      "No `ServiceLoader` or dynamic plugin discovery is present in this preview. Registration is a Java API, not a script feature.",
  },
  {
    id: "mock",
    group: "adapters",
    step: "08",
    label: "Mock",
    title: "Mock adapter",
    classes: "MockDatabaseAdapter · MockData",
    summary:
      "The in-memory reference backend and default driver. It runs the full language surface against seeded maps so scripts work with no server.",
    source: ["MockDatabaseAdapter", "MockData", "QueryValidation", "SchemaValidation"],
    inputs: ["`ConnectionConfig` (echoed only)", "`ExecutionPlan` / `SchemaPlan`"],
    outputs: ["`QueryResult` from in-memory collections"],
    responsibilities: [
      "Seeded `users`, `orders`, and `inventory` collections and schemas live in `MockData`.",
      "In-memory filtering, sorting, limiting, nested-loop inner joins, aggregates, and scoped writes.",
      "Supports `CREATE TABLE` by registering a new collection and schema; `CREATE DATABASE` validates the name and succeeds without separate state.",
      "Prints a short connection summary and close notice. Query rows are still printed by the runtime.",
    ],
    upstream: ["contract"],
    downstream: [],
    boundary:
      "In memory only: no persistence, authentication, or separate database state. `required` and `unique` are recorded but not enforced on insert; duplicate explicit `id` values are rejected.",
  },
  {
    id: "postgres",
    group: "adapters",
    step: "09",
    label: "PostgreSQL",
    title: "PostgreSQL adapter",
    classes: "PostgresDatabaseAdapter · PostgresQueryCompiler · PostgresSchemaCompiler",
    summary:
      "A JDBC backend that compiles validated plans to a single parameterized SQL statement at a time, with schema introspection from `information_schema` and per-session caching.",
    source: [
      "PostgresDatabaseAdapter",
      "PostgresQueryCompiler",
      "PostgresSchemaCompiler",
      "QueryValidation",
      "SchemaValidation",
    ],
    inputs: ["`ConnectionConfig`", "`ExecutionPlan` / `SchemaPlan`"],
    outputs: ["`QueryResult` mapped from JDBC result sets"],
    responsibilities: [
      "Opens a JDBC connection constructed internally from `ConnectionConfig` and runs a `SELECT 1` probe.",
      "Reads table columns and types from `information_schema` on first use and caches the schema for the session.",
      "`PostgresQueryCompiler` emits `SELECT`, `INNER JOIN`, aggregate, `INSERT`, `UPDATE`, and `DELETE` statements with `?` bindings; values are never interpolated into SQL text.",
      "`PostgresSchemaCompiler` handles `CREATE TABLE`; `CREATE DATABASE` uses a short-lived administrative connection to the server's `postgres` database.",
    ],
    upstream: ["contract"],
    downstream: [],
    boundary:
      "Tables must already exist or be created earlier in the script. Columns outside the supported type mapping cause the table to be rejected at use time.",
  },
  {
    id: "mongo",
    group: "adapters",
    step: "10",
    label: "MongoDB",
    title: "MongoDB adapter",
    classes: "MongoDatabaseAdapter · MongoQueryCompiler · MongoSchemaResolver",
    summary:
      "A synchronous MongoDB driver backend. Reads use `find()`, joins use `$lookup` / `$unwind`, aggregates use `$match` / `$group`, and schemas are resolved before compiling.",
    source: [
      "MongoDatabaseAdapter",
      "MongoQueryCompiler",
      "MongoJoinCompiler",
      "MongoJoinExecutor",
      "MongoAggregateCompiler",
      "MongoAggregateExecutor",
      "MongoSchemaResolver",
      "MongoSchemaCompiler",
      "MongoSchemaWriter",
      "MongoReadExecutor",
      "MongoWriteExecutor",
      "MongoTypeMapping",
    ],
    inputs: ["`ConnectionConfig`", "`ExecutionPlan` / `SchemaPlan`"],
    outputs: ["`QueryResult` decoded into Plug's value types"],
    responsibilities: [
      "Connects with explicit host and port settings, 3-second timeouts, and a `ping` probe.",
      "`MongoSchemaResolver` resolves a collection schema from a session `TableDefinition`, an existing `$jsonSchema` validator, or a 100-document sample.",
      "Compiles ordinary reads and write filters to BSON, joined reads to `$lookup` / `$unwind` with null/missing key guards, and aggregates to `$match` / `$group`.",
      "`CREATE TABLE` writes a strict `$jsonSchema` validator plus unique indexes.",
    ],
    upstream: ["contract"],
    downstream: [],
    boundary:
      "`CREATE DATABASE` is rejected. `INSERT` requires an explicit non-null primary key. Session-declared defaults apply only while that session is open. BSON values map only when the conversion is lossless.",
  },
];

export interface LifecycleStep {
  id: string;
  step: string;
  title: string;
  actor: string;
  summary: string;
  input: string;
  output: string;
  details: string[];
  snippet: string;
  snippetTitle: string;
  snippetLanguage: "bash" | "plug" | "java" | "text";
  terminal?: string;
}

export const lifecycleCommand = "plug run example.plug";

export const lifecycleExample = `# example.plug — driver defaults to "mock"
plug.connect(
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
    .limit(2);`;

export const lifecycleOutput = `$ plug run example.plug
Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
Records found: 2
{name=Thomas, balance=91000}
{name=James, balance=68000}
Mock database connection closed.`;

export const lifecycleSteps: LifecycleStep[] = [
  {
    id: "invoke",
    step: "01",
    title: "Invoke & read the script",
    actor: "Cli",
    summary:
      "The CLI dispatches `run`, validates the argument shape, and reads the script file as a string. Nothing is parsed or executed yet.",
    input: "`plug run example.plug`",
    output: "Source text and target path",
    details: [
      "`run` and `check` accept exactly one file; missing or extra arguments are usage errors that return `2`.",
      "Quoted paths with spaces remain a single argument.",
      "File-read failures are reported to stderr as `Error: ...` and return `1`.",
    ],
    snippet: `private int execute(String target) {
    String source;

    try {
        source = readSource(target);
    } catch (IOException | InvalidPathException e) {
        System.err.println(readFailureMessage(target, e));
        return 1;
    }

    try {
        Program program = parse(source);
        new Runtime().execute(program);
    } catch (Exception e) {
        System.err.println(failureMessage(e));
        return 1;
    }

    return 0;
}`,
    snippetTitle: "Cli.java",
    snippetLanguage: "java",
  },
  {
    id: "lex",
    step: "02",
    title: "Tokenize the source",
    actor: "Lexer",
    summary:
      "`Lexer` scans the characters into a `List<Token>`, recording the source line for each token and ending with EOF.",
    input: "Source text",
    output: "`List<Token>`",
    details: [
      "Recognizes identifiers, strings, numbers, punctuation, and the logical keywords `AND`, `OR`, `NOT`.",
      "Lex failures include the line number reported through `PlugException`.",
    ],
    snippet: `List<Token> tokens = new Lexer(source).tokenize();`,
    snippetTitle: "Cli.parse()",
    snippetLanguage: "java",
  },
  {
    id: "parse",
    step: "03",
    title: "Build the Program AST",
    actor: "Parser",
    summary:
      "`Parser` turns tokens into a `Program`: a list of statements, each with chained calls, arguments, expressions, and any DDL definition.",
    input: "`List<Token>`",
    output: "`Program` AST",
    details: [
      "Builds `Statement`, `Call`, `Value`, `ConditionExpression`, and `TableDefinition` nodes.",
      "A chained statement such as `plug.get(...).where(...).sort(...).limit(2)` becomes ordered `Call` entries inside one `Statement`.",
      "Parse errors carry line numbers, for example `Error: line 3: Expected a value.`.",
    ],
    snippet: `// Cli.execute(String target)
Program program = parse(source);
new Runtime().execute(program);`,
    snippetTitle: "Cli.java",
    snippetLanguage: "java",
  },
  {
    id: "connect",
    step: "04",
    title: "Open the connection",
    actor: "Runtime · ConnectionManager",
    summary:
      "The runtime starts executing statements in order. `plug.connect(...)` validates named arguments, resolves the adapter by `driver`, connects it, and stores a `DatabaseContext`.",
    input: "Connection call with named arguments",
    output: "Active `DatabaseContext`",
    details: [
      "`driver` defaults to `\"mock\"`; `port` defaults to `5432` for every driver. `host`, `database`, `username`, and `password` are required strings.",
      "A second `connect()` closes the previous connection first.",
      "`DatabaseAdapterRegistry.create(driver)` instantiates the adapter, then `adapter.connect(config)` runs.",
      "The runtime prints `Connection successful.`. The mock adapter prints its connection summary before that line.",
    ],
    snippet: `plug.connect(
    host: "localhost",
    port: 5432,
    database: "mydb",
    username: "victor",
    password: "secret"
);`,
    snippetTitle: "example.plug",
    snippetLanguage: "plug",
    terminal: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.`,
  },
  {
    id: "query",
    step: "05",
    title: "Select collection & assemble query",
    actor: "Runtime",
    summary:
      "`plug.use(\"users\")` sets the active collection. The chained `get`, `where`, `sort`, and `limit` calls assemble a `Query` object while checking call order and shape.",
    input: "Selection and chained read calls",
    output: "`Query` object for the active collection",
    details: [
      "`use` prints `Using collection: users`.",
      "`get(name, balance)` sets the projection; `where(...)` stores a condition expression; `sort(balance, DESC)` and `limit(2)` attach ordering and a row cap.",
      "Runtime checks such as `limit() only works with get().` happen here, before any plan reaches an adapter.",
    ],
    snippet: `plug.use("users");

plug.get(name, balance)
    .where(
        (balance, GT, 10000)
        AND
        (country, NE, "Nigeria")
    )
    .sort(balance, DESC)
    .limit(2);`,
    snippetTitle: "example.plug",
    snippetLanguage: "plug",
    terminal: "Using collection: users",
  },
  {
    id: "plan",
    step: "06",
    title: "Create the execution plan",
    actor: "QueryPlanner",
    summary:
      "`QueryPlanner` packages the query, collection, and operation into an `ExecutionPlan`. For DDL, it returns a separate `SchemaPlan` instead.",
    input: "`Query` + collection",
    output: "`ExecutionPlan` (`READ`)",
    details: [
      "Reads carry `Operation.READ` and `Aggregate.NONE`.",
      "Writes reuse the same plan shape with `INSERT`, `UPDATE`, or `DELETE` plus a frozen copy of the write data.",
      "Aggregates carry an `Aggregate` enum value and optional field name.",
      "Planning does not optimize or rewrite the query.",
    ],
    snippet: `ExecutionPlan plan =
        new QueryPlanner().plan(query, "users");`,
    snippetTitle: "QueryPlanner.java",
    snippetLanguage: "java",
  },
  {
    id: "execute",
    step: "07",
    title: "Delegate to the adapter",
    actor: "ExecutionEngine → MockDatabaseAdapter",
    summary:
      "`ExecutionEngine` checks the active context and calls `execute(plan)`. The selected adapter validates against its schema, runs the operation in its native mechanics, and returns a `QueryResult`.",
    input: "`ExecutionPlan` + `DatabaseContext`",
    output: "`QueryResult` with `count = 2` and two rows",
    details: [
      "The mock adapter applies `QueryValidation`, filters the seeded `users` list, sorts by `balance` descending, and limits to two records.",
      "The matching records are Thomas (`balance=91000`) and James (`balance=68000`): both exceed 10000 and are not in Nigeria.",
      "The adapter returns structured rows and does not print them.",
    ],
    snippet: `// ExecutionEngine.execute(plan, context)
return context.getAdapter().execute(plan);

// MockDatabaseAdapter.execute(plan)
switch (plan.getOperation()) {
    case INSERT:
        return insert(plan);
    case UPDATE:
        return update(plan);
    case DELETE:
        return delete(plan);
    case READ:
    default:
        return read(plan);
}`,
    snippetTitle: "ExecutionEngine.java · MockDatabaseAdapter.java",
    snippetLanguage: "java",
  },
  {
    id: "finish",
    step: "08",
    title: "Display results & auto-close",
    actor: "Runtime · ConnectionManager",
    summary:
      "The runtime prints the count and row maps. A `finally` block closes the connection even if execution throws; the CLI returns exit code `0` on success.",
    input: "`QueryResult`",
    output: "stdout, cleanup, exit code `0`",
    details: [
      "Runtime prints `Records found: 2`, then each row map such as `{name=Thomas, balance=91000}`.",
      "`ConnectionManager.close()` delegates to the adapter's `close()`; the mock adapter prints `Mock database connection closed.`.",
      "On failure, the CLI prints `Error: <message>` to stderr and returns `1`, after the runtime's `finally` block has still closed the connection.",
    ],
    snippet: `try {
    for (Statement statement : program.getStatements()) {
        executeStatement(statement);
    }
} finally {
    connectionManager.close();
}`,
    snippetTitle: "Runtime.execute()",
    snippetLanguage: "java",
    terminal: `Records found: 2
{name=Thomas, balance=91000}
{name=James, balance=68000}
Mock database connection closed.`,
  },
];

export interface RuntimeMode {
  id: string;
  label: string;
  title: string;
  summary: string;
  plan: string;
  entry: string;
  checks: string[];
  output: string;
  snippet: string;
  snippetTitle: string;
  snippetLanguage: "plug" | "java";
  terminal: string;
}

export const runtimeModes: RuntimeMode[] = [
  {
    id: "connection",
    label: "Connect & lifecycle",
    title: "Connection and collection state",
    summary:
      "`Runtime` owns a `ConnectionManager` for the duration of one `Program.execute()` call. It keeps the active `DatabaseContext` and selected collection out of the adapters.",
    plan: "No plan — updates `ConnectionManager` / `DatabaseContext`",
    entry: "ConnectionManager.connect() · use() · close()",
    checks: [
      "`connect()` requires named arguments and validates their types.",
      "`use()` requires an open connection and a non-empty collection name.",
      "`close()` is safe when nothing is open; auto-close runs in `finally`.",
    ],
    output:
      "`Connection successful.`, `Using collection: <name>`, plus any adapter connection output.",
    snippet: `plug.connect(host: "localhost", port: 5432,
             database: "mydb", username: "victor", password: "secret");
plug.use("users");
plug.close();`,
    snippetTitle: "lifecycle.plug",
    snippetLanguage: "plug",
    terminal: `Connection successful.
Using collection: users`,
  },
  {
    id: "reads",
    label: "Reads",
    title: "Reads: get / where / and / or / sort / limit",
    summary:
      "Chained read calls assemble a `Query`. Runtime validates their order and shape, then the adapter applies filtering, ordering, and limiting natively.",
    plan: "`ExecutionPlan` · `Operation.READ` · `Aggregate.NONE`",
    entry: "ExecutionEngine.execute(plan, context) → adapter.execute(plan)",
    checks: [
      "`limit()` only works with `get()`, must follow it, and cannot be combined with an aggregate.",
      "Expression `where(...)` and flat `and()` / `or()` chains are stored on the query.",
      "`sort` and `limit` are rejected when no `get()` query exists.",
    ],
    output: "`Records found: N` followed by one `{field=value, ...}` map per row.",
    snippet: `plug.get(name, balance)
    .where((country, EQ, "Ghana"))
    .sort(balance, DESC)
    .limit(2);`,
    snippetTitle: "read.plug",
    snippetLanguage: "plug",
    terminal: `Records found: 2
{name=Thomas, balance=91000}
{name=James, balance=68000}`,
  },
  {
    id: "joins",
    label: "Joins",
    title: "Joins: explicit inner joins",
    summary:
      "`join(collection, on: (...))` records an inner join with a key tuple. Shared validation and each adapter enforce join structure and field resolution.",
    plan: "`ExecutionPlan` · `Operation.READ` with join metadata on the `Query`",
    entry: "Adapter-specific join execution",
    checks: [
      "The joined collection must be a bare collection name.",
      "The `on:` tuple must be a valid equality join condition between qualified fields.",
      "Multiple sequential joins are supported; ambiguous bare field names fail.",
    ],
    output: "`Records found: N` plus the joined row maps.",
    snippet: `plug.get(name, orders.total)
    .join(orders, on: (users.id, EQ, orders.user_id))
    .where((country, EQ, "Ghana"))
    .sort(orders.total, DESC)
    .limit(3);`,
    snippetTitle: "join.plug",
    snippetLanguage: "plug",
    terminal: `Records found: 3`,
  },
  {
    id: "aggregates",
    label: "Aggregates",
    title: "Aggregates: count / sum / avg / min / max",
    summary:
      "Terminal aggregate calls fold filtered records into one value. The `Query` conditions scope the inputs; the plan carries the aggregate kind and optional field.",
    plan: "`ExecutionPlan` · `Aggregate.COUNT | SUM | AVG | MIN | MAX`",
    entry: "ExecutionEngine.execute(plan, context) → adapter.execute(plan)",
    checks: [
      "`where()` must come before an aggregate.",
      "Aggregates cannot be combined with joins, `sort()`, or `limit()`.",
      "Empty match sets follow SQL-style semantics: `COUNT` returns `0`, other aggregates return `null`.",
    ],
    output: "`COUNT = <n>` or `<AGG>(<field>) = <value>`, for example `SUM(balance) = 590700`.",
    snippet: `plug.get().where((country, EQ, "Ghana")).count();
plug.get().sum(balance);`,
    snippetTitle: "aggregate.plug",
    snippetLanguage: "plug",
    terminal: `COUNT = 11
SUM(balance) = 590700`,
  },
  {
    id: "writes",
    label: "Writes",
    title: "Writes: insert / update / delete",
    summary:
      "Writes use the same `ExecutionPlan` shape as reads with an operation tag and a frozen write-data map. The adapter validates the payload and schema before applying it.",
    plan: "`ExecutionPlan` · `Operation.INSERT | UPDATE | DELETE`",
    entry: "ExecutionEngine.execute(plan, context) → adapter.execute(plan)",
    checks: [
      "`insert()` takes named field/value arguments and does not accept `where()` or `and()`.",
      "`update()` and `delete()` require at least one `where()` condition, enforced by the runtime for every adapter.",
      "Write payloads and conditions are validated through shared `QueryValidation`.",
    ],
    output: "`Records inserted: N`, `Records updated: N`, or `Records deleted: N`.",
    snippet: `plug.insert(name: "Kwame", age: 22, balance: 500, active: true);
plug.update(balance: 777).where((name, EQ, "Kwame"));
plug.delete().where((name, EQ, "Kwame"));`,
    snippetTitle: "writes.plug",
    snippetLanguage: "plug",
    terminal: `Records inserted: 1
Records updated: 1
Records deleted: 1`,
  },
  {
    id: "ddl",
    label: "DDL",
    title: "DDL: create.table / create.database",
    summary:
      "Schema statements are validated once by `SchemaValidation`, then wrapped in a `SchemaPlan` and dispatched through the separate `executeSchema` contract method.",
    plan: "`SchemaPlan` · `CREATE_TABLE` or `CREATE_DATABASE`",
    entry: "ExecutionEngine.executeSchema(plan, context) → adapter.executeSchema(plan)",
    checks: [
      "DDL requires a connection but no selected collection.",
      "DDL statements cannot be chained with `where()`, `sort()`, `limit()`, or aggregates.",
      "Adapters that cannot express a schema operation reject it explicitly instead of silently ignoring it.",
    ],
    output: "`Table created: <name>` or `Database created: <name>`.",
    snippet: `plug.create.table("products") {
    id: INT primary_key,
    name: STRING required,
    price: DECIMAL default 9.99
};`,
    snippetTitle: "ddl.plug",
    snippetLanguage: "plug",
    terminal: `Table created: products`,
  },
];

export interface AdapterProfile {
  id: "mock" | "postgres" | "mongo";
  name: string;
  tagline: string;
  transport: string;
  drivers: string[];
  status: string;
  summary: string;
  connectionCode: string;
  connectionFilename: string;
  classes: Array<{ name: string; role: string }>;
  supports: string[];
  limits: string[];
  docsHref: string;
  docsLabel: string;
}

export const adapterProfiles: AdapterProfile[] = [
  {
    id: "mock",
    name: "Mock In-Memory",
    tagline: "Reference engine · default driver",
    transport: "In-memory collections",
    drivers: ["mock"],
    status: "Implemented",
    summary:
      "The reference implementation of Plug semantics. It ships seeded `users`, `orders`, and `inventory` collections and supports the full language surface without a server.",
    connectionCode: `plug.connect(
    host: "localhost",
    port: 5432,
    database: "mydb",
    username: "victor",
    password: "secret"
);`,
    connectionFilename: "mock-connect.plug",
    classes: [
      { name: "MockDatabaseAdapter", role: "Implements DatabaseAdapter; in-memory reads, joins, aggregates, writes, and DDL." },
      { name: "MockData", role: "Holds seeded collections, schemas, and per-collection defaults." },
      { name: "QueryValidation", role: "Shared field, type, join, condition, and aggregate validation." },
      { name: "SchemaValidation", role: "Shared identifier and typed-default validation." },
    ],
    supports: [
      "Reads, filtering, sorting, limiting, and nested-loop inner joins",
      "All five aggregates with SQL-style null and empty-set semantics",
      "Scoped inserts, updates, and deletes",
      "`CREATE TABLE` and `CREATE DATABASE`",
    ],
    limits: [
      "Data lives in memory for one program run; nothing is persisted.",
      "`required` and `unique` are recorded but not enforced on insert; duplicate explicit `id` values are rejected.",
      "`CREATE DATABASE` validates the name but has no separate-database effect.",
      "Connection settings are echoed for inspection only; no authentication or network check.",
    ],
    docsHref: "/docs/adapters/mock",
    docsLabel: "Mock adapter docs",
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    tagline: "Relational backend over JDBC",
    transport: "JDBC · parameterized SQL",
    drivers: ["postgres", "postgresql"],
    status: "Implemented",
    summary:
      "Compiles validated plans into one parameterized SQL statement per execution. Table schemas are introspected from `information_schema` and cached per session.",
    connectionCode: `plug.connect(
    driver: "postgres",
    host: "localhost",
    port: 5432,
    database: "plugdb",
    username: "postgres",
    password: "your-password"
);`,
    connectionFilename: "postgres-connect.plug",
    classes: [
      { name: "PostgresDatabaseAdapter", role: "JDBC connection lifecycle, schema cache, parameter binding, result mapping." },
      { name: "PostgresQueryCompiler", role: "Compiles validated reads, joins, aggregates, and scoped writes into parameterized SQL." },
      { name: "PostgresSchemaCompiler", role: "Compiles `CREATE TABLE` definitions and constraints into SQL DDL." },
      { name: "QueryValidation · SchemaValidation", role: "Shared validation applied before compilation." },
    ],
    supports: [
      "`SELECT` with projection, `WHERE`, `ORDER BY`, and `LIMIT`",
      "Explicit `INNER JOIN ... ON ...` and `COUNT` / `SUM` / `AVG` / `MIN` / `MAX`",
      "Parameterized `INSERT`, `UPDATE`, and `DELETE` with `?` bindings",
      "`CREATE TABLE` and `CREATE DATABASE` (via an admin connection to `postgres`)",
    ],
    limits: [
      "Tables must already exist or be created with `plug.create.table(...)`; no automatic migrations.",
      "Only columns mapping to Plug's integer, decimal, boolean, and text families are supported; other column types fail at use time.",
      "Table and field names must use unquoted lowercase identifier conventions.",
      "There is no SSL, schema, or connection-string parameter in `ConnectionConfig`.",
    ],
    docsHref: "/docs/adapters/postgresql",
    docsLabel: "PostgreSQL adapter docs",
  },
  {
    id: "mongo",
    name: "MongoDB",
    tagline: "Document backend over the sync driver",
    transport: "MongoDB Java sync driver · BSON",
    drivers: ["mongo", "mongodb"],
    status: "Implemented",
    summary:
      "Compiles reads and writes into BSON filters, joined reads into `$lookup` / `$unwind`, and aggregates into `$match` / `$group` pipelines. Schemas are resolved per collection before compiling.",
    connectionCode: `plug.connect(
    driver: "mongo",
    host: "localhost",
    port: 27017,
    database: "plugdb",
    username: "",
    password: ""
);`,
    connectionFilename: "mongo-connect.plug",
    classes: [
      { name: "MongoDatabaseAdapter", role: "Connection lifecycle, schema resolution, and delegation to compilers/executors." },
      { name: "MongoQueryCompiler", role: "Compiles ordinary reads and write filters into BSON; paired with `MongoReadExecutor` and `MongoWriteExecutor`." },
      { name: "MongoJoinCompiler · MongoJoinExecutor", role: "Builds joined reads with `$lookup` / `$unwind` and null/missing-key guards." },
      { name: "MongoAggregateCompiler · MongoAggregateExecutor", role: "Builds `$match` / `$group` aggregate pipelines." },
      { name: "MongoSchemaResolver", role: "Resolves schema from a session TableDefinition, an existing `$jsonSchema` validator, or a 100-document sample." },
      { name: "MongoSchemaCompiler · MongoSchemaWriter", role: "Writes strict `$jsonSchema` validators and unique indexes for `CREATE TABLE`." },
      { name: "MongoTypeMapping", role: "Lossless BSON-to-Plug conversion rules shared by schema resolution and document decoding." },
    ],
    supports: [
      "`find()` reads with server-side filter, sort, and limit",
      "Joined reads via `$lookup` / `$unwind`",
      "`COUNT`, `SUM`, `AVG`, `MIN`, `MAX` via `$match` / `$group`",
      "Scoped inserts, updates, deletes, and `CREATE TABLE` with `$jsonSchema` + unique indexes",
    ],
    limits: [
      "`CREATE DATABASE` is rejected; connect to an existing database.",
      "`INSERT` requires an explicit non-null primary key.",
      "Declared defaults apply only while the declaring session is open.",
      "BSON values that cannot be converted losslessly are omitted during inference or fail at decode time.",
      "The default port is still `5432`; pass `port: 27017` explicitly for MongoDB.",
    ],
    docsHref: "/docs/adapters/mongodb",
    docsLabel: "MongoDB adapter docs",
  },
];

export interface ConnectivityDriver {
  id: "mock" | "postgres" | "mongo";
  tabLabel: string;
  name: string;
  drivers: string[];
  transport: string;
  code: string;
  filename: string;
  handshake: string[];
  notes: string[];
  docsHref: string;
  docsLabel: string;
}

export const connectivityDrivers: ConnectivityDriver[] = [
  {
    id: "mock",
    tabLabel: "Mock",
    name: "Mock In-Memory",
    drivers: ["mock"],
    transport: "In-memory · no network",
    code: `# driver omitted → defaults to "mock"
plug.connect(
    host: "localhost",
    port: 5432,
    database: "mydb",
    username: "victor",
    password: "secret"
);`,
    filename: "connect-mock.plug",
    handshake: [
      "Runtime applies the defaults and requires the four named string fields.",
      "The registry creates `MockDatabaseAdapter` and calls `connect(config)`.",
      "The adapter prints the received host, port, database, and username.",
      "Runtime stores the `DatabaseContext` and prints `Connection successful.`.",
    ],
    notes: [
      "No server, port, or credentials are validated by the mock.",
      "The password is not printed.",
      "Connection settings are echoed for inspection only.",
    ],
    docsHref: "/docs/adapters/mock",
    docsLabel: "Mock adapter docs",
  },
  {
    id: "postgres",
    tabLabel: "PostgreSQL",
    name: "PostgreSQL",
    drivers: ["postgres", "postgresql"],
    transport: "JDBC · bundled driver 42.7.3",
    code: `plug.connect(
    driver: "postgres",
    host: "localhost",
    port: 5432,
    database: "plugdb",
    username: "postgres",
    password: "your-password"
);`,
    filename: "connect-postgres.plug",
    handshake: [
      "`PostgresDatabaseAdapter.connect(config)` builds the JDBC connection internally from the six config fields.",
      "It runs a simple `SELECT 1` probe to verify the connection.",
      "On failure it reports `Cannot connect to PostgreSQL database '<database>' at <host>:<port>: <driver message>`.",
      "On later `use()`, it reads table columns from `information_schema` and caches them for the session.",
    ],
    notes: [
      "Connect to an existing PostgreSQL database and server; tables must exist or be created with DDL.",
      "No connection string, SSL mode, or schema parameter is exposed by `ConnectionConfig`.",
      "Schema and table identifiers must follow unquoted lowercase conventions.",
    ],
    docsHref: "/docs/adapters/postgresql",
    docsLabel: "PostgreSQL adapter docs",
  },
  {
    id: "mongo",
    tabLabel: "MongoDB",
    name: "MongoDB",
    drivers: ["mongo", "mongodb"],
    transport: "MongoDB Java sync driver 5.13.0",
    code: `# Port defaults to 5432 for every driver — set 27017 explicitly.
plug.connect(
    driver: "mongo",
    host: "localhost",
    port: 27017,
    database: "plugdb",
    username: "",
    password: ""
);`,
    filename: "connect-mongo.plug",
    handshake: [
      "`MongoDatabaseAdapter.connect(config)` uses explicit host and port settings with 3-second timeouts.",
      "It runs a `ping` probe to confirm the server is reachable.",
      "An empty username means no authentication; a non-blank username builds credentials with the selected database as the auth source.",
      "Schema resolution layers a session `TableDefinition`, an existing `$jsonSchema` validator, and a bounded 100-document sample, strongest first.",
    ],
    notes: [
      "Connect to an existing database; `CREATE DATABASE` is rejected by this adapter.",
      "Pass `port: 27017` explicitly because Plug's default port is `5432` for every driver.",
      "There is no MongoDB URI or connection-string argument; only `host`, `port`, `database`, `username`, and `password` are passed.",
    ],
    docsHref: "/docs/adapters/mongodb",
    docsLabel: "MongoDB adapter docs",
  },
];

export interface StackGroup {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: Array<{ name: string; value: string; note?: string }>;
}

export const stackGroups: StackGroup[] = [
  {
    id: "runtime",
    eyebrow: "Language & runtime",
    title: "Pure Java, targeting Java 17 bytecode",
    description:
      "The lexer, parser, AST, runtime, planner, validation, and adapters are plain Java classes in the `dev.victor.plug` package tree.",
    items: [
      {
        name: "Java release target",
        value: "17",
        note: "`maven-compiler-plugin` 3.13.0 with `<release>17</release>`.",
      },
      {
        name: "Entry points",
        value: "CliMain · Main",
        note: "`CliMain` is the packaged main class; legacy `Main` delegates to the CLI.",
      },
      {
        name: "Core packages",
        value: "lexer · parser · ast · runtime · cli",
        note: "Script handling is delegated from the CLI to the existing language classes.",
      },
    ],
  },
  {
    id: "build",
    eyebrow: "Build & packaging",
    title: "Maven with a shaded runnable JAR",
    description:
      "`mvn package` produces a dependency-bundled executable named `target/plug.jar`, with service metadata preserved for JDBC and SLF4J discovery.",
    items: [
      {
        name: "Build tool",
        value: "Maven",
        note: "Artifact `dev.victor:plug`, final name `plug`.",
      },
      {
        name: "Shade plugin",
        value: "3.6.0",
        note: "Bundles dependencies, keeps `META-INF/services`, and sets `Main-Class` to `dev.victor.plug.cli.CliMain`.",
      },
      {
        name: "Test stack",
        value: "JUnit Jupiter 5.10.2 · Surefire 3.2.5",
        note: "Test-scoped JUnit dependency.",
      },
    ],
  },
  {
    id: "dependencies",
    eyebrow: "Bundled dependencies",
    title: "Drivers and logging inside the JAR",
    description:
      "Scripts need no external classpath for the built-in adapters. The shaded JAR bundles the transport dependencies and logging provider.",
    items: [
      {
        name: "PostgreSQL JDBC",
        value: "42.7.3",
        note: "Compile-scope transport for the `postgres` / `postgresql` adapter.",
      },
      {
        name: "MongoDB Java sync driver",
        value: "5.13.0",
        note: "Compile-scope transport for the `mongo` / `mongodb` adapter.",
      },
      {
        name: "Logback Classic",
        value: "1.5.18",
        note: "SLF4J backend; `logback.xml` defaults to WARN and suppresses MongoDB driver INFO/DEBUG output.",
      },
    ],
  },
  {
    id: "distribution",
    eyebrow: "Distribution",
    title: "Windows preview built with jpackage",
    description:
      "The release ships a Windows x64 app image and MSI installer that each include a private Java runtime, so end users do not need a separate Java installation.",
    items: [
      {
        name: "Packaging workflow",
        value: "JDK 21 `jpackage` · WiX Toolset 3.14.1",
        note: "Documented in the README for the app image and MSI. The compiled bytecode still targets Java 17.",
      },
      {
        name: "Release artifacts",
        value: "Plug-1.0.msi · Plug-Windows-x64.zip",
        note: "Windows x64 preview builds; other platforms are not packaged in this release.",
      },
      {
        name: "Main class in app image",
        value: "dev.victor.plug.cli.CliMain",
        note: "The app image launches `plug.exe` with a console and the private runtime.",
      },
    ],
  },
];

export const sourceLayoutSnippet = `dev.victor.plug
├── lexer/    # Lexer, Token, TokenType, line tracking
├── parser/   # Parser and AST construction
├── ast/      # Program, Statement, Call, Value, ConditionExpression, TableDefinition
├── runtime/  # Runtime, QueryPlanner, validation, ExecutionEngine, adapters, registry
└── cli/      # Cli, CliMain, Version`;

export const adapterContractSnippet = `public interface DatabaseAdapter {

    void connect(ConnectionConfig config);

    QueryResult execute(ExecutionPlan plan);

    default QueryResult executeSchema(SchemaPlan plan) {
        throw new PlugException(
                "Adapter does not support schema operations."
        );
    }

    void close();
}`;

export const registrySnippet = `// Built-in registrations (in insertion order)
ADAPTERS.put("mock", MockDatabaseAdapter::new);
ADAPTERS.put("postgres", PostgresDatabaseAdapter::new);
ADAPTERS.put("postgresql", PostgresDatabaseAdapter::new);
ADAPTERS.put("mongo", MongoDatabaseAdapter::new);
ADAPTERS.put("mongodb", MongoDatabaseAdapter::new);

// Public Java API for adding another name and factory
DatabaseAdapterRegistry.register("my-adapter", MyAdapter::new);`;

export const customAdapterSnippet = `public final class MyAdapter implements DatabaseAdapter {

    @Override
    public void connect(ConnectionConfig config) {
        // Open the backend and verify it is reachable.
    }

    @Override
    public QueryResult execute(ExecutionPlan plan) {
        // Validate through shared helpers, compile, run, and
        // return rows/counts — never print query rows here.
        return new QueryResult(count, rows);
    }

    @Override
    public QueryResult executeSchema(SchemaPlan plan) {
        // Optional: override to support CREATE_TABLE or
        // CREATE_DATABASE. Otherwise the default method rejects it.
    }

    @Override
    public void close() {
        // Release the backend connection.
    }
}

// Register before a script calls plug.connect(driver: "my-adapter", ...)
DatabaseAdapterRegistry.register("my-adapter", MyAdapter::new);`;
