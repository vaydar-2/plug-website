export type ExampleCategory =
  | "Getting Started"
  | "CRUD"
  | "Queries"
  | "Joins & Aggregates"
  | "Schema & DDL"
  | "Adapters"
  | "Error Handling"
  | "Complete Programs";

export type ExampleDifficulty = "Beginner" | "Intermediate" | "Advanced";

export type ExampleAdapterId = "mock" | "postgres" | "mongo";

export interface ExampleDocLink {
  label: string;
  href: string;
}

export interface CookbookExample {
  id: string;
  title: string;
  description: string;
  category: ExampleCategory;
  difficulty: ExampleDifficulty;
  adapters: ExampleAdapterId[];
  operations: string[];
  filename: string;
  code: string;
  output?: string;
  outputLabel?: string;
  outputTone?: "default" | "error";
  serverRequirement?: string;
  notes: string[];
  docs: ExampleDocLink[];
}

export const exampleCategoryOrder: ExampleCategory[] = [
  "Getting Started",
  "CRUD",
  "Queries",
  "Joins & Aggregates",
  "Schema & DDL",
  "Adapters",
  "Error Handling",
  "Complete Programs",
];

export const adapterMeta: Record<
  ExampleAdapterId,
  { label: string; driver: string; summary: string }
> = {
  mock: {
    label: "Mock",
    driver: 'driver: "mock" (default)',
    summary: "In-memory reference adapter with seeded users, orders, and inventory collections.",
  },
  postgres: {
    label: "PostgreSQL",
    driver: 'driver: "postgres" / "postgresql"',
    summary: "Compiles validated plans to parameterized SQL over JDBC.",
  },
  mongo: {
    label: "MongoDB",
    driver: 'driver: "mongo" / "mongodb"',
    summary: "Compiles the same plans to BSON filters, pipelines, and validators.",
  },
};

export const docLinks = {
  quickStart: { label: "Quick Start", href: "/docs/getting-started/quick-start" },
  installation: { label: "Installation", href: "/docs/getting-started/installation" },
  programStructure: { label: "Program Structure", href: "/docs/language/program-structure" },
  values: { label: "Values & Expressions", href: "/docs/language/values-and-expressions" },
  reading: { label: "Reading Data", href: "/docs/language/reading-data" },
  joins: { label: "Joins & Aggregates", href: "/docs/language/joins-and-aggregates" },
  writing: { label: "Writing Data", href: "/docs/language/writing-data" },
  schema: { label: "Schema & DDL", href: "/docs/language/schema" },
  errors: { label: "Errors & Execution", href: "/docs/language/errors-and-execution" },
  connections: { label: "Database Connections", href: "/docs/database-connections" },
  mock: { label: "Mock Adapter", href: "/docs/adapters/mock" },
  postgres: { label: "PostgreSQL Adapter", href: "/docs/adapters/postgresql" },
  mongo: { label: "MongoDB Adapter", href: "/docs/adapters/mongodb" },
  cli: { label: "CLI Reference", href: "/docs/cli" },
} satisfies Record<string, ExampleDocLink>;

const mockPreamble = `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.`;

