import type { DocPageDefinition } from "./types";

export const programStructureDoc: DocPageDefinition = {
  slug: "language/program-structure",
  title: "Program Structure",
  description:
    "Learn the statement grammar of Plug scripts: call chains, terminators, comments, identifiers, and the connection and collection statements that frame queries.",
  lead:
    "A Plug program is a plain `.plug` file containing statements executed in order. Every statement is a chain of calls that ends with a semicolon. The language has no variables, functions, loops, or control flow in this preview.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Statements and call chains",
    },
    {
      type: "paragraph",
      text:
        "Each statement starts with `plug.` followed by a call, or starts directly with a query call such as `plug.get(...)`. Further calls join with a dot. Whitespace and newlines are insignificant between tokens, so a long chain can span multiple lines for readability.",
    },
    {
      type: "code",
      language: "plug",
      filename: "statement-shape.plug",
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
    },
    {
      type: "paragraph",
      text:
        "Every statement must end with `;`. A missing semicolon is a parse error with a line number, for example `Error: line 4: Expected ';' after statement.`.",
    },
    {
      type: "heading",
      level: 2,
      text: "Comments",
    },
    {
      type: "paragraph",
      text:
        "Both `#` and `//` start a comment that runs to the end of the line. Comments may appear on their own line or after a statement.",
    },
    {
      type: "code",
      language: "plug",
      filename: "comments.plug",
      code: `# Hash comment
// Slash comment
plug.use("users"); // trailing comment`,
    },
    {
      type: "heading",
      level: 2,
      text: "Identifiers and names",
    },
    {
      type: "list",
      items: [
        "Collection names in `plug.use(\"...\")`, `join(...)`, and `.from`-style calls are string literals.",
        "Field names in projections, condition tuples, `sort()`, join keys, and aggregate calls are bare identifiers. Inside any parenthesized context, a field may be collection-qualified with a dot, such as `orders.total`.",
        "Table, field, and database names declared in DDL must match `[a-z_][a-z0-9_]*`: lowercase letters, digits, and underscores, not starting with a digit.",
        "Dotted names are only valid for fields inside parenthesized contexts. A statement-level dot always chains another call.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Connection and collection statements",
    },
    {
      type: "paragraph",
      text:
        "Queries and DDL require an open connection. Reads and writes also require a selected collection. The runtime executes statements in order, so `plug.connect(...)` must come before any query, and `plug.use(...)` must come before `plug.get`, `plug.insert`, `plug.update`, or `plug.delete`.",
    },
    {
      type: "table",
      headers: ["Statement", "Purpose"],
      rows: [
        [
          "`plug.connect(...)`",
          "Opens a connection through the selected adapter. Closes any previous connection first.",
        ],
        ["`plug.use(\"name\")`", "Selects the collection used by read and write statements."],
        ["`plug.close()`", "Closes the active connection. Programs also close automatically in `finally` when execution ends."],
        ["`plug.create.database(\"name\")`", "Creates a database. Supported by mock and PostgreSQL; rejected by MongoDB."],
        ["`plug.create.table(\"name\") { ... }`", "Creates a table or collection from typed column definitions."],
      ],
      caption: "Top-level `plug.*` statements",
    },
    {
      type: "paragraph",
      text:
        "`plug.connect(...)` accepts named arguments only. `driver` defaults to `\"mock\"` and `port` defaults to `5432`. The full parameter table and connection lifecycle are on the [Database Connections](/docs/database-connections) page.",
    },
    {
      type: "code",
      language: "plug",
      filename: "lifecycle.plug",
      code: `plug.connect(host: "localhost", database: "mydb", username: "victor", password: "secret");
plug.use("users");
plug.get(name, country).limit(3);
plug.close();`,
    },
    {
      type: "callout",
      variant: "note",
      title: "No variables or expressions",
      text:
        "Plug is a query and DDL language, not a general-purpose scripting language. Values are literals, lists, and field references. There are no assignments, arithmetic operators, user-defined functions, or conditionals.",
    },
    {
      type: "heading",
      level: 2,
      text: "What each statement prints",
    },
    {
      type: "table",
      headers: ["Operation", "Output"],
      rows: [
        ["`plug.connect(...)`", "`Connection successful.` after the adapter's own connection output."],
        ["`plug.use(\"name\")`", "`Using collection: <name>`"],
        ["Read returning rows", "`Records found: N` followed by one row map per line."],
        ["Aggregate", "`COUNT = N` or `FUNCTION(field) = value`."],
        ["Write", "`Records inserted: N`, `Records updated: N`, or `Records deleted: N`."],
        ["`plug.create.table(...)`", "`Table created: <name>`"],
        ["`plug.create.database(...)`", "`Database created: <name>`"],
        ["`plug.close()`", "No output."],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Execution model",
    },
    {
      type: "paragraph",
      text:
        "Scripts execute top to bottom. A failure stops the program, prints `Error: <message>` to stderr, and exits with code `1`; statements after the failure do not run. The runtime closes the active connection when execution finishes, even after an error. See [Errors & Execution](/docs/language/errors-and-execution) for error categories and line numbers.",
    },
  ],
};

