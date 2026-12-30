import type { DocPageDefinition } from "./types";

export const postgresAdapterDoc: DocPageDefinition = {
  slug: "adapters/postgresql",
  title: "PostgreSQL Adapter",
  description:
    "Connect Plug to PostgreSQL over JDBC: configuration, schema introspection, type mapping, supported operations, examples, and limitations.",
  lead:
    "The PostgreSQL adapter compiles Plug plans into single parameterized SQL statements executed over JDBC. It uses the bundled PostgreSQL JDBC driver, introspects table schemas from `information_schema`, and supports reads, joins, aggregates, writes, and DDL.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Connection target and configuration",
    },
    {
      type: "paragraph",
      text:
        "Set `driver` to `\"postgres\"` or its spelled-out alias `\"postgresql\"`. Provide the host, port, database name, username, and password of a reachable PostgreSQL server. The default port is `5432`.",
    },
    {
      type: "code",
      language: "plug",
      filename: "postgres.plug",
      code: `plug.connect(
    driver: "postgres",
    host: "localhost",
    port: 5432,
    database: "plugdb",
    username: "postgres",
    password: "your-password"
);`,
    },
    {
      type: "table",
      headers: ["Parameter", "Requirement"],
      rows: [
        ["`driver`", "`\"postgres\"` or `\"postgresql\"`."],
        ["`host`", "Hostname or IP address of the PostgreSQL server."],
        ["`port`", "Optional; defaults to `5432`."],
        ["`database`", "An existing database on the server, unless you create one with `plug.create.database(...)` first."],
        ["`username` / `password`", "Credentials accepted by the server."],
      ],
    },
    {
      type: "paragraph",
      text:
        "The adapter opens the connection and runs a simple `SELECT 1` probe. If it cannot connect, the error reads `Cannot connect to PostgreSQL database '<database>' at <host>:<port>: <driver message>`.",
    },
    {
      type: "callout",
      variant: "note",
      title: "Connection parameters are deliberately small",
      text:
        "`ConnectionConfig` carries only driver, host, port, database, username, and password. There are no separate SSL, schema, or connection-string parameters in this preview. The adapter uses the PostgreSQL JDBC driver's standard local connection behavior.",
    },
    {
      type: "heading",
      level: 2,
      text: "Schema requirements",
    },
    {
      type: "paragraph",
      text:
        "For reads and writes, the table must already exist in the connected database, or you must create it earlier in the same script with `plug.create.table(...)`. On `plug.use(\"table\")` the adapter reads the table's columns and types from `information_schema` and caches them for the session. Plug does not migrate tables automatically.",
    },
    {
      type: "list",
      items: [
        "An unknown table fails with a collection error.",
        "Unknown fields and type mismatches fail through shared `QueryValidation` before SQL runs.",
        "Table and field names must use PostgreSQL's unquoted lowercase identifier convention (`[a-z_][a-z0-9_]*`) to pass adapter validation and reach SQL safely.",
        "Column and table names are resolved against the introspected schema; values are never interpolated into SQL.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Supported column types",
    },
    {
      type: "paragraph",
      text:
        "PostgreSQL column types map into Plug's four value types. Any other column type is rejected when the table schema is read at `plug.use(...)` time.",
    },
    {
      type: "table",
      headers: ["PostgreSQL type", "Plug type"],
      rows: [
        ["`smallint`, `integer`", "Integer"],
        ["`bigint`", "Integer"],
        ["`real`, `double precision`, `numeric`, `decimal`", "Decimal"],
        ["`boolean`", "Boolean"],
        ["`varchar`, `text`, `character`", "String"],
      ],
      caption: "PostgreSQL to Plug type mapping",
    },
    {
      type: "callout",
      variant: "warning",
      title: "Unsupported column types fail at use time",
      text:
        "Tables containing columns of other types (for example `date`, `timestamp`, `json`, `uuid`, or arrays) are rejected when selected. Only tables whose columns all map to the types above can be queried through Plug in this preview.",
    },
    {
      type: "heading",
      level: 2,
      text: "Supported operations",
    },
    {
      type: "table",
      headers: ["Operation", "How it compiles"],
      rows: [
        ["Ordinary reads", "One `SELECT` with projection, `WHERE`, `ORDER BY`, and `LIMIT`."],
        ["Joins", "Explicit `INNER JOIN ... ON ...` matching the `join(on:)` key tuple."],
        ["Aggregates", "`COUNT(*)`, `SUM(col)`, `AVG(col)`, `MIN(col)`, `MAX(col)`; SQL `NULL` on an empty match set maps to Plug's `null`."],
        ["Inserts", "`INSERT INTO t (cols) VALUES (?)`; an omitted `id` is left out of the column list so a `serial` or identity column fills it server-side."],
        ["Updates and deletes", "Parameterized `UPDATE` / `DELETE` with a mandatory `WHERE` condition."],
        ["`plug.create.table(...)`", "Runs `CREATE TABLE` with the mapped column types and constraints."],
        ["`plug.create.database(...)`", "Opens a short-lived administrative connection to the server's `postgres` database and runs `CREATE DATABASE`."],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Operator and value compilation",
    },
    {
      type: "list",
      items: [
        "All condition and payload values bind as `?` parameters over JDBC; script values never become part of SQL text.",
        "`EQ` and `NE` become `=` and `<>`; `GT`, `GTE`, `LT`, and `LTE` become the matching comparison operators.",
        "`IN` compiles to `= ANY(?)`.",
        "`CONTAINS` compiles to a `LIKE '%value%'` with `%`, `_`, and `\\` escaped.",
        "`BETWEEN` compiles to `BETWEEN ? AND ?`.",
        "`LIKE` compiles to SQL `LIKE` with the same whole-string, case-sensitive wildcard behavior.",
        "`IS NULL` and `IS NOT NULL` map directly.",
        "`AND`, `OR`, and `NOT` compile with explicit parentheses so SQL precedence cannot re-group the left-to-right folding from a flat chain.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "DDL behavior",
    },
    {
      type: "paragraph",
      text:
        "`plug.create.table(\"name\") { ... }` maps `INT` to `integer` (or `serial` when marked `primary_key`), `DECIMAL` to `double precision`, `STRING` to `text`, and `BOOL` to `boolean`. `primary_key` adds `PRIMARY KEY`; `required` adds `NOT NULL`; `unique` adds `UNIQUE`; `default` adds a typed SQL `DEFAULT` clause executed server-side. Tables must not already exist.",
    },
    {
      type: "code",
      language: "plug",
      filename: "create-table.plug",
      code: `plug.connect(driver: "postgres", host: "localhost", port: 5432,
             database: "plugdb", username: "postgres", password: "your-password");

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
plug.get(id, name, price, active).sort(id, ASC);`,
    },
    {
      type: "paragraph",
      text:
        "`plug.create.database(\"shop\")` creates a database on the server but does not change the database used by the current connection. A duplicate database name or insufficient privileges produces an adapter error.",
    },
    {
      type: "heading",
      level: 2,
      text: "Practical examples",
    },
    {
      type: "code",
      language: "plug",
      filename: "postgres-queries.plug",
      code: `plug.use("users");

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
plug.get().sum(balance);

# No id supplied: left to the serial/identity column.
plug.insert(name: "Kwame", age: 22, email: "kwame@gmail.com",
            balance: 500, active: true, country: "Ghana", role: "student");
plug.update(balance: 777).where((name, EQ, "Kwame"));
plug.delete().where((name, EQ, "Kwame"));`,
    },
    {
      type: "paragraph",
      text:
        "An explicit `id:` is duplicate-checked before insert and also against a unique-violation race, producing `Duplicate id: <N>` when the key exists. On the PostgreSQL adapter, `sum` over an integer column yields an integer and over a decimal column a decimal, matching the mock's aggregate typing.",
    },
    {
      type: "heading",
      level: 2,
      text: "Limitations",
    },
    {
      type: "list",
      items: [
        "There are no automatic migrations. Tables must already exist or be created with `plug.create.table(...)`.",
        "Only tables whose columns all use the mapped types can be queried; unsupported column types fail at `plug.use(...)`.",
        "Each statement is one SQL statement. There are no multi-statement transactions or rollback controls in the language.",
        "Only lowercase unquoted identifiers following `[a-z_][a-z0-9_]*` are supported for table names in scripts.",
        "Alter table, index statements, and drop operations are not implemented.",
        "There are no connection options for SSL, schema selection, or connection strings in this preview.",
        "Aggregates cannot be combined with joins, sort, limit, or writes.",
      ],
    },
    {
      type: "paragraph",
      text:
        "To target the same scripts at other backends, see [Database Connections](/docs/database-connections), the [Mock adapter](/docs/adapters/mock), and the [MongoDB adapter](/docs/adapters/mongodb).",
    },
  ],
};

export const mongoAdapterDoc: DocPageDefinition = {
  slug: "adapters/mongodb",
  title: "MongoDB Adapter",
  description:
    "Connect Plug to MongoDB with the sync driver: configuration, schema resolution, type mapping, reads, joins, aggregates, writes, DDL, and limitations.",
  lead:
    "The MongoDB adapter executes the same Plug grammar against MongoDB collections. Ordinary reads compile to `find()`, joined reads to `$lookup`/`$unwind`, aggregates to `$match`/`$group`, writes to BSON filters and modifiers, and `CREATE TABLE` to a strict `$jsonSchema` validator with unique indexes.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Connection target and configuration",
    },
    {
      type: "paragraph",
      text:
        "Set `driver` to `\"mongo\"` or `\"mongodb\"`. The default port in `plug.connect(...)` is `5432` for every driver, so MongoDB scripts must pass the MongoDB port explicitly, usually `port: 27017`.",
    },
    {
      type: "code",
      language: "plug",
      filename: "mongo-connect.plug",
      code: `plug.connect(
    driver: "mongo",
    host: "localhost",
    port: 27017,
    database: "plugdb",
    username: "",
    password: ""
);`,
    },
    {
      type: "table",
      headers: ["Setting", "Behavior"],
      rows: [
        ["`driver`", "`\"mongo\"` or `\"mongodb\"`."],
        ["`host` / `port`", "Server address. Pass `port: 27017` (or your server's port) explicitly because the CLI default is `5432`."],
        ["`database`", "Database to connect to. The database must already exist when collections are accessed; `CREATE DATABASE` is not supported."],
        ["`username`", "Blank (`\"\"`) means connect without authentication. A non-blank username builds a credential for the selected database."],
        ["`password`", "Ignored when `username` is blank; otherwise used with the credential."],
      ],
    },
    {
      type: "paragraph",
      text:
        "The client is built from the configured host and port with 3-second server-selection, connect, and read timeouts, followed by a `ping` probe. Connection failures read `Cannot connect to MongoDB database '<database>' at <host>:<port>: <message>`. The bundled MongoDB driver logs only warnings and errors by default, so connection-pool and command progress do not clutter script output.",
    },
    {
      type: "callout",
      variant: "important",
      title: "Authentication source",
      text:
        "There is no separate `authSource` parameter in this preview. When `username` is non-blank, the credential authenticates against the database named in `plug.connect(...)`. Leave both `username` and `password` empty for an unauthenticated local server.",
    },
    {
      type: "heading",
      level: 2,
      text: "Schema resolution for collections",
    },
    {
      type: "paragraph",
      text:
        "MongoDB collections are schemaless, so Plug resolves an effective schema before validating any query or write. Resolution is layered, strongest first:",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "**Session-declared table definition.** A collection created earlier in the same session with `plug.create.table(...)` uses that definition outright. It is never merged with anything else, and its constraints and defaults are preserved.",
        "**`$jsonSchema` validator.** If the collection has a validator, it is treated as the complete declared schema. `_id` is MongoDB storage detail and is not exposed as a Plug field. Malformed validators fail with `Malformed $jsonSchema validator ...`.",
        "**Inferred sample.** Otherwise the adapter samples 100 documents and infers fields and types. It drops `_id`, unsupported BSON types, only-null fields, mixed-type fields, and numbers that cannot be represented exactly. Unknown or untypable fields stay unknown.",
      ],
    },
    {
      type: "paragraph",
      text:
        "Resolved schemas are cached per session. Declaring a schema with `create.table` discards any earlier inference for that collection, and `plug.close()` clears the cache. A missing collection fails with `Unknown collection: <name>`.",
    },
    {
      type: "heading",
      level: 2,
      text: "Type mapping and exactness",
    },
    {
      type: "table",
      headers: ["BSON type", "Plug type / rule"],
      rows: [
        ["`Int32`", "Integer."],
        ["`Int64`", "Integer when every value fits the 32-bit int range; Double when every value is exactly representable as a double (`|v| <= 2^53`); otherwise the field is omitted from an inferred schema."],
        ["`Decimal128`", "Double only when the decimal round-trips exactly; inexact values are omitted from inference."],
        ["`String`", "String."],
        ["`Boolean`", "Boolean."],
        ["Unsupported types", "Nested documents, arrays, `ObjectId`, dates, binary, regex, and mixed families are omitted from inferred schemas."],
        ["`null`", "Stays null for every type; nullability comes from the schema or validator."],
      ],
      caption: "BSON to Plug type mapping",
    },
    {
      type: "paragraph",
      text:
        "Once a schema type is established, decoding fails closed: an out-of-range or inexact stored value raises a `PlugException` naming the field, value, and stored class rather than rounding it.",
    },
    {
      type: "heading",
      level: 2,
      text: "Supported operations",
    },
    {
      type: "table",
      headers: ["Feature", "How it executes", "Notes"],
      rows: [
        ["Ordinary reads", "A real `find()` with compiled filter, projection, sort, and limit.", "`limit(0)` returns no rows before calling the driver."],
        ["Joins", "Pipeline-form `$lookup` with `let`/`$expr`, followed by `$unwind`.", "Inner-join semantics; multiple sequential joins supported."],
        ["Aggregates", "Combined `$match` followed by `$group` with `_id: null`.", "Scoped by `where()`; cannot combine with joins, sort, or limit."],
        ["Inserts", "Single-document insert with schema validation and defaults.", "Requires an explicit non-null primary key; does not generate integer ids."],
        ["Updates and deletes", "Compiled BSON filter with a mandatory `where()` condition.", "Update sets only supplied fields and never applies insert defaults."],
        ["`plug.create.table(...)`", "Creates a collection with a strict `$jsonSchema` validator and unique partial indexes.", "Never overwrites an existing collection."],
        ["`plug.create.database(...)`", "Not supported.", "Rejected with the message below."],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Read and filter semantics",
    },
    {
      type: "list",
      items: [
        "`EQ null` and `IS NULL` match only fields that are explicitly present with a `null` value, never missing fields. Plug's writes store omitted schema fields as explicit `null` to keep this distinction consistent.",
        "`NE` excludes both `null` and missing fields.",
        "`IN` drops `null` items from its list; an empty or all-null list matches nothing.",
        "`BETWEEN` with a `null` bound matches nothing. Bounds are inclusive.",
        "`LIKE` compiles to a whole-string, case-sensitive regex implementing SQL `%` and `_` wildcards; `CONTAINS` is an escaped literal substring regex.",
        "Nested `AND`/`OR`/`NOT` maps to `$and`/`$or`/`$nor`, and flat chains fold strictly left to right.",
        "`limit(0)` is encoded as a match-nothing filter because MongoDB's own `limit(0)` means unbounded.",
      ],
    },
    {
      type: "code",
      language: "plug",
      filename: "mongo-reads.plug",
      code: `plug.use("mongo_people");

plug.get(name, age, balance)
    .where((age, GTE, 30))
    .sort(balance, DESC)
    .limit(1);

plug.get(name, mongo_orders.total)
    .join(mongo_orders, on: (mongo_people.id, EQ, mongo_orders.person_id))
    .sort(mongo_orders.total, ASC);

plug.get().where((age, GTE, 30)).count();
plug.get().sum(balance);
plug.get().avg(age);
plug.get().min(age);
plug.get().max(balance);`,
    },
    {
      type: "heading",
      level: 2,
      text: "Joins and aggregates",
    },
    {
      type: "paragraph",
      text:
        "Joined reads compile each join to a pipeline-form `$lookup` with guarded equality on both key sides (so null and missing keys never match), followed by `$unwind`. All joins run before one combined `$match`, then `$project`, `$sort`, and `$limit` follow. Joined collections use internal aliases and never appear as extra fields in results.",
    },
    {
      type: "paragraph",
      text:
        "Aggregates compile to one combined `$match` and a `$group` with `_id: null`. `COUNT` uses `$sum: 1`; `SUM`, `AVG`, `MIN`, and `MAX` use the matching MongoDB accumulators. Empty matches return `0` for `COUNT` and `null` for the others. MongoDB returns `0` for a sum of all-null or missing values, so the adapter tracks non-null numeric inputs and returns `null` to match SQL semantics. Integer sums stay integers and fail on 32-bit overflow; `AVG` is always a decimal; `MIN`/`MAX` preserve the field's Plug type.",
    },
    {
      type: "heading",
      level: 2,
      text: "Writes",
    },
    {
      type: "paragraph",
      text:
        "Every write resolves the effective schema and validates fields and types before calling the driver. `insert()` applies declared defaults for omitted fields (only while the session's table definition is known), requires an explicit non-null primary key, enforces required fields after defaults, and stores every other omitted schema field as an explicit BSON `null`. Explicit values and explicit `null`s are never replaced by defaults.",
    },
    {
      type: "code",
      language: "plug",
      filename: "mongo-create-and-insert.plug",
      code: `plug.create.table("mongo_people") {
    id: INT primary_key,
    name: STRING required,
    email: STRING unique,
    age: INT,
    balance: DECIMAL default 0.0,
    active: BOOL
};

plug.use("mongo_people");

# MongoDB requires the primary key on every insert.
plug.insert(id: 1, name: "Alex", email: "alex@example.com", age: 30, active: true);

# Omitted balance picks up 0.0 in this session; omitted optional fields become null.
plug.get(name, age, balance).where((id, EQ, 1));`,
    },
    {
      type: "list",
      items: [
        "`insert` without the primary key or with a `null` primary key fails with `Missing primary key: <field>`.",
        "`update` sets only the supplied fields and returns the number of matched documents; it never applies insert defaults.",
        "`delete` returns the number of deleted documents.",
        "Driver duplicate-key errors are translated: primary-key duplicates report as `Duplicate id: <value>` where applicable, and other unique-constraint violations are translated to Plug errors.",
        "Other write failures become `INSERT failed: ...`, `UPDATE failed: ...`, or `DELETE failed: ...`.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "DDL on MongoDB",
    },
    {
      type: "paragraph",
      text:
        "`plug.create.table(...)` creates a new collection with a strict, error-action `$jsonSchema` validator: `INT` maps to BSON `int`, `DECIMAL` to `double`, `STRING` to `string`, and `BOOL` to `bool`. `additionalProperties: false` rejects unknown fields, `_id` is admitted as MongoDB's storage `objectId`, optional fields also admit `null`, and `required` or `primary_key` fields do not. `primary_key` and `unique` become unique partial indexes on `$type` so null and missing values do not collide.",
    },
    {
      type: "list",
      items: [
        "Existing collections are never overwritten; creation fails if the collection already exists.",
        "If an index build fails, the adapter drops the newly created collection best-effort and reports the error.",
        "The schema is registered in the session resolver only after every creation step succeeds.",
        "`default` is session metadata only. MongoDB validators cannot apply defaults, so none is persisted in the validator. A later session that resolves the validator will not apply defaults, and omitted optional fields become `null`.",
        "Declaring a field named `_id` is rejected because it is reserved by MongoDB.",
        "`plug.create.database(...)` is rejected with `CREATE DATABASE is not supported by the MongoDB adapter. Connect to an existing database.`",
        "Other schema operations (alter, indexes, drop) are not supported and report an error rather than succeeding silently.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Practical example",
    },
    {
      type: "code",
      language: "plug",
      filename: "mongo.plug",
      code: `plug.connect(driver: "mongo", host: "localhost", port: 27017,
             database: "plugdb", username: "", password: "");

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
plug.update(age: 31, balance: 120.5).where((id, EQ, 1));

plug.get(name, mongo_orders.total)
    .join(mongo_orders, on: (mongo_people.id, EQ, mongo_orders.person_id))
    .sort(mongo_orders.total, ASC);

plug.get().where((age, GTE, 30)).count();
plug.get().sum(balance);

plug.delete().where((id, EQ, 1));
plug.close();`,
    },
    {
      type: "heading",
      level: 2,
      text: "Limitations",
    },
    {
      type: "list",
      items: [
        "`plug.create.database(...)` is not supported; connect to an existing database.",
        "Inserts require an explicit non-null primary key. MongoDB does not auto-generate integer ids.",
        "Defaults declared in `plug.create.table(...)` apply only to inserts in the declaring session.",
        "Schema inference samples at most 100 documents. Fields that are missing from the sample, only null, mixed-type, or not exactly representable are treated as unknown.",
        "Nested documents and arrays are not part of Plug's value types and are omitted from inferred schemas.",
        "There is no `authSource` parameter; non-blank credentials authenticate against the selected database.",
        "No multi-document transactions are exposed by the language; writes and reads execute as individual operations.",
        "Alter table, index statements, and drop operations are not implemented.",
      ],
    },
    {
      type: "paragraph",
      text:
        "For the shared connection rules, see [Database Connections](/docs/database-connections). For relational backends, see the [PostgreSQL adapter](/docs/adapters/postgresql).",
    },
  ],
};