export const heroPreview = {
  code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.get(name, balance)
    .where((country, EQ, "Ghana"))
    .sort(balance, DESC)
    .limit(2);`,
  output: `Connection successful.
Using collection: users
Records found: 2
{balance=91000, name=Thomas}
{balance=68000, name=James}`,
  outputLabel: "Captured mock output (excerpt)",
  filename: "first-query.plug",
};

export const gettingStartedProgram = {
  filename: "hello.plug",
  code: `plug.connect(
    host: "localhost",
    port: 5432,
    database: "mydb",
    username: "victor",
    password: "secret"
);

plug.use("users");

plug.get(name, balance)
    .where((country, EQ, "Ghana"))
    .sort(balance, DESC)
    .limit(2);`,
  output: `${mockPreamble}
Using collection: users
Records found: 2
{balance=91000, name=Thomas}
{balance=68000, name=James}
Mock database connection closed.`,
};

export const gettingStartedSteps = [
  {
    step: "01",
    title: "Install the Windows preview",
    description:
      "Use the MSI installer or extract the portable ZIP. Both bundle a private Java runtime and provide the plug command.",
    detail: "Windows x64 only in this preview.",
    link: docLinks.installation,
  },
  {
    step: "02",
    title: "Save a .plug script",
    description:
      "Create hello.plug in any editor. The script below omits driver, so plug.connect() selects the in-memory mock adapter by default.",
    detail: "Every statement ends with a semicolon.",
    link: docLinks.quickStart,
  },
  {
    step: "03",
    title: "Run or syntax-check it",
    description:
      "Execute the file to see results, or run check to lex and parse without opening a connection. Both commands are shown below.",
    detail: "Exit code 0 means the command succeeded.",
    link: docLinks.cli,
  },
] as const;

export const crudTabs = [
  {
    id: "create",
    label: "Create",
    title: "Insert a record",
    description:
      "insert() takes named literal fields. On the mock adapter an omitted id is assigned above the current maximum.",
    filename: "crud-create.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.insert(name: "Kwame", age: 22, email: "kwame@example.com", balance: 500, active: true, country: "Ghana", role: "student");
plug.get(id, name, balance).where((name, EQ, "Kwame"));`,
    output: `${mockPreamble}
Using collection: users
Records inserted: 1
Records found: 1
{balance=500, name=Kwame, id=21}
Mock database connection closed.`,
    notes: [
      "insert() payloads are validated against the collection schema before execution.",
      "Field order inside a printed row map is not contractual.",
    ],
    docs: [docLinks.writing],
  },
  {
    id: "read",
    label: "Read",
    title: "Filter, sort, and limit",
    description:
      "get() projects fields, where() filters with an expression, sort() orders, and limit(2) caps the result.",
    filename: "crud-read.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.get(name, country, balance)
    .where((country, EQ, "Ghana") AND (balance, GT, 10000))
    .sort(balance, DESC)
    .limit(2);`,
    output: `${mockPreamble}
Using collection: users
Records found: 2
{country=Ghana, balance=91000, name=Thomas}
{country=Ghana, balance=68000, name=James}
Mock database connection closed.`,
    notes: [
      "Conditions use AND, OR, and NOT in expression form or flat .where().and().or() chains.",
      "limit(0) is a valid empty result, not an unbounded query.",
    ],
    docs: [docLinks.reading, docLinks.values],
  },
  {
    id: "update",
    label: "Update",
    title: "Change matching records",
    description:
      "update() names only the fields to change and requires a where() condition. Later statements see the new values.",
    filename: "crud-update.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.update(balance: 777, role: "designer").where((name, EQ, "Victor"));
plug.get(name, balance, role).where((name, EQ, "Victor"));`,
    output: `${mockPreamble}
Using collection: users
Records updated: 1
Records found: 1
{role=designer, balance=777, name=Victor}
Mock database connection closed.`,
    notes: [
      "An update without where() fails with update() requires a where() condition.",
      "Unknown fields and mismatched literal types are rejected before any record changes.",
    ],
    docs: [docLinks.writing],
  },
  {
    id: "delete",
    label: "Delete",
    title: "Remove scoped records",
    description:
      "delete() takes no arguments and must be scoped with where(). A follow-up count confirms the match set is empty.",
    filename: "crud-delete.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.delete()
    .where((country, EQ, "Kenya"))
    .and(role, EQ, "student");

plug.get().where((country, EQ, "Kenya")).and(role, EQ, "student").count();`,
    output: `${mockPreamble}
Using collection: users
Records deleted: 2
COUNT = 0
Mock database connection closed.`,
    notes: [
      "Flat chains fold strictly left to right; there is no way to delete an entire collection in one statement.",
      "Mock changes are in memory only and reset on the next run.",
    ],
    docs: [docLinks.writing],
  },
] as const;

export const comparisonPrograms = [
  {
    id: "mock" as const,
    label: "Mock",
    filename: "compare-mock.plug",
    code: `plug.connect(host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.get(name, balance)
    .where((country, EQ, "Ghana"))
    .sort(balance, DESC)
    .limit(2);`,
    output: `Records found: 2
{balance=91000, name=Thomas}
{balance=68000, name=James}`,
    outputLabel: "Captured result (excerpt)",
    setup: "No server needed. Seeded users are ready immediately and the default driver is mock.",
    connectionNote: "driver omitted -> mock",
  },
  {
    id: "postgres" as const,
    label: "PostgreSQL",
    filename: "compare-postgres.plug",
    code: `plug.connect(driver: "postgres", host: "localhost", port: 5432, database: "plugdb", username: "postgres", password: "your-password");

plug.use("users");

plug.get(name, balance)
    .where((country, EQ, "Ghana"))
    .sort(balance, DESC)
    .limit(2);`,
    setup:
      "Requires a reachable PostgreSQL server and an existing users table with the expected columns. Use plug.create.table(...) first if needed.",
    connectionNote: "driver: postgres (or postgresql)",
  },
  {
    id: "mongo" as const,
    label: "MongoDB",
    filename: "compare-mongo.plug",
    code: `plug.connect(driver: "mongo", host: "localhost", port: 27017, database: "plugdb", username: "", password: "");

plug.use("users");

plug.get(name, balance)
    .where((country, EQ, "Ghana"))
    .sort(balance, DESC)
    .limit(2);`,
    setup:
      "Requires a MongoDB server and an existing users collection. Pass port: 27017 explicitly; the connect default is 5432 for every driver.",
    connectionNote: "driver: mongo (or mongodb)",
  },
] as const;

export const errorCases = [
  {
    id: "syntax",
    label: "Lex / parse error",
    title: "Malformed call is caught before execution",
    description:
      "plug check runs only the lexer and parser. The missing value in the condition is reported with its source line, and nothing connects.",
    filename: "syntax-error.plug",
    command: "plug check syntax-error.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");
plug.use("users");
plug.get(name).where((age, GT, ));`,
    error: "Error: line 3: Expected a value.",
    exitCode: 1,
    note: "plug run reports the same line-numbered parse error and exits with code 1.",
  },
  {
    id: "collection",
    label: "Selection error",
    title: "A read requires a selected collection",
    description:
      "After plug.connect(), call plug.use(\"users\") before plug.get(). The runtime rejects the read before the adapter executes it.",
    filename: "no-collection.plug",
    command: "plug run no-collection.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");
plug.get(name);`,
    error: "Error: No collection selected. Use plug.use() first.",
    exitCode: 1,
    note: "The connection preamble prints first; the runtime closes the mock connection while unwinding the error.",
  },
  {
    id: "unscoped-update",
    label: "Call-shape error",
    title: "Updates cannot run without a condition",
    description:
      "The runtime requires at least one where() condition on update() so a statement can never rewrite an entire collection.",
    filename: "unscoped-update.plug",
    command: "plug run unscoped-update.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");
plug.use("users");
plug.update(balance: 0);`,
    error: "Error: update() requires a where() condition.",
    exitCode: 1,
    note: "delete() has the matching rule: delete() requires a where() condition.",
  },
  {
    id: "unknown-field",
    label: "Validation error",
    title: "Unknown fields are rejected",
    description:
      "Shared query validation checks conditions, projections, sorts, joins, aggregates, and payloads against the resolved schema.",
    filename: "unknown-field.plug",
    command: "plug run unknown-field.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");