export const valuesAndExpressionsDoc: DocPageDefinition = {
  slug: "language/values-and-expressions",
  title: "Values & Expressions",
  description:
    "Literals, field references, operators, and the two where() syntaxes in Plug: expression form with AND, OR, and NOT, and flat chained conditions.",
  lead:
    "Plug values are strings, numbers, booleans, null, and lists. Conditions compare a field against a value or combine comparisons with logical operators. Use the expression form for grouped logic and the flat chained form for simple left-to-right filters.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Literal values",
    },
    {
      type: "table",
      headers: ["Kind", "Syntax", "Notes"],
      rows: [
        ["String", '`"hello"`', "Double quotes. Escapes: `\\n`, `\\t`, `\\\"`, `\\\\`."],
        ["Integer", "`42`, `-7`", "Written as digits with an optional leading minus sign."],
        ["Decimal", "`3.14`, `-0.5`", "Written with a decimal point."],
        ["Boolean", "`true`, `false`", "Lowercase only."],
        ["Null", "`null`", "Lowercase only."],
        ["List", "`[1, 2, 3]`", "Used by `IN` and `BETWEEN` conditions."],
        ["Field", "`balance`, `orders.total`", "Bare or collection-qualified inside parenthesized contexts."],
      ],
      caption: "Value kinds accepted by the lexer and parser",
    },
    {
      type: "code",
      language: "plug",
      filename: "values.plug",
      code: `plug.get(name).where((country, IN, ["Kenya", "Nigeria"]));
plug.get(name).where((balance, GT, -0.5));
plug.get(name).where((active, EQ, true));
plug.get(name).where((email, EQ, null));
plug.get(name).where((name, LIKE, "%@outlook.com"));`,
    },
    {
      type: "callout",
      variant: "warning",
      title: "Type checking is strict",
      text:
        "Condition values and write payloads are checked against the collection schema before execution. Comparing a string to an integer field fails with a message shaped like `Type mismatch for field 'age'. Expected Integer but got String`.",
    },
    {
      type: "heading",
      level: 2,
      text: "Comparison operators",
    },
    {
      type: "table",
      headers: ["Operator", "Meaning", "Value"],
      rows: [
        ["`EQ`", "Equality. Matches `null` when compared with `null`.", "A single value"],
        ["`NE`", "Inequality.", "A single value"],
        ["`GT` `GTE` `LT` `LTE`", "Greater than, greater than or equal, less than, less than or equal.", "A value of the field's type"],
        ["`IN`", "True when the field matches any item in the list.", "A list, e.g. `[\"Kenya\", \"Nigeria\"]`"],
        ["`CONTAINS`", "Case-sensitive substring match. Both sides must be strings.", "A string"],
        ["`BETWEEN`", "Inclusive range: low bound and high bound both match.", "A two-item list, e.g. `[18, 25]`"],
        ["`LIKE`", "Whole-string, case-sensitive SQL pattern: `%` matches any run of characters, `_` matches exactly one character.", "A string pattern"],
        ["`IS`", "Null test written as a tuple, e.g. `(email, IS, null)`.", "Must be `null`"],
      ],
      caption: "Supported condition operators",
    },
    {
      type: "paragraph",
      text:
        "`IS NULL` and `IS NOT NULL` are also written without a second comma: `(email, IS NULL)` and `(email, IS NOT NULL)`. Both keyword forms are case-insensitive and work in expression form. The flat chained form supports `IS` with `null`: `.and(email, IS, null)`.",
    },
    {
      type: "code",
      language: "plug",
      filename: "operators.plug",
      code: `plug.get(name).where((country, EQ, "Ghana"));
plug.get(name).where((country, NE, "Ghana"));
plug.get(name).where((age, GTE, 18));
plug.get(name).where((country, IN, ["Kenya", "Nigeria"]));
plug.get(name).where((name, CONTAINS, "li"));
plug.get(name).where((age, BETWEEN, [18, 25]));
plug.get(name).where((name, LIKE, "_ictor"));
plug.get(name).where((name, LIKE, "%@outlook.com"));
plug.get(name).where((email, IS NULL));
plug.get(name).where((email, IS NOT NULL));
plug.get(name).where((email, IS, null));`,
    },
    {
      type: "list",
      items: [
        "`IN` requires a list value; otherwise the runtime reports `IN requires a list of values.`",
        "`BETWEEN` requires a list of exactly two values; otherwise it reports `BETWEEN requires a list of two values.` or `BETWEEN requires exactly two values.` The bounds must match the field's comparable type.",
        "`IS` requires `null`; any other value reports `IS requires a null value.`",
        "`CONTAINS` requires string values on both sides.",
        "`LIKE` skips `null` fields instead of failing; a null field never matches a pattern.",
        "Both endpoints of `BETWEEN` are inclusive, and the operator works on numbers and comparable strings.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Expression form: AND, OR, NOT",
    },
    {
      type: "paragraph",
      text:
        "Use the expression form whenever you need grouped logic. A comparison tuple is `(field, OPERATOR, value)`, optionally wrapped in extra parentheses like `((country, EQ, \"Ghana\"))`. Combine tuples with `AND`, `OR`, and unary `NOT`, and group with parentheses. Logical keywords are case-insensitive, so `and` and `AND` are equivalent.",
    },
    {
      type: "code",
      language: "plug",
      filename: "expressions.plug",
      code: `plug.get(name, age)
    .where(NOT ((country, EQ, "Kenya")) AND ((age, GT, 20)));

plug.get(name)
    .where((age, GT, 18) AND ((country, EQ, "Ghana") OR (role, EQ, "student")));

plug.get(name)
    .where((country, EQ, "Kenya") or ((country, EQ, "Nigeria")));

plug.get(name).where((email, IS NULL) OR (age, GT, 30));`,
    },
    {
      type: "heading",
      level: 2,
      text: "Flat chained form: where, and, or",
    },
    {
      type: "paragraph",
      text:
        "The flat form passes three separate arguments, one per call: `.where(field, OP, value)`, then zero or more `.and(field, OP, value)` or `.or(field, OP, value)` hops. Each hop is evaluated strictly left to right. There is no SQL-style precedence between `and` and `or` in this form.",
    },
    {
      type: "code",
      language: "plug",
      filename: "flat-chain.plug",
      code: `# Means: ((country EQ "Ghana") AND (active EQ true)) OR (role EQ "developer")
plug.get(name, role)
    .where((country, EQ, "Ghana"))
    .and(active, EQ, true)
    .or(role, EQ, "developer");`,
    },
    {
      type: "paragraph",
      text:
        "The first `.where(...)` on a read may take a flat triple or an expression tuple: `.where((country, EQ, \"Ghana\"))` is the expression form with a single comparison. When an expression-form `where` seeds a chain, every later `.and()` or `.or()` folds into that result with its own operator, left to right. For example, `.where(a).or(b).and(c)` means `(a OR b) AND c`.",
    },
    {
      type: "callout",
      variant: "note",
      title: "Use parentheses for grouping",
      text:
        "If a flat chain is not what you mean, switch to expression form and group comparisons explicitly. Flat chains never reorder conditions based on operator precedence.",
    },
    {
      type: "heading",
      level: 2,
      text: "Condition call errors",
    },
    {
      type: "table",
      headers: ["Mistake", "Error message"],
      rows: [
        ["Flat `.where()` with the wrong argument count", "`where() expects field, operator, and value.`"],
        ["Flat `.and()` or `.or()` with the wrong argument count", "`and() expects field, operator, and value.` or `or() expects field, operator, and value.`"],
        ["Unknown field name", "`Unknown field: <name>`"],
        ["Unknown operator", "The operator is rejected during condition validation."],
      ],
    },
    {
      type: "paragraph",
      text:
        "See [Reading Data](/docs/language/reading-data) for projection, sorting, and limiting, and [Joins & Aggregates](/docs/language/joins-and-aggregates) for qualified field names and aggregate rules.",
    },
  ],
};

