import type { DocPageDefinition } from "./types";

export const databaseConnectionsDoc: DocPageDefinition = {
  slug: "database-connections",
  title: "Database Connections",
  description:
    "Configure plug.connect(), choose a registered adapter driver, understand connection lifecycle and collection selection, and find adapter-specific requirements.",
  lead:
    "A Plug script talks to one database at a time through an adapter chosen by the `driver` argument of `plug.connect(...)`. The language is identical across adapters; connection details and backend capabilities differ and are documented on each adapter page.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Opening a connection",
    },
    {
      type: "paragraph",
      text:
        "`plug.connect(...)` accepts named arguments only, with the shape `name: value`. The runtime validates argument names and types before delegating to the adapter. On success the runtime prints `Connection successful.`; adapter-specific connection output may appear before it.",
    },
    {
      type: "code",
      language: "plug",
      filename: "connect-mock.plug",
      code: `# driver defaults to "mock" when omitted.
plug.connect(
    host: "localhost",
    port: 5432,
    database: "mydb",
    username: "victor",
    password: "secret"
);`,
    },
    {
      type: "heading",
      level: 2,
      text: "Connection parameters",
    },
    {
      type: "table",
      headers: ["Parameter", "Required", "Type", "Default", "Meaning"],
      rows: [
        ["`driver`", "Optional", "String", '`"mock"`', "Registered adapter name. See the driver table below."],
        ["`host`", "Required", "String", "—", "Server hostname or address."],
        ["`port`", "Optional", "Whole number", "`5432`", "Server port. The default is `5432` for every driver, including MongoDB."],
        ["`database`", "Required", "String", "—", "Database name passed to the adapter."],
        ["`username`", "Required", "String", "—", "Username string."],
        ["`password`", "Required", "String", "—", "Password string."],
      ],
      caption: "Arguments accepted by plug.connect()",
    },
    {
      type: "callout",
      variant: "important",
      title: "Positional arguments are rejected",
      text:
        "Write `plug.connect(host: \"localhost\", ...)`, not `plug.connect(\"localhost\", ...)`. A call with a positional argument fails with `connect() requires named arguments.`.",
    },
    {
      type: "paragraph",
      text:
        "Even when an adapter does not use every field (for example, the mock adapter does not authenticate), all five parameters other than `driver` and `port` must still be supplied. The username and password may be empty strings for adapters and servers that allow them.",
    },
    {
      type: "heading",
      level: 2,
      text: "Connection errors",
    },
    {
      type: "table",
      headers: ["Situation", "Error message"],
      rows: [
        ["A required parameter is omitted", "`connect() is missing '<param>'.`"],
        ["An unrecognized parameter name is used", "`Unknown connection parameter: <name>`"],
        ["A string parameter receives a non-string", "`<param> must be a string.`"],
        ["`port` receives a non-number", "`port must be a number.`"],
        ["Positional arguments are used", "`connect() requires named arguments.`"],
        ["The driver is not registered", "`Unknown driver: <name>. Available drivers: mock, postgres, postgresql, mongo, mongodb`"],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Choosing a driver",
    },
    {
      type: "table",
      headers: ["Driver value", "Adapter", "Default port", "Preview notes"],
      rows: [
        ["`mock`", "In-memory mock", "`5432`", "Default when `driver` is omitted. No server required."],
        ["`postgres` or `postgresql`", "PostgreSQL (JDBC)", "`5432`", "Connect to an existing PostgreSQL server and database."],
        ["`mongo` or `mongodb`", "MongoDB (sync driver)", "`5432`", "Pass `port: 27017` (or your server's port) explicitly."],
      ],
      caption: "Registered driver names in this release",
    },
    {
      type: "paragraph",
      text:
        "All database logic is selected through this registry. The core runtime and language do not contain PostgreSQL- or MongoDB-specific syntax; there are no other drivers in this preview, including no SQLite or PlugDB driver.",
    },
    {
      type: "heading",
      level: 2,
      text: "Adapter-specific requirements",
    },
    {
      type: "table",
      headers: ["Adapter", "What you need before connecting", "Details"],
      rows: [
        [
          "Mock",
          "Nothing. Seeded `users`, `orders`, and `inventory` collections are available immediately.",
          "[Mock adapter](/docs/adapters/mock)",
        ],
        [
          "PostgreSQL",
          "A reachable server, an existing database, valid credentials, and existing tables for reads and writes unless you create them with `plug.create.table(...)`.",
          "[PostgreSQL adapter](/docs/adapters/postgresql)",
        ],
        [
          "MongoDB",
          "A reachable MongoDB server and an existing database. Collections are created with `plug.create.table(...)` or must already exist. Empty username means no authentication.",
          "[MongoDB adapter](/docs/adapters/mongodb)",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Connection lifecycle",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "**Connect:** `plug.connect(...)` closes any existing connection first, creates the adapter named by `driver`, connects and probes it, then stores the active connection context.",
        "**Select a collection:** `plug.use(\"name\")` records the collection for later read and write statements. DDL does not require a collection.",
        "**Execute statements:** queries, writes, and DDL run against the active connection. Calling any of them with no connection fails with `No database connection. Use plug.connect() first.`.",
        "**Close:** `plug.close()` closes the adapter connection and clears the selected collection. Calling it with no open connection is a no-op.",
        "**Automatic close:** when a script finishes or fails, the runtime closes the active connection in a `finally` block. Explicit `plug.close()` is optional but makes intent clear.",
      ],
    },
    {
      type: "code",
      language: "plug",
      filename: "lifecycle.plug",
      code: `plug.connect(driver: "mock", host: "localhost", port: 5432,
             database: "mydb", username: "victor", password: "secret");
plug.use("users");
plug.get(name, country).limit(2);
plug.close();

# After close(), statements need a new connection.
plug.connect(host: "localhost", database: "mydb", username: "victor", password: "secret");
plug.use("orders");
plug.get(id, total).limit(2);`,
    },
    {
      type: "paragraph",
      text:
        "Calling `plug.connect(...)` a second time closes the previous connection first. If the new connection attempt fails, the previous connection has already been closed.",
    },
    {
      type: "heading",
      level: 2,
      text: "Collection selection",
    },
    {
      type: "paragraph",
      text:
        "`plug.use(\"name\")` must be called after connecting. It prints `Using collection: <name>`. Reads and writes fail without a selected collection with `No collection selected. Use plug.use() first.`. `plug.close()` clears the selection, so after reconnecting you must call `plug.use(...)` again.",
    },
    {
      type: "code",
      language: "plug",
      filename: "use.plug",
      code: `plug.use("users");
plug.get(name).where((country, EQ, "Ghana")).limit(2);`,
    },
    {
      type: "table",
      headers: ["Mistake", "Error message"],
      rows: [
        ["`plug.use()` or `plug.use(\"a\", \"b\")`", "`use() expects exactly one argument.`"],
        ["`plug.use(\"\")` or whitespace", "`use() requires a collection name.`"],
        ["`plug.use(...)` with no open connection", "`No database connection. Use plug.connect() first.`"],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Switching databases in a script",
    },
    {
      type: "paragraph",
      text:
        "The script grammar does not have a `switch` statement. To change drivers or database settings inside one script, call `plug.connect(...)` again with the new parameters, then call `plug.use(...)` for a collection in the new database. In practice, keeping one connection per script is simpler.",
    },
    {
      type: "heading",
      level: 2,
      text: "Examples by driver",
    },
    {
      type: "code",
      language: "plug",
      filename: "postgres-connect.plug",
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
      type: "code",
      language: "plug",
      filename: "mongo-connect.plug",
      code: `# MongoDB scripts must set port explicitly; 5432 is the default.
plug.connect(
    driver: "mongo",
    host: "localhost",
    port: 27017,
    database: "plugdb",
    username: "",
    password: ""
);`,
    },
    {
      type: "paragraph",
      text:
        "For details on schema behavior, supported types, transactions, and adapter limitations, continue to the [Mock](/docs/adapters/mock), [PostgreSQL](/docs/adapters/postgresql), and [MongoDB](/docs/adapters/mongodb) adapter pages.",
    },
  ],
};

export const mockAdapterDoc: DocPageDefinition = {
  slug: "adapters/mock",
  title: "Mock Adapter",
  description:
    "The in-memory mock adapter: zero-configuration seeded data, supported operations, output, practical examples, and limitations.",
  lead:
    "The mock adapter is Plug's in-memory reference engine and the default when `plug.connect(...)` omits `driver`. It ships with seeded `users`, `orders`, and `inventory` collections so every language feature can be exercised without a database server.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Connection target",
    },
    {
      type: "paragraph",
      text:
        "The mock adapter ignores authentication and server settings for behavior, but the runtime still requires the standard connection parameters. Its connection method prints the values it received, followed by the runtime's confirmation line:",
    },
    {
      type: "terminal",
      command: "plug run hello.plug",
      output: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.`,
      label: "Mock connection output",
    },
    {
      type: "list",
      items: [
        "`driver` is optional and defaults to `\"mock\"`. Passing `driver: \"mock\"` explicitly is equivalent.",
        "No server, network port, or credentials are validated by the mock beyond the runtime's argument shape checks.",
        "The password is not printed.",
      ],
    },
    {
      type: "code",
      language: "plug",
      filename: "connect.plug",
      code: `plug.connect(
    driver: "mock",
    host: "localhost",
    port: 5432,
    database: "mydb",
    username: "victor",
    password: "secret"
);`,
    },
    {
      type: "heading",
      level: 2,
      text: "Seeded data",
    },
    {
      type: "paragraph",
      text:
        "The mock starts each program with built-in sample collections. You can query, join, aggregate, insert, update, and delete records in them, and create new tables with DDL.",
    },
    {
      type: "table",
      headers: ["Collection", "Rows", "Fields"],
      rows: [
        [
          "`users`",
          "20",
          "`id` (integer), `name` (string), `age` (integer), `email` (string, nullable), `balance` (integer), `active` (boolean), `country` (string), `role` (string)",
        ],
        ["`orders`", "13", "`id` (integer), `user_id` (integer, nullable), `product` (string), `total` (integer)"],
        ["`inventory`", "5", "`id` (integer), `order_id` (integer), `product` (string), `stock` (integer)"],
      ],
      caption: "Built-in mock collections",
    },
    {
      type: "list",
      items: [
        "Users include Alex (id `3`), whose `email` is `null`; use Alex to try `IS NULL`, `EQ null`, and null-skipping aggregates.",
        "Some users have no matching orders; with inner-join semantics they disappear from joined results.",
        "Order `13` (Gift card) has a `null` `user_id`, so it does not match any user in a join.",
        "Balances are integers, so `SUM(balance)` returns `590700` and `AVG(balance)` returns `29535.0` on the untouched data.",
        "`COUNT = 11` for users in Ghana on the untouched data.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Supported operations",
    },
    {
      type: "table",
      headers: ["Feature", "Support"],
      rows: [
        ["Reads (`get`, `where`, `and`, `or`, `sort`, `limit`)", "Fully supported in memory."],
        ["Joins (`join`)", "Inner joins executed as nested-loop joins; multiple sequential joins supported."],
        ["Aggregates (`count`, `sum`, `avg`, `min`, `max`)", "Fully supported with SQL-style null and empty-set semantics."],
        ["Writes (`insert`, `update`, `delete`)", "Fully supported; updates and deletes require a condition."],
        ["DDL (`create.table`, `create.database`)", "Supported in memory; details below."],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Practical examples",
    },
    {
      type: "code",
      language: "plug",
      filename: "filter-sort-limit.plug",
      code: `plug.connect(host: "localhost", port: 5432, database: "mydb", username: "victor", password: "secret");
plug.use("users");

plug.get(name, balance)
    .where((country, EQ, "Ghana"))
    .sort(balance, DESC)
    .limit(2);`,
    },
    {
      type: "terminal",
      command: "plug run filter-sort-limit.plug",
      output: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
Records found: 2
{name=Thomas, balance=91000}
{name=James, balance=68000}`,
      label: "Output",
    },
    {
      type: "code",
      language: "plug",
      filename: "join.plug",
      code: `plug.connect(host: "localhost", database: "mydb", username: "victor", password: "secret");
plug.use("users");

plug.get(name, orders.total)
    .join(orders, on: (users.id, EQ, orders.user_id))
    .where((country, EQ, "Ghana"))
    .sort(orders.total, DESC)
    .limit(3);`,
    },
    {
      type: "code",
      language: "plug",
      filename: "write-and-verify.plug",
      code: `plug.connect(host: "localhost", database: "mydb", username: "victor", password: "secret");
plug.use("users");

# Omitted id is assigned above the current maximum.
plug.insert(name: "Kwame", age: 22, balance: 500, active: true, country: "Ghana", role: "student");
plug.get(id, name).where((name, EQ, "Kwame"));

plug.update(balance: 777).where((name, EQ, "Kwame"));
plug.delete().where((name, EQ, "Kwame"));`,
    },
    {
      type: "heading",
      level: 2,
      text: "DDL on the mock",
    },
    {
      type: "paragraph",
      text:
        "`plug.create.table(\"...\")` registers a new in-memory collection and schema. Declared `default` values are applied when an omitted field is inserted, and an omitted `id` is assigned above the highest existing integer `id`. Explicit duplicate `id` values fail with `Duplicate id: <N>`. The mock does not enforce `required` or `unique` constraints at insert time; PostgreSQL and MongoDB do.",
    },
    {
      type: "paragraph",
      text:
        "`plug.create.database(\"name\")` validates the identifier and prints `Database created: <name>`. The mock keeps one in-memory data world, so creating a database does not create or switch to separate state. More schema operations such as alter, indexes, and drop are not implemented.",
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
};

plug.use("products");
plug.insert(name: "Laptop", category: "electronics", price: 450.0);
plug.insert(name: "Book", category: "media");
plug.get(id, name, price, active).sort(id, ASC);`,
    },
    {
      type: "heading",
      level: 2,
      text: "Limitations",
    },
    {
      type: "list",
      items: [
        "Data is in memory only. Records inserted or updated by a script exist for that program run and are not persisted to disk.",
        "Seeded data and changes are not shared with PostgreSQL or MongoDB; the mock is a self-contained reference backend.",
        "`required` and `unique` constraints are recorded but not enforced on insert by the mock. Only explicit id duplication is rejected.",
        "`plug.create.database(...)` has no separate-database effect on the mock.",
        "Alter table, index statements, and drop operations are not implemented.",
        "No authentication or TLS is performed; connection settings are echoed for inspection only.",
      ],
    },
    {
      type: "paragraph",
      text:
        "For a comparison of adapter behavior, see [Database Connections](/docs/database-connections), [PostgreSQL](/docs/adapters/postgresql), and [MongoDB](/docs/adapters/mongodb).",
    },
  ],
};