plug.use("users");
plug.get(name).where((nickname, EQ, "x"));`,
    error: "Error: Unknown field: nickname",
    exitCode: 1,
    note: "The schema error is raised after the connection and collection are selected.",
  },
  {
    id: "type-mismatch",
    label: "Type error",
    title: "Literal types must match the field",
    description:
      "The age field is an Integer. Comparing it with a String literal is rejected before the adapter runs the query.",
    filename: "type-mismatch.plug",
    command: "plug run type-mismatch.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");
plug.use("users");
plug.get(name).where((age, GT, "twenty"));`,
    error: "Error: Type mismatch for field 'age'. Expected Integer but got String",
    exitCode: 1,
    note: "Use an unquoted number for numeric fields, double quotes for strings, and true or false for BOOL.",
  },
  {
    id: "unknown-driver",
    label: "Connection error",
    title: "Unknown drivers list the registered names",
    description:
      "The driver value selects an adapter from DatabaseAdapterRegistry. An unregistered name fails immediately.",
    filename: "unknown-driver.plug",
    command: "plug run unknown-driver.plug",
    code: `plug.connect(driver: "sqlite", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");
plug.use("users");
plug.get(name);`,
    error: "Error: Unknown driver: sqlite. Available drivers: mock, postgres, postgresql, mongo, mongodb",
    exitCode: 1,
    note: "No connection output is printed because adapter lookup fails before connect() runs.",
  },
] as const;