export const readingDataDoc: DocPageDefinition = {
  slug: "language/reading-data",
  title: "Reading Data",
  description:
    "Query records with plug.get(), filter conditions, sort, and limit. Covers projections, output shape, and supported read rules.",
  lead:
    "Reads start with `plug.get(...)` after `plug.use(\"collection\")`. You choose fields to project, optionally filter with `where`, sort with `sort`, and cap results with `limit`. Each read runs against the active connection's adapter.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Selecting a collection",
    },
    {
      type: "paragraph",
      text:
        "Before a read, call `plug.use(\"name\")` on an open connection. The runtime prints `Using collection: <name>`. Calling `use` without a connection fails with `No database connection. Use plug.connect() first.`; calling it with no argument or more than one argument fails with `use() expects exactly one argument.`; a non-string or blank name fails with `use() requires a collection name.`.",
    },
    {
      type: "code",
      language: "plug",
      filename: "use.plug",
      code: `plug.use("users");`,
    },
    {
      type: "heading",
      level: 2,
      text: "Projecting fields with plug.get()",
    },
    {
      type: "paragraph",
      text:
        "`plug.get(field, ...)` names the fields to return. Projections support bare field names and collection-qualified names inside joined reads. At least one field is required except for aggregate statements, where `plug.get()` with no arguments is allowed.",
    },
    {
      type: "code",
      language: "plug",
      filename: "projection.plug",
      code: `plug.get(name, country).where((country, EQ, "Ghana")).sort(id, ASC).limit(2);`,
    },
    {
      type: "terminal",
      command: "plug run read.plug",
      output: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
Records found: 2
{name=Victor, country=Ghana}
{name=Dery, country=Ghana}`,
      label: "Output against seeded mock data (field order in a row map is not contractual)",
    },
    {
      type: "callout",
      variant: "note",
      title: "Row map formatting",
      text:
        "Rows print as Java-style maps such as `{name=Victor, country=Ghana}`. The field order inside a printed map is not part of the language contract, so do not rely on it in scripts or tests.",
    },
    {
      type: "heading",
      level: 2,
      text: "Filtering with where()",
    },
    {
      type: "paragraph",
      text:
        "`.where(...)` accepts either an expression formed from `(field, OPERATOR, value)` tuples combined with `AND`, `OR`, `NOT`, or a flat triple `.where(field, OP, value)` followed by `.and(...)` and `.or(...)` hops. See [Values & Expressions](/docs/language/values-and-expressions) for the full operator table and the difference between the two forms.",
    },
    {
      type: "code",
      language: "plug",
      filename: "where.plug",
      code: `plug.get(name, balance)
    .where((country, EQ, "Ghana") AND (balance, GTE, 10000));

plug.get(name, role)
    .where((country, EQ, "Ghana"))
    .and(active, EQ, true)
    .or(role, EQ, "developer");`,
    },
    {
      type: "paragraph",
      text:
        "Conditions are validated against the collection schema before the adapter runs the query. An unknown field produces `Unknown field: <name>` and a mismatched literal type produces a type mismatch error.",
    },
    {
      type: "heading",
      level: 2,
      text: "Sorting with sort()",
    },
    {
      type: "paragraph",
      text:
        "`.sort(field, direction)` orders the result. Direction must be `ASC` or `DESC` in uppercase. `sort()` is only valid on read chains. The field must exist in the schema and must be sortable.",
    },
    {
      type: "code",
      language: "plug",
      filename: "sort.plug",
      code: `plug.get(name, balance)
    .where((country, EQ, "Ghana"))
    .sort(balance, DESC)
    .limit(3);`,
    },
    {
      type: "table",
      headers: ["Mistake", "Error message"],
      rows: [
        ["Wrong number of arguments", "`sort() expects field and direction.`"],
        ["Lowercase or unknown direction", "`sort() direction must be ASC or DESC.`"],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Limiting with limit()",
    },
    {
      type: "paragraph",
      text:
        "`.limit(n)` caps the number of returned rows. The argument must be a single whole number; a decimal literal or string is rejected. `limit(0)` is valid and returns an empty result set rather than becoming unbounded.",
    },
    {
      type: "code",
      language: "plug",
      filename: "limit.plug",
      code: `plug.get(name).where((country, EQ, "Ghana")).limit(0);`,
    },
    {
      type: "terminal",
      command: "plug run limit-zero.plug",
      output: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
Records found: 0`,
      label: "limit(0) output",
    },
    {
      type: "table",
      headers: ["Mistake", "Error message"],
      rows: [
        ["Zero or multiple arguments", "`limit() expects exactly one argument.`"],
        ["Non-number argument", "`limit() expects a number.`"],
        ["Decimal argument such as `1.5`", "`limit() expects a whole number.`"],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Read chain ordering",
    },
    {
      type: "paragraph",
      text:
        "A join must be attached before filters, sort, and limit in a joined read. Beyond that, chain calls in the order you would describe the query: `plug.get(...)`, optional `join(...)`, `where(...)` / `and(...)` / `or(...)`, `sort(...)`, and `limit(...)`. An aggregate replaces sort and limit and must be the last call; see [Joins & Aggregates](/docs/language/joins-and-aggregates).",
    },
    {
      type: "heading",
      level: 2,
      text: "Reading without a connection or collection",
    },
    {
      type: "table",
      headers: ["Condition", "Error message"],
      rows: [
        ["No open connection", "`No database connection. Use plug.connect() first.`"],
        ["Connection open but no collection selected", "`No collection selected. Use plug.use() first.`"],
        ["Collection does not exist in the backend", "`Collection not found: <name>` or the adapter's missing-collection error (`Unknown collection: <name>` on MongoDB)."],
      ],
    },
    {
      type: "paragraph",
      text:
        "For joins, aggregates, and dotted field resolution rules, continue to [Joins & Aggregates](/docs/language/joins-and-aggregates).",
    },
  ],
};