export const cookbookExamples: CookbookExample[] = [
  {
    id: "first-query",
    title: "Your first query",
    description:
      "Connect to the mock adapter, select users, filter with an AND expression, sort descending, and limit the output.",
    category: "Getting Started",
    difficulty: "Beginner",
    adapters: ["mock"],
    operations: ["connect", "use", "get", "where", "sort", "limit", "AND"],
    filename: "first-query.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.get(name, country, balance)
    .where((country, EQ, "Ghana") AND (balance, GT, 10000))
    .sort(balance, DESC)
    .limit(2);`,
    output: `${mockPreamble}
Using collection: users
Records found: 2
{country=Ghana, balance=91000, name=Thomas}
{country=Ghana, balance=68000, name=James}
Mock database connection closed.`,
    outputLabel: "Captured mock output",
    notes: [
      "plug.connect() accepts named arguments only; driver defaults to \"mock\" when omitted.",
      "The runtime prints Connection successful. after the mock adapter echoes the connection settings.",
      "Each statement ends with a semicolon and executes in source order.",
    ],
    docs: [docLinks.quickStart, docLinks.reading],
  },
  {
    id: "crud-workflow",
    title: "Create, read, update, delete",
    description:
      "Run all four write and read operations against seeded users, including a scoped delete and a confirmation count.",
    category: "CRUD",
    difficulty: "Beginner",
    adapters: ["mock"],
    operations: ["insert", "get", "update", "delete", "where", "count"],
    filename: "crud.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.insert(name: "Kwame", age: 22, email: "kwame@example.com", balance: 500, active: true, country: "Ghana", role: "student");
plug.get(id, name, balance).where((name, EQ, "Kwame"));

plug.update(balance: 777).where((name, EQ, "Kwame"));
plug.get(name, balance).where((name, EQ, "Kwame"));

plug.delete().where((name, EQ, "Kwame"));
plug.get().where((name, EQ, "Kwame")).count();`,
    output: `${mockPreamble}
Using collection: users
Records inserted: 1
Records found: 1
{balance=500, name=Kwame, id=21}
Records updated: 1
Records found: 1
{balance=777, name=Kwame}
Records deleted: 1
COUNT = 0
Mock database connection closed.`,
    outputLabel: "Captured mock output",
    notes: [
      "The omitted id is auto-assigned as 21, above the seeded maximum.",
      "update() and delete() both require a where() condition; both report the number of affected records.",
      "Writes are visible to later statements in the same script and reset with the in-memory mock on the next run.",
    ],
    docs: [docLinks.writing, docLinks.mock],
  },
  {
    id: "filters",
    title: "Filter operators in practice",
    description:
      "Use IN with a list, IS NULL for Alex's null email, and BETWEEN combined with NOT for a range outside Ghana.",
    category: "Queries",
    difficulty: "Intermediate",
    adapters: ["mock"],
    operations: ["get", "where", "IN", "IS NULL", "BETWEEN", "NOT", "sort", "limit"],
    filename: "filters.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.get(name, country)
    .where((country, IN, ["Kenya", "Nigeria"]))
    .sort(name, ASC)
    .limit(3);

plug.get(name, email)
    .where((email, IS NULL));

plug.get(name, balance)
    .where((balance, BETWEEN, [10000, 20000]) AND NOT ((country, EQ, "Ghana")))
    .sort(balance, ASC)
    .limit(3);`,
    output: `${mockPreamble}
Using collection: users
Records found: 3
{country=Kenya, name=Brian}
{country=Nigeria, name=Emma}
{country=Kenya, name=Linda}
Records found: 1
{name=Alex, email=null}
Records found: 3
{balance=12400, name=Linda}
{balance=14300, name=Martha}
{balance=15700, name=Sarah}
Mock database connection closed.`,
    outputLabel: "Captured mock output",
    notes: [
      "IN accepts a bracketed list; BETWEEN is inclusive on both ends.",
      "IS NULL matches fields explicitly present with null; Alex (id 3) has a null email in the seeded data.",
      "Expression form supports grouping, AND, OR, and NOT; flat .where().and().or() chains fold left to right.",
    ],
    docs: [docLinks.values, docLinks.reading],
  },
  {
    id: "join-orders",
    title: "Join users with orders",
    description:
      "Attach an inner join with a qualified key tuple, then project and sort fields from both collections.",
    category: "Joins & Aggregates",
    difficulty: "Intermediate",
    adapters: ["mock"],
    operations: ["get", "join", "where", "sort", "limit", "INNER JOIN"],
    filename: "join.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.get(users.name, orders.product, orders.total)
    .join(orders, on: (users.id, EQ, orders.user_id))
    .where((users.country, EQ, "Ghana") AND (orders.total, GTE, 100))
    .sort(orders.total, DESC)
    .limit(3);`,
    output: `${mockPreamble}
Using collection: users
Records found: 3
{users.name=Jessica, orders.total=400, orders.product=Card}
{users.name=James, orders.total=300, orders.product=Monitor}
{users.name=Thomas, orders.total=120, orders.product=Headset}
Mock database connection closed.`,
    outputLabel: "Captured mock output",
    notes: [
      "Both join key sides must be collection-qualified and use EQ; either orientation is accepted.",
      "Joins are inner joins, so unmatched users and orders with a null user_id (Gift card) are dropped.",
      "On PostgreSQL this compiles to INNER JOIN; on MongoDB to $lookup plus $unwind with null-key guards.",
    ],
    docs: [docLinks.joins, docLinks.postgres, docLinks.mongo],
  },
  {
    id: "aggregates",
    title: "Aggregates and empty match sets",
    description:
      "Fold filtered records with count, sum, avg, min, and max, then see SQL-style null behavior on an empty match.",
    category: "Joins & Aggregates",
    difficulty: "Intermediate",
    adapters: ["mock"],
    operations: ["get", "where", "count", "sum", "avg", "min", "max"],
    filename: "aggregates.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.get().count();
plug.get().where((country, EQ, "Ghana")).count();
plug.get().sum(balance);
plug.get().avg(balance);
plug.get().min(age);
plug.get().max(balance);
plug.get().where((balance, LT, -1)).count();
plug.get().where((balance, LT, -1)).sum(balance);`,
    output: `${mockPreamble}
Using collection: users
COUNT = 20
COUNT = 11
SUM(balance) = 590700
AVG(balance) = 29535.0
MIN(age) = 17
MAX(balance) = 91000
COUNT = 0
SUM(balance) = null
Mock database connection closed.`,
    outputLabel: "Captured mock output",
    notes: [
      "Aggregates are terminal calls: they cannot be combined with joins, sort, limit, or writes.",
      "On an empty match set count() returns 0 and sum/avg/min/max return null.",
      "sum() and avg() require numeric fields; min() and max() also work on strings.",
    ],
    docs: [docLinks.joins],
  },
  {
    id: "typed-table-ddl",
    title: "Typed table with defaults",
    description:
      "Declare all four Plug types and all four constraints, insert two rows that rely on defaults, then query the new table.",
    category: "Schema & DDL",
    difficulty: "Intermediate",
    adapters: ["mock", "postgres"],
    operations: ["create.table", "use", "insert", "get", "sort", "count", "sum", "DDL"],
    filename: "typed-table.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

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

plug.get(id, name, price, active).sort(id, ASC);
plug.get().count();
plug.get().sum(price);`,
    output: `${mockPreamble}
Table created: products
Using collection: products
Records inserted: 1
Records inserted: 1
Records found: 2
{price=450.0, name=Laptop, active=true, id=1}
{price=9.99, name=Book, active=true, id=2}
COUNT = 2
SUM(price) = 459.99
Mock database connection closed.`,
    outputLabel: "Captured mock output",
    notes: [
      "Supported types: INT, DECIMAL, STRING, BOOL. Supported constraints: primary_key, required, unique, default.",
      "Book omits price and active, so it receives the declared defaults 9.99 and true.",
      "Changing the connection to a fresh PostgreSQL database lets the same CREATE TABLE run; MongoDB uses the same DDL with explicit primary keys on insert.",
    ],
    docs: [docLinks.schema, docLinks.mock, docLinks.postgres, docLinks.mongo],
  },
  {
    id: "mock-seeded-orders",
    title: "Mock adapter: seeded orders",
    description:
      "Omit driver to use the in-memory mock adapter, select seeded orders, filter out the null user_id gift card, and list the largest totals.",
    category: "Adapters",
    difficulty: "Beginner",
    adapters: ["mock"],
    operations: ["connect", "use", "get", "where", "IS NOT NULL", "sort", "limit"],
    filename: "mock-orders.plug",
    code: `plug.connect(host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("orders");

plug.get(id, product, total)
    .where((user_id, IS NOT NULL))
    .sort(total, DESC)
    .limit(3);`,
    output: `${mockPreamble}
Using collection: orders
Records found: 3
{product=Laptop, total=1200, id=1}
{product=Desk, total=450, id=5}
{product=Card, total=400, id=12}
Mock database connection closed.`,
    outputLabel: "Captured mock output",
    notes: [
      "Seeded collections: users (20 rows), orders (13 rows), and inventory (5 rows).",
      "The mock starts fresh for every run and persists nothing to disk.",
      "Mock records all constraints and applies defaults, but only enforces id assignment and duplicate ids on insert.",
    ],
    docs: [docLinks.mock, docLinks.connections],
  },
  {
    id: "postgres-adapter",
    title: "PostgreSQL: parameterized reads and writes",
    description:
      "Use the postgres driver for filtered reads, an inner join, an aggregate, and a create-update-delete cycle with an omitted id.",
    category: "Adapters",
    difficulty: "Intermediate",
    adapters: ["postgres"],
    operations: ["connect", "use", "get", "join", "where", "sort", "limit", "count", "insert", "update", "delete"],
    filename: "postgres.plug",
    code: `plug.connect(driver: "postgres", host: "localhost", port: 5432, database: "plugdb", username: "postgres", password: "your-password");

plug.use("users");

plug.get(name, balance)
    .where((country, EQ, "Ghana"))
    .sort(balance, DESC)
    .limit(3);

plug.get(name, orders.total)
    .join(orders, on: (users.id, EQ, orders.user_id))
    .where((country, EQ, "Ghana"))
    .sort(orders.total, DESC)
    .limit(3);

plug.get().where((country, EQ, "Ghana")).count();

plug.insert(name: "Kwame", age: 22, email: "kwame@example.com", balance: 500, active: true, country: "Ghana", role: "student");
plug.update(balance: 777).where((name, EQ, "Kwame"));
plug.delete().where((name, EQ, "Kwame"));`,
    serverRequirement:
      "Requires a reachable PostgreSQL server. The users and orders tables must already exist with the expected schemas, or be created earlier in the same script with plug.create.table(...).",
    notes: [
      "Set password to your local PostgreSQL password before running. The port defaults to 5432.",
      "Values are bound as JDBC ? parameters, never interpolated into SQL text.",
      "An omitted id is left out of INSERT so a serial or identity column assigns it server-side. Cleanup keeps repeated runs idempotent.",
      "Only tables whose columns all map to Plug's four value types can be selected.",
    ],
    docs: [docLinks.postgres, docLinks.connections],
  },
  {
    id: "mongo-collection-workflow",
    title: "MongoDB: validated collections and pipeline reads",
    description:
      "Create two collections with typed validators, insert explicit primary keys, join through $lookup, aggregate, and clean up.",
    category: "Adapters",
    difficulty: "Advanced",
    adapters: ["mongo"],
    operations: ["connect", "create.table", "use", "insert", "update", "get", "join", "sort", "count", "sum", "delete"],
    filename: "mongo.plug",
    code: `plug.connect(driver: "mongo", host: "localhost", port: 27017, database: "plugdb", username: "", password: "");

plug.create.table("mongo_people") {
    id: INT primary_key,
    name: STRING required,
    email: STRING unique,
    age: INT,
    balance: DECIMAL default 0.0,
    active: BOOL
};

plug.create.table("mongo_orders") {
    id: INT primary_key,
    person_id: INT,
    total: DECIMAL
};

plug.use("mongo_people");
plug.insert(id: 1, name: "Alex", email: "alex@example.com", age: 30, active: true);

plug.use("mongo_orders");
plug.insert(id: 1, person_id: 1, total: 25.0);
plug.insert(id: 2, person_id: 1, total: 75.5);

plug.use("mongo_people");
plug.update(balance: 120.5).where((id, EQ, 1));

plug.get(name, mongo_orders.total)
    .join(mongo_orders, on: (mongo_people.id, EQ, mongo_orders.person_id))
    .sort(mongo_orders.total, ASC);

plug.get().where((age, GTE, 30)).count();
plug.get().sum(balance);

plug.delete().where((id, EQ, 1));
plug.close();`,
    serverRequirement:
      "Requires a MongoDB server at localhost:27017 and an existing plugdb database. The script creates mongo_people and mongo_orders, so run it against a fresh database or drop those collections between runs.",
    notes: [
      "Port 27017 must be passed explicitly; plug.connect() defaults to port 5432 for every driver.",
      "Blank username and password connect without authentication. A non-blank username authenticates against the selected database.",
      "Every insert supplies an explicit non-null primary key. Omitted balance picks up the session default 0.0.",
      "create.table creates strict $jsonSchema validators and unique partial indexes. Defaults apply only during the declaring session.",
      "create.database is not supported on MongoDB.",
    ],
    docs: [docLinks.mongo, docLinks.schema],
  },
  {
    id: "error-syntax",
    title: "Syntax errors carry line numbers",
    description:
      "Check a file whose condition is missing a value. The parser reports line 3 and plug check exits with code 1 without connecting.",
    category: "Error Handling",
    difficulty: "Beginner",
    adapters: ["mock"],
    operations: ["check", "parse error", "line number"],
    filename: "syntax-error.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");
plug.use("users");
plug.get(name).where((age, GT, ));`,
    output: "Error: line 3: Expected a value.",
    outputLabel: "stderr · exit code 1",
    outputTone: "error",
    notes: [
      "Run plug check syntax-error.plug to reproduce this message; plug run reports the same parse error.",
      "plug check only lexes and parses. It does not open a connection, validate schemas, or execute statements.",
    ],
    docs: [docLinks.errors, docLinks.cli],
  },
  {
    id: "error-validation",
    title: "Runtime errors stop execution cleanly",
    description:
      "Select users and filter on a field that does not exist. Shared validation rejects the query with Unknown field before the adapter runs it.",
    category: "Error Handling",
    difficulty: "Beginner",
    adapters: ["mock"],
    operations: ["run", "validation error", "unknown field"],
    filename: "unknown-field.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");
plug.use("users");
plug.get(name).where((nickname, EQ, "x"));`,
    output: "Error: Unknown field: nickname",
    outputLabel: "stderr · exit code 1",
    outputTone: "error",
    notes: [
      "The connection and collection preamble prints to stdout before the error is written to stderr.",
      "The CLI prints a single Error: line with no stack trace and exits with code 1; the runtime closes the connection in a finally block.",
      "Writes that succeeded before a failing statement remain applied; there is no multi-statement rollback.",
    ],
    docs: [docLinks.errors],
  },
  {
    id: "complete-shop",
    title: "Complete shop program",
    description:
      "A full in-memory workflow: create a database and two tables, insert rows with defaults, join them, aggregate, update, delete, and close.",
    category: "Complete Programs",
    difficulty: "Advanced",
    adapters: ["mock"],
    operations: ["create.database", "create.table", "insert", "get", "join", "where", "sort", "count", "sum", "update", "delete", "close"],
    filename: "complete-shop.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.create.database("shop");

plug.create.table("products") {
    id: INT primary_key,
    name: STRING required,
    category: STRING unique,
    price: DECIMAL default 9.99,
    in_stock: BOOL default true
};

plug.create.table("restocks") {
    id: INT primary_key,
    product_id: INT required,
    units: INT default 10,
    note: STRING default "routine"
};

plug.use("products");
plug.insert(name: "Laptop", category: "electronics", price: 450.0);
plug.insert(name: "Phone", category: "electronics", price: 250.5);
plug.insert(name: "Book", category: "media");
plug.insert(name: "Desk lamp", category: "home", price: 19.95, in_stock: false);

plug.get(id, name, price, in_stock)
    .where((price, GTE, 10.0))
    .sort(price, DESC);
plug.get().count();
plug.get().sum(price);

plug.use("restocks");
plug.insert(product_id: 1, units: 5, note: "resupply");
plug.insert(product_id: 2, units: 40);
plug.insert(product_id: 3, units: 12, note: "urgent");

plug.get(products.name, restocks.units, restocks.note)
    .join(products, on: (restocks.product_id, EQ, products.id))
    .where((restocks.units, GTE, 10))
    .sort(restocks.units, DESC);

plug.use("products");
plug.update(price: 199.99).where((name, EQ, "Phone"));
plug.get(name, price).where((name, EQ, "Phone"));
plug.delete().where((in_stock, EQ, false));
plug.get().where((in_stock, EQ, false)).count();

plug.use("restocks");
plug.delete().where((note, EQ, "urgent"));
plug.get().count();

plug.close();`,
    output: `${mockPreamble}
Database created: shop
Table created: products
Table created: restocks
Using collection: products
Records inserted: 1
Records inserted: 1
Records inserted: 1
Records inserted: 1
Records found: 3
{price=450.0, name=Laptop, id=1, in_stock=true}
{price=250.5, name=Phone, id=2, in_stock=true}
{price=19.95, name=Desk lamp, id=4, in_stock=false}
COUNT = 4
SUM(price) = 730.44
Using collection: restocks
Records inserted: 1
Records inserted: 1
Records inserted: 1
Records found: 2
{restocks.units=40, restocks.note=routine, products.name=Phone}
{restocks.units=12, restocks.note=urgent, products.name=Book}
Using collection: products
Records updated: 1
Records found: 1
{price=199.99, name=Phone}
Records deleted: 1
COUNT = 0
Using collection: restocks
Records deleted: 1
COUNT = 2
Mock database connection closed.`,
    outputLabel: "Captured mock stdout",
    notes: [
      "Runs entirely through the mock adapter; no server or credentials are validated beyond argument shape.",
      "Book gets the declared defaults price 9.99 and in_stock true; omitted restock units become 10 and the omitted note becomes routine.",
      "The join is valid because the restocks insert set product_id values that match the auto-assigned product ids 1, 2, and 3.",
      "On a fresh PostgreSQL database the same DDL statements run unchanged after switching the connection; MongoDB rejects create.database and requires explicit primary keys on insert.",
    ],
    docs: [docLinks.schema, docLinks.writing, docLinks.joins],
  },
  {
    id: "complete-crud",
    title: "Complete CRUD workflow",
    description:
      "A shorter end-to-end mock program that inserts a user, queries a filtered subset, updates one field, deletes the record, and verifies the count.",
    category: "Complete Programs",
    difficulty: "Intermediate",
    adapters: ["mock"],
    operations: ["insert", "get", "where", "sort", "update", "delete", "count", "close"],
    filename: "complete-crud.plug",
    code: `plug.connect(driver: "mock", host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");

plug.use("users");

plug.insert(name: "Kwame", age: 22, email: "kwame@example.com", balance: 500, active: true, country: "Ghana", role: "student");

plug.get(name, age, country)
    .where((country, EQ, "Ghana") AND (age, LT, 25))
    .sort(age, ASC);

plug.update(balance: 777).where((name, EQ, "Kwame"));
plug.get(name, balance).where((name, EQ, "Kwame"));

plug.delete().where((name, EQ, "Kwame"));
plug.get().where((name, EQ, "Kwame")).count();

plug.close();`,
    output: `${mockPreamble}
Using collection: users
Records inserted: 1
Records found: 7
{country=Ghana, name=Alex, age=17}
{country=Ghana, name=Daniel, age=19}
{country=Ghana, name=Victor, age=20}
{country=Ghana, name=Dery, age=21}
{country=Ghana, name=Kevin, age=21}
{country=Ghana, name=Kwame, age=22}
{country=Ghana, name=Grace, age=24}
Records updated: 1
Records found: 1
{balance=777, name=Kwame}
Records deleted: 1
COUNT = 0
Mock database connection closed.`,
    outputLabel: "Captured mock stdout",
    notes: [
      "The inserted Kwame (id 21) appears in the age-sorted result before update and delete.",
      "An explicit plug.close() makes the session lifecycle visible; the runtime would also close automatically at exit.",
      "No server is needed, so the whole program runs locally with plug run complete-crud.plug.",
    ],
    docs: [docLinks.writing, docLinks.cli],
  },
];

export const adapterExamples = cookbookExamples.filter(
  (example) => example.category === "Adapters"
);

export const completePrograms = cookbookExamples.filter(
  (example) => example.category === "Complete Programs"
);