export const joinsAndAggregatesDoc: DocPageDefinition = {
  slug: "language/joins-and-aggregates",
  title: "Joins & Aggregates",
  description:
    "Inner joins between collections with qualified field keys, dotted field resolution, and terminal aggregate calls count, sum, avg, min, and max.",
  lead:
    "Joins combine the selected collection with other collections using inner-join semantics. Aggregates fold the filtered records into one value and must be the last call in their chain. Joins and aggregates cannot be combined with each other or with writes.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Inner joins with join()",
    },
    {
      type: "paragraph",
      text:
        "`.join(collection, on: (left, EQ, right))` extends a `plug.get(...)` chain with another collection. The collection is a bare identifier, not a string. Both sides of the key tuple must be collection-qualified field names, and the operator must be `EQ`.",
    },
    {
      type: "code",
      language: "plug",
      filename: "join.plug",
      code: `plug.use("users");

plug.get(name, orders.total)
    .join(orders, on: (users.id, EQ, orders.user_id))
    .where((country, EQ, "Ghana"))
    .sort(orders.total, DESC)
    .limit(3);`,
    },
    {
      type: "list",
      items: [
        "Exactly one side of the key must reference the newly joined collection; the other references the base collection or an earlier join. Either orientation works, so `(orders.user_id, EQ, users.id)` is also valid.",
        "Both sides of the key must be qualified. `(id, EQ, orders.user_id)` is rejected.",
        "Only `EQ` is supported as a join key operator.",
        "Multiple joins chain left to right. A later join may key against the base collection or any earlier join.",
        "Joining the same collection twice, joining the base collection to itself, or keying the joined collection against itself is rejected.",
        "Inner-join semantics: an unmatched row on either side is dropped, and a row matching several joined rows appears once per match.",
        "`null` key values never match, on every adapter.",
        "Key fields must exist and share a type. A type mismatch fails with a `Type mismatch in join key` message.",
        "Joins only apply to reads. They cannot be combined with aggregates, writes, or `plug.delete()`.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Multiple joins",
    },
    {
      type: "code",
      language: "plug",
      filename: "multi-join.plug",
      code: `plug.use("users");

plug.get(users.name, inventory.product, inventory.stock)
    .join(orders, on: (users.id, EQ, orders.user_id))
    .join(inventory, on: (orders.id, EQ, inventory.order_id));`,
    },
    {
      type: "paragraph",
      text:
        "All joins are attached before the first `where`, `sort`, or `limit` call. The same statement compiles to an explicit `INNER JOIN` in PostgreSQL and to `$lookup` plus `$unwind` in MongoDB.",
    },
    {
      type: "heading",
      level: 2,
      text: "Dotted field resolution",
    },
    {
      type: "paragraph",
      text:
        "Inside any parenthesized context — projections, condition tuples, `sort(...)`, aggregate calls, and join keys — a field may be qualified with its collection name, such as `orders.total` or `users.id`. Bare names resolve in order: the base collection first, then each joined collection in chain order.",
    },
    {
      type: "list",
      items: [
        "A bare field name that exists only in the base collection resolves to the base collection. Unqualified base fields are never ambiguous, so bare `id` always means the base collection's `id`.",
        "Once a qualified projection introduces joined fields, those fields are available under their qualified names.",
        "If a bare name exists in more than one joined collection and not in the base collection, validation fails with an error such as `Ambiguous field: product (inventory.product, orders.product)`. Qualify the field to disambiguate.",
        "Dotted names are only valid inside parenthesized contexts. Outside them, a dot chains another call.",
      ],
    },
    {
      type: "code",
      language: "plug",
      filename: "qualified-fields.plug",
      code: `plug.get(name, total)
    .join(orders, on: (users.id, EQ, orders.user_id))
    .where((total, BETWEEN, [100, 500]));`,
    },
    {
      type: "heading",
      level: 2,
      text: "Aggregates",
    },
    {
      type: "paragraph",
      text:
        "Aggregates are terminal calls chained after `plug.get(...)`. They return one value instead of rows. `where(...)` (and its flat chain) scopes the records that are folded. `plug.get()` may be argument-free in an aggregate statement because projections do not affect the result.",
    },
    {
      type: "table",
      headers: ["Call", "Result", "Rules"],
      rows: [
        ["`.count()`", "`COUNT = <integer>`", "Takes no arguments. Counts matching records."],
        ["`.sum(field)`", "`SUM(field) = <value>`", "Numeric fields only."],
        ["`.avg(field)`", "`AVG(field) = <value>`", "Numeric fields only."],
        ["`.min(field)`", "`MIN(field) = <value>`", "Any comparable field, including strings."],
        ["`.max(field)`", "`MAX(field) = <value>`", "Any comparable field, including strings."],
      ],
      caption: "Supported aggregate calls",
    },
    {
      type: "code",
      language: "plug",
      filename: "aggregates.plug",
      code: `plug.use("users");

plug.get(name).count();
plug.get().where((country, EQ, "Ghana")).count();
plug.get().sum(balance);
plug.get().avg(balance);
plug.get().min(age);
plug.get().max(balance);
plug.get().min(name);`,
    },
    {
      type: "terminal",
      command: "plug run aggregates.plug",
      output: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
COUNT = 20
COUNT = 11
SUM(balance) = 590700
AVG(balance) = 29535.0
MIN(age) = 17
MAX(balance) = 91000
MIN(name) = Alex`,
      label: "Output against seeded mock data",
    },
    {
      type: "list",
      items: [
        "An aggregate must be the last call in its chain. Additional calls after it are rejected.",
        "Aggregates cannot be combined with `join()`, `sort()`, `limit()`, writes, or DDL.",
        "`sum` and `avg` require a numeric field; `min` and `max` work on any comparable field. Strings compare lexicographically.",
        "`null` values are skipped. If every matched value is `null`, the aggregate is `null`.",
        "On an empty match set, `COUNT = 0` and all other aggregates are `null` (SQL semantics).",
        "`count()` takes no arguments; otherwise it fails with `count() takes no arguments.`",
        "`sum`, `avg`, `min`, and `max` accept exactly one bare field name. A wrong shape fails with `<fn>() expects one field name, e.g. <fn>(balance).`",
        "Unknown fields, non-numeric `sum`/`avg`, and non-comparable fields are rejected by shared schema validation.",
      ],
    },
    {
      type: "code",
      language: "plug",
      filename: "empty-aggregate.plug",
      code: `plug.get().where((balance, LT, -1)).count();
plug.get().where((balance, LT, -1)).sum(balance);`,
    },
    {
      type: "terminal",
      command: "plug run empty-aggregate.plug",
      output: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
COUNT = 0
SUM(balance) = null`,
      label: "Empty match set",
    },
    {
      type: "callout",
      variant: "note",
      title: "Aggregate values by adapter",
      text:
        "The runtime prints aggregate values using the shared result format. PostgreSQL returns SQL aggregate values directly; MongoDB's adapter normalizes them, for example keeping integer sums as integers and returning AVG as a decimal.",
    },
    {
      type: "heading",
      level: 2,
      text: "Related pages",
    },
    {
      type: "list",
      items: [
        "Filtering and projections: [Reading Data](/docs/language/reading-data)",
        "Values and operators: [Values & Expressions](/docs/language/values-and-expressions)",
        "Modifying records: [Writing Data](/docs/language/writing-data)",
      ],
    },
  ],
};

export const writingDataDoc: DocPageDefinition = {
  slug: "language/writing-data",
  title: "Writing Data",
  description:
    "Insert, update, and delete records in Plug. Payload syntax, mandatory where() conditions on updates and deletes, id handling, and output.",
  lead:
    "Writes use the same chained grammar and adapter execution contract as reads. `plug.insert(...)` adds one record, `plug.update(...)` changes matching records, and `plug.delete()` removes them. Updates and deletes require an explicit filter, and every write prints the number of affected records.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Writes require a connection and collection",
    },
    {
      type: "paragraph",
      text:
        "Call `plug.use(\"name\")` on an open connection before a write. Without a connection, writes fail with `No database connection. Use plug.connect() first.`; without a collection, they fail with `No collection selected. Use plug.use() first.`. Payload fields, values, and filter conditions are validated against the collection schema before the adapter executes anything.",
    },
    {
      type: "heading",
      level: 2,
      text: "Inserting records",
    },
    {
      type: "paragraph",
      text:
        "`plug.insert(field: value, ...)` inserts a single record. Arguments are named literal values only: strings, numbers, booleans, or `null`. Lists, identifiers, and nested values are not accepted in insert payloads. `insert()` cannot be chained with `.where()`, `.and()`, or `.or()`.",
    },
    {
      type: "code",
      language: "plug",
      filename: "insert.plug",
      code: `plug.connect(host: "localhost", database: "mydb", username: "victor", password: "secret");
plug.use("users");

# No id given: auto-assigned above the current maximum on the mock.
plug.insert(
    name: "Kwame",
    age: 22,
    email: "kwame@gmail.com",
    balance: 500,
    active: true,
    country: "Ghana",
    role: "student"
);

# Explicit id, escaped quote and tab, and a null field.
plug.insert(id: 100, name: "Quote \\" inside", email: "tab\\there@plug.dev");
plug.insert(id: 101, name: "NoEmail", email: null);`,
    },
    {
      type: "terminal",
      command: "plug run insert.plug",
      output: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
Records inserted: 1
Records inserted: 1
Records inserted: 1`,
      label: "Output",
    },
    {
      type: "list",
      items: [
        "On the mock and PostgreSQL, an omitted `id` is auto-assigned: above the current maximum on the mock, and by a `serial`/identity column on PostgreSQL.",
        "On MongoDB, the primary key must be supplied explicitly and must not be `null`. Otherwise the adapter fails with `Missing primary key: <field>`.",
        "An explicit `id` must not already exist. A duplicate fails with `Duplicate id: <N>` on the mock and PostgreSQL, and with a translated unique-constraint error on MongoDB.",
        "Unknown fields and type mismatches are rejected before any record is written.",
        "Fields omitted from an insert take the column's declared `DEFAULT` when the table defines one (subject to adapter differences described in the [Schema](/docs/language/schema) page). Other omitted optional fields become `null`.",
        "`insert()` with no fields fails validation. Payload values must be named arguments.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Updating records",
    },
    {
      type: "paragraph",
      text:
        "`plug.update(field: value, ...)` changes the named fields on records matching the attached condition. It must be chained with at least one `.where(...)` condition; a conditionless update fails with `update() requires a where() condition.`. Both the expression and flat condition forms work exactly as in reads.",
    },
    {
      type: "code",
      language: "plug",
      filename: "update.plug",
      code: `plug.connect(host: "localhost", database: "mydb", username: "victor", password: "secret");
plug.use("users");

plug.update(balance: 777, role: "designer").where((id, EQ, 20));

plug.update(active: false)
    .where((country, EQ, "Ghana"))
    .and(age, LT, 20);`,
    },
    {
      type: "terminal",
      command: "plug run update.plug",
      output: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
Records updated: 1
Records updated: 2`,
      label: "Output against seeded mock data",
    },
    {
      type: "paragraph",
      text:
        "The payload names only the fields to change. Unknown fields and type mismatches are rejected, and omitted fields are left untouched. Later statements in the same script see the updated values.",
    },
    {
      type: "heading",
      level: 2,
      text: "Deleting records",
    },
    {
      type: "paragraph",
      text:
        "`plug.delete()` removes records matching the attached condition. It takes no arguments and must be chained with at least one `.where(...)` condition; a conditionless delete fails with `delete() requires a where() condition.`. Calling it with arguments fails with `delete() takes no arguments.`.",
    },
    {
      type: "code",
      language: "plug",
      filename: "delete.plug",
      code: `plug.connect(host: "localhost", database: "mydb", username: "victor", password: "secret");
plug.use("users");

plug.delete()
    .where((country, EQ, "Kenya"))
    .and(role, EQ, "student");`,
    },
    {
      type: "terminal",
      command: "plug run delete.plug",
      output: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
Records deleted: 2`,
      label: "Output against seeded mock data",
    },
    {
      type: "callout",
      variant: "important",
      title: "No unscoped updates or deletes",
      text:
        "`where()` is mandatory for `update()` and `delete()` on every adapter. The runtime rejects a write plan without a condition even before an adapter runs it. There is no way to update or delete an entire collection in one statement.",
    },
    {
      type: "heading",
      level: 2,
      text: "Write results and effects",
    },
    {
      type: "list",
      items: [
        "Each write prints `Records inserted: N`, `Records updated: N`, or `Records deleted: N`, where `N` is the number of records affected.",
        "`update()` and `delete()` can match zero records; the count line then shows `0` and execution continues.",
        "Writes execute in script order. A read later in the same program sees earlier inserts, updates, and deletes.",
        "On PostgreSQL, writes compile to parameterized SQL (`INSERT`, `UPDATE`, `DELETE`) with `where()` predicates bound as `?` parameters.",
        "On MongoDB, writes compile to structured BSON filters and updates; driver duplicate-key errors are translated into Plug errors.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Common write errors",
    },
    {
      type: "table",
      headers: ["Error", "Cause"],
      rows: [
        ["`update() requires a where() condition.`", "An `update()` chain has no condition."],
        ["`delete() requires a where() condition.`", "A `delete()` chain has no condition."],
        ["`delete() takes no arguments.`", "Arguments were passed to `delete()`."],
        ["`insert() expects at least one field...`", "`insert()` was called without payload fields."],
        ["`Unknown field: <name>`", "A payload or condition references a field not in the schema."],
        ["`Type mismatch for field '<field>'. Expected <Type> but got <Type>`", "A payload value or condition literal has the wrong type."],
        ["`Duplicate id: <N>`", "An explicit id already exists, or a unique constraint was violated."],
        ["`Missing primary key: <field>`", "MongoDB insert omitted its primary key or supplied `null`."],
      ],
    },
  ],
};

export const schemaDoc: DocPageDefinition = {
  slug: "language/schema",
  title: "Schema & DDL",
  description:
    "Create tables and databases with plug.create.table() and plug.create.database(): supported types, constraints, defaults, and adapter-specific behavior.",
  lead:
    "Plug's current DDL covers creating databases and tables (collections, on MongoDB) with typed columns and constraints. DDL requires an open connection but not a selected collection. Alter table, indexes, and drop operations are not implemented.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Creating a table",
    },
    {
      type: "paragraph",
      text:
        "`plug.create.table(\"name\") { ... };` declares a table with one or more columns in a braced block. Each column has a name, a type, and optional constraints. A bare `plug.create.table` block is a single statement ending with `;`.",
    },
    {
      type: "code",
      language: "plug",
      filename: "create-table.plug",
      code: `plug.connect(host: "localhost", database: "mydb", username: "victor", password: "secret");

plug.create.table("products") {
    id: INT primary_key,
    name: STRING required,
    category: STRING unique,
    price: DECIMAL default 9.99,
    active: BOOL default true
};`,
    },
    {
      type: "terminal",
      command: "plug run create-table.plug",
      output: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Table created: products`,
      label: "Output (table creation line)",
    },
    {
      type: "heading",
      level: 2,
      text: "Types",
    },
    {
      type: "table",
      headers: ["Plug type", "Meaning", "Mock", "PostgreSQL", "MongoDB"],
      rows: [
        ["`INT`", "Integer", "Integer column", "`integer`, or `serial` when `primary_key`", "BSON `int`"],
        ["`DECIMAL`", "Decimal number (double precision)", "Double column", "`double precision`", "BSON `double`"],
        ["`STRING`", "Text", "String column", "`text`", "BSON `string`"],
        ["`BOOL`", "Boolean", "Boolean column", "`boolean`", "BSON `bool`"],
      ],
      caption: "Supported column types and their backend mappings",
    },
    {
      type: "paragraph",
      text:
        "Type names are case-insensitive when parsed. The four types above are the only supported types in this preview.",
    },
    {
      type: "heading",
      level: 2,
      text: "Constraints",
    },
    {
      type: "table",
      headers: ["Constraint", "Effect"],
      rows: [
        ["`primary_key`", "Marks the primary key. On mock and PostgreSQL an omitted `id` is auto-assigned; on MongoDB the key must be supplied on every insert."],
        ["`required`", "The field must be non-null on insert."],
        ["`unique`", "The field must not contain duplicate non-null values."],
        ["`default <literal>`", "Falls back to the literal when the field is omitted on insert. The literal must match the column's own type."],
      ],
      caption: "Supported column constraints",
    },
    {
      type: "list",
      items: [
        "Constraint names are case-insensitive when parsed.",
        "A duplicate constraint on the same field is a parse error.",
        "`default` accepts an integer for `INT`, any number for `DECIMAL`, a string for `STRING`, and `true` or `false` for `BOOL`.",
        "`default` rejects lists, identifiers, and `null`.",
        "Unknown types and unknown constraints are parse errors, so a definition can never carry an unsupported name into an adapter.",
      ],
    },
    {
      type: "code",
      language: "plug",
      filename: "defaults.plug",
      code: `plug.create.table("restocks") {
    id: INT primary_key,
    product_id: INT required,
    units: INT default 10,
    note: STRING default "routine"
};

# Omitted units and note take their defaults.
plug.use("restocks");
plug.insert(product_id: 1);
plug.get(id, product_id, units, note);`,
    },
    {
      type: "heading",
      level: 2,
      text: "Naming rules and DDL errors",
    },
    {
      type: "paragraph",
      text:
        "Table and field names must match `[a-z_][a-z0-9_]*`: lowercase letters, digits, and underscores. Database names use the same rule. Invalid names fail with `Invalid <kind> name: <name>. Identifiers may only use lowercase letters, digits and underscores.`.",
    },
    {
      type: "table",
      headers: ["Mistake", "Error message"],
      rows: [
        ["Braced block missing", "`plug.create.table requires a braced block of column definitions.`"],
        ["No columns defined", "`Table must define at least one field.`"],
        ["Unknown type or constraint", "A parse error at the reported line."],
        ["Duplicate field or constraint", "A parse error at the reported line."],
        ["Chaining DDL with query calls", "Rejected; DDL cannot be combined with `where()`, `sort()`, `limit()`, aggregates, or joins."],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Adapter behavior for CREATE TABLE",
    },
    {
      type: "table",
      headers: ["Adapter", "Behavior"],
      rows: [
        [
          "Mock",
          "Stores the schema in memory, applies declared defaults for omitted fields, auto-assigns an omitted `id` above the current maximum, and rejects duplicate explicit `id` values. It validates field types but does not enforce `required` or `unique` constraints on insert.",
        ],
        [
          "PostgreSQL",
          "Runs a real `CREATE TABLE` statement. `INT primary_key` becomes `serial PRIMARY KEY`; `required` becomes `NOT NULL`, `unique` becomes `UNIQUE`, and defaults become SQL `DEFAULT` clauses applied server-side. Tables must not already exist.",
        ],
        [
          "MongoDB",
          "Creates a collection with a strict `$jsonSchema` validator (`additionalProperties: false`, with `_id` admitted as MongoDB's storage detail) and unique partial indexes for `primary_key` and `unique`. Existing collections are never overwritten. Defaults are registered only in the declaring session; validators cannot store defaults, so a later session does not apply them. Declaring a field named `_id` is rejected.",
        ],
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "MongoDB defaults do not persist",
      text:
        "On MongoDB, a declared `default` applies only to inserts within the session that declared the table. Once that session closes, a later session resolves the `$jsonSchema` validator, which carries no default metadata, so omitted optional fields become `null`.",
    },
    {
      type: "callout",
      variant: "note",
      title: "Mock constraint enforcement",
      text:
        "The mock adapter is an in-memory reference engine. It records all constraints in the schema, applies defaults, and enforces id assignment and duplicate ids, but only PostgreSQL and MongoDB enforce `required` and `unique` at write time.",
    },
    {
      type: "heading",
      level: 2,
      text: "Creating a database",
    },
    {
      type: "paragraph",
      text:
        "`plug.create.database(\"name\")` creates a separate database on the server. It validates the name and requires a connection. The statements after it still run against the database selected in `plug.connect(...)`.",
    },
    {
      type: "code",
      language: "plug",
      filename: "create-database.plug",
      code: `plug.create.database("shop");`,
    },
    {
      type: "table",
      headers: ["Adapter", "Behavior"],
      rows: [
        ["Mock", "Validates the database name and prints `Database created: <name>`. Its sample data lives in one in-memory world, so no separate database state is added."],
        ["PostgreSQL", "Opens a short-lived administrative connection to the server's `postgres` database and runs `CREATE DATABASE`. Duplicate names and insufficient privileges are reported as errors."],
        ["MongoDB", "Rejects the operation with `CREATE DATABASE is not supported by the MongoDB adapter. Connect to an existing database.`"],
      ],
    },
    {
      type: "paragraph",
      text:
        "Calling it without a single string argument fails with `plug.create.database requires a database name, e.g. plug.create.database(\"shop\").`.",
    },
    {
      type: "heading",
      level: 2,
      text: "Not implemented",
    },
    {
      type: "list",
      items: [
        "Alter table is not implemented.",
        "Index creation and management are not implemented as language statements; MongoDB creates unique indexes only as part of `plug.create.table`.",
        "Drop table, drop database, and other drop operations are not implemented.",
        "There are no migration or introspection commands.",
      ],
    },
    {
      type: "paragraph",
      text:
        "On PostgreSQL, querying existing tables works without any DDL because the adapter reads table schemas from `information_schema`. On MongoDB, existing collections get an inferred schema from a 100-document sample when no validator or session schema exists; see the [MongoDB adapter](/docs/adapters/mongodb) page.",
    },
  ],
};

export const errorsAndExecutionDoc: DocPageDefinition = {
  slug: "language/errors-and-execution",
  title: "Errors & Execution",
  description:
    "How Plug executes statements, handles failures, closes connections, and formats errors: line-numbered parse failures, runtime validation errors, and adapter errors.",
  lead:
    "Plug executes a script statement by statement in a single runtime session. There are no transactions or rollback across statements: a write that succeeded before an error remains applied. When a statement fails, execution stops, the error prints to stderr, and the connection closes.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Execution order and cleanup",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "The CLI reads the file and hands the source to the lexer and parser.",
        "The runtime executes each top-level statement in order.",
        "A statement may update the session's connection and selected collection, or produce output.",
        "When the last statement finishes, or when any statement throws, the runtime closes the active adapter connection in a `finally` block.",
        "The CLI prints any error as `Error: <message>` to stderr and exits with code `1`.",
      ],
    },
    {
      type: "callout",
      variant: "important",
      title: "No multi-statement rollback",
      text:
        "If a script performs an insert, an update, and then hits an error on a later statement, the insert and update are already applied. Structure scripts so validation-sensitive operations fail before destructive writes, or run them in separate steps you can review.",
    },
    {
      type: "heading",
      level: 2,
      text: "Connection lifecycle",
    },
    {
      type: "paragraph",
      text:
        "`plug.connect(...)` closes any existing connection before opening the new one. `plug.close()` releases the active connection and clears the selected collection. Calling `plug.connect(...)` again opens a fresh session. The runtime's automatic close means an explicit `plug.close()` is optional, but including it at the end of a script makes the lifecycle clear. The mock and PostgreSQL adapters treat closing twice as safe; the MongoDB adapter's `close()` is explicitly idempotent.",
    },
    {
      type: "code",
      language: "plug",
      filename: "lifecycle.plug",
      code: `plug.connect(host: "localhost", database: "mydb", username: "victor", password: "secret");
plug.use("users");
plug.get(name).limit(1);
plug.close();`,
    },
    {
      type: "heading",
      level: 2,
      text: "Error categories",
    },
    {
      type: "table",
      headers: ["Category", "When it happens", "Example"],
      rows: [
        ["Lex and parse errors", "Before execution, during tokenizing or parsing. Include a line number.", "`Error: line 3: Expected a value.`"],
        ["Language call-shape errors", "Runtime checks each statement's calls and arguments.", "`update() requires a where() condition.`"],
        ["Connection and selection errors", "A statement needs a connection or collection that is missing.", "`No database connection. Use plug.connect() first.`"],
        ["Schema validation errors", "Shared validation checks fields, types, joins, and aggregates against the adapter schema.", "`Unknown field: x`"],
        ["Type mismatch errors", "A literal or field type conflicts with the schema.", "`Type mismatch for field 'age'. Expected Integer but got String`"],
        ["Adapter errors", "The backend rejects a connection, query, write, or DDL operation.", "`Cannot connect to PostgreSQL database 'mydb' at localhost:5432: ...`"],
      ],
      caption: "Error categories you will encounter",
    },
    {
      type: "heading",
      level: 2,
      text: "Read and write error messages",
    },
    {
      type: "table",
      headers: ["Message", "Meaning"],
      rows: [
        ["`Unknown field: <field>`", "A field used in a projection, condition, sort, join, aggregate, or payload is not part of the collection schema."],
        ["`Ambiguous field: <field> (<a.field>, <b.field>)`", "A bare field name exists in multiple joined collections. Qualify it with a collection name."],
        ["`No database connection. Use plug.connect() first.`", "A query, write, or DDL statement ran without an open connection, or after `plug.close()`."],
        ["`No collection selected. Use plug.use() first.`", "A read or write ran before a collection was selected."],
        ["`Collection not found: <name>`", "The mock adapter has no such collection."],
        ["`Unknown collection: <name>`", "MongoDB could not find the named collection."],
        ["`Unknown driver: <name>. Available drivers: mock, postgres, postgresql, mongo, mongodb`", "The `driver` value passed to `plug.connect()` is not registered."],
        ["`connect() is missing '<param>'.`", "A required connection argument was omitted."],
        ["`Unknown connection parameter: <param>`", "A named argument to `plug.connect()` is not recognized."],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Parse errors and line numbers",
    },
    {
      type: "paragraph",
      text:
        "Lex and parse failures carry the source line where the problem was detected. Examples include a missing `;`, an unterminated string, an invalid literal, an unknown DDL type or constraint, and a malformed call. The CLI prints the message with the line number, for example:",
    },
    {
      type: "terminal",
      command: "plug check invalid.plug",
      output: "Error: line 3: Expected a value.",
      label: "Parse error (stderr)",
    },
    {
      type: "paragraph",
      text:
        "`plug check <file>` runs only tokenizing and parsing. It does not require a connection, does not validate schema fields or types, and does not catch runtime errors. Use `plug run` to exercise the full pipeline. See the [CLI Reference](/docs/cli).",
    },
    {
      type: "heading",
      level: 2,
      text: "Reading error output",
    },
    {
      type: "list",
      items: [
        "The CLI prints errors as a single first line beginning with `Error: `. Stack traces are not part of ordinary CLI output.",
        "Results and progress lines go to stdout; errors go to stderr.",
        "Exit code `0` means success, `1` means a file, parse, or runtime failure, and `2` means a usage error in how the CLI was invoked.",
        "When the runtime catches an error after a connection is open, it closes that connection before the process exits.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Debugging checklist",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "Run `plug check your-file.plug` first to catch syntax mistakes without touching a database.",
        "Confirm `plug.connect(...)` appears before any query or DDL, and check the driver name and required parameters.",
        "Confirm `plug.use(\"collection\")` appears before reads and writes, and only before DDL if you intentionally want to select one.",
        "Verify field names against the collection schema; on PostgreSQL the table must exist, and on MongoDB a missing or mixed-type field may not be inferred.",
        "Check literal types against the schema: strings need double quotes, numbers are unquoted, booleans are `true`/`false`, and absence is `null`.",
        "Remember that joins cannot be combined with aggregates or writes.",
      ],
    },
  ],
};
