import { release } from "@/data/release";
import type { DocPageDefinition } from "./types";

const msi = release.downloads[0];
const zip = release.downloads[1];

export const installationDoc: DocPageDefinition = {
  slug: "getting-started/installation",
  title: "Installation",
  description:
    "Install the Windows preview of Plug with the MSI installer or portable ZIP, verify the CLI, and find build-from-source details.",
  lead:
    "The published preview of Plug ships for Windows x64 in two forms: an MSI installer and a portable ZIP. Both bundle a private Java runtime, so no separate Java installation is required to run the packaged CLI.",
  blocks: [
    {
      type: "callout",
      variant: "important",
      title: "Windows x64 preview only",
      text:
        `The ${release.version} release provides Windows x64 builds. There are no Linux or macOS artifacts in this preview. The MSI and portable ZIP both include a private Java runtime; installing Java separately is not required for the packaged application.`,
    },
    {
      type: "heading",
      level: 2,
      text: "Requirements",
    },
    {
      type: "list",
      items: [
        "**Operating system:** Windows x64 for the published preview downloads.",
        "**Java:** none for the packaged MSI or portable ZIP, because both bundle a private runtime.",
        "**For the mock adapter:** no database server or configuration.",
        "**For PostgreSQL or MongoDB:** a reachable server and an existing database/table setup as described in [Database Connections](/docs/database-connections).",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Download options",
    },
    {
      type: "paragraph",
      text:
        `Both files are attached to the [${release.version} GitHub release](${release.releasesUrl}). The release page lists the current downloadable assets and release notes.`,
    },
    {
      type: "table",
      headers: ["", "Windows Installer (MSI)", "Windows Portable (ZIP)"],
      rows: [
        [
          "File",
          `[${msi.filename}](${msi.url}) (${msi.size})`,
          `[${zip.filename}](${zip.url}) (${zip.size})`,
        ],
        [
          "Installation",
          "Run the MSI wizard. Installs to `C:\\Program Files\\Plug`.",
          "Extract anywhere. No installer and no registry or PATH changes.",
        ],
        [
          "Command access",
          "Adds `C:\\Program Files\\Plug` to the machine-wide `PATH`, so `plug` works from any new terminal.",
          "Run `plug.exe` from the extracted folder, for example `.\\plug.exe`, or call it by full path.",
        ],
        [
          "Bundled layout",
          "Installed application with its private runtime.",
          "`plug.exe`, `app/`, and `runtime/` — keep these together.",
        ],
        [
          "Java runtime",
          "Included.",
          "Included.",
        ],
        [
          "Best for",
          "A standard machine-wide installation with `plug` on `PATH`.",
          "Trying Plug without installing, or keeping the tool in a project folder.",
        ],
      ],
      caption: "Installer and portable bundle compared",
    },
    {
      type: "heading",
      level: 2,
      text: "Install with the Windows installer (.msi)",
    },
    {
      type: "list",
      ordered: true,
      items: [
        `Download [${msi.filename}](${msi.url}).`,
        "Run the installer and complete the wizard.",
        "The installer places Plug in `C:\\Program Files\\Plug` and adds that directory to the machine-wide `PATH`. Windows Installer can remove the PATH entry on uninstall.",
        "Open a new terminal so the updated `PATH` is visible, then run `plug --version`.",
      ],
    },
    {
      type: "callout",
      variant: "note",
      title: "Already-open terminals",
      text:
        "A terminal that was open before the installer changed `PATH` may not see the new entry yet. Open a new PowerShell or Command Prompt window and try `plug --version` again.",
    },
    {
      type: "heading",
      level: 2,
      text: "Use the portable ZIP",
    },
    {
      type: "list",
      ordered: true,
      items: [
        `Download [${zip.filename}](${zip.url}).`,
        "Extract the archive to a folder of your choice.",
        "Keep `plug.exe`, `app/`, and `runtime/` together in the same directory. The launcher needs the bundled `app/` and `runtime/` folders.",
        "From the extracted folder in PowerShell, run `.\\plug.exe --version`.",
      ],
    },
    {
      type: "paragraph",
      text:
        "The portable ZIP does not change `PATH`. You can run `.\\plug.exe` from the extracted folder, or call `C:\\path\\to\\plug.exe` from elsewhere. If you want to type `plug` from any directory, add the extracted folder to your own `PATH` or use the MSI installer instead.",
    },
    {
      type: "heading",
      level: 2,
      text: "Verify the installation",
    },
    {
      type: "paragraph",
      text:
        "The `--version` command prints two lines: the CLI version and the language version. Both values are derived from the build. The output shape is:",
    },
    {
      type: "terminal",
      command: "plug --version",
      output: `plug CLI <build-version>
Plug language <build-version>`,
      label: "Version output format",
    },
    {
      type: "paragraph",
      text:
        "For the portable bundle, use `.\\plug.exe --version` from the extracted folder. The version values are build-derived from Maven rather than read from the release tag. The project README notes that the local MSI build continues to report the Maven build version `1.0-SNAPSHOT`, while the release itself is published as `" + release.version + "`.",
    },
    {
      type: "paragraph",
      text:
        "You can also run `plug --help` to confirm the available commands. The exact help output is shown in the [CLI Reference](/docs/cli#plug---help).",
    },
    {
      type: "heading",
      level: 2,
      text: "Troubleshooting",
    },
    {
      type: "table",
      headers: ["Symptom", "What to check"],
      rows: [
        [
          "`plug` is not recognized",
          "If you installed the MSI, open a new terminal. If you are using the portable ZIP, run `.\\plug.exe` from the extracted folder or use the full path to `plug.exe`.",
        ],
        [
          "A file or folder is missing after extracting the ZIP",
          "Extract the entire archive and keep `plug.exe`, `app/`, and `runtime/` together.",
        ],
        [
          "You expected a Linux or macOS build",
          "No Linux or macOS artifacts are published for this preview; only Windows x64 builds are available.",
        ],
        [
          "The version output does not match the release tag",
          "The CLI reports the Maven build version embedded in the build. The README notes `1.0-SNAPSHOT` for the local installer build; see [plug --version](/docs/cli#plug---version) for details.",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Optional: building from source",
    },
    {
      type: "paragraph",
      text:
        "Building the language project from source requires JDK 17+ (the build compiles with `--release 17`). Maven packaging produces a runnable `target/plug.jar` that bundles the PostgreSQL JDBC driver, the MongoDB sync driver, and Logback. Building the Windows app image and MSI additionally requires JDK 21 for `jpackage` and WiX Toolset 3.14.1 with `candle.exe` and `light.exe` on `PATH`.",
    },
    {
      type: "code",
      language: "bash",
      title: "Build and run from source",
      showLineNumbers: false,
      code: `mvn package
java -jar target/plug.jar run examples/test.plug
java -jar target/plug.jar --version
java -jar target/plug.jar --help`,
    },
    {
      type: "paragraph",
      text:
        "Source builds are optional. Normal use of the preview starts from the MSI or portable ZIP above.",
    },
  ],
};

export const quickStartDoc: DocPageDefinition = {
  slug: "getting-started/quick-start",
  title: "Quick Start",
  description:
    "Write and run your first .plug program against the bundled mock adapter, validate its syntax, and understand the output and common errors.",
  lead:
    "This quick start creates a small `.plug` script, runs it against the in-memory mock adapter, validates its syntax with `plug check`, and explains each part of the output. No database server is required.",
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Before you begin",
    },
    {
      type: "list",
      items: [
        "Install Plug from the Windows MSI or extract the portable ZIP. See [Installation](/docs/getting-started/installation).",
        "Open a terminal where the `plug` command works. If you are using the portable ZIP, run `.\\plug.exe` from the extracted folder or use its full path instead of `plug` in the examples below.",
        "You do not need to configure a database. When `driver` is omitted, `plug.connect()` defaults to `mock`.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "1. Create a .plug file",
    },
    {
      type: "paragraph",
      text:
        "Create a plain text file named `hello.plug` in a folder of your choice, for example with `notepad hello.plug`, and add the following program:",
    },
    {
      type: "code",
      language: "plug",
      filename: "hello.plug",
      code: `# No driver argument: defaults to the in-memory mock adapter.
plug.connect(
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
    .limit(2);

plug.get().where((country, EQ, "Ghana")).count();

plug.close();`,
    },
    {
      type: "paragraph",
      text:
        "The mock adapter starts with seeded `users`, `orders`, and `inventory` collections. This script selects the two highest-balance users in Ghana, then counts all users in Ghana.",
    },
    {
      type: "heading",
      level: 2,
      text: "2. Open a terminal in the script folder",
    },
    {
      type: "paragraph",
      text:
        "Open PowerShell or Command Prompt and change to the folder that contains `hello.plug`. For example:",
    },
    {
      type: "terminal",
      command: "cd C:\\Users\\you\\plug-scripts",
      output: "",
      label: "PowerShell",
    },
    {
      type: "paragraph",
      text:
        "If you are using the portable ZIP, either copy `hello.plug` into the extracted folder or call `plug.exe` by its path. The rest of the examples use `plug`.",
    },
    {
      type: "heading",
      level: 2,
      text: "3. Run the script",
    },
    {
      type: "terminal",
      command: "plug run hello.plug",
      output: `Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
Records found: 2
{name=Thomas, balance=91000}
{name=James, balance=68000}
COUNT = 11`,
      label: "Output",
    },
    {
      type: "callout",
      variant: "note",
      title: "Printed row maps",
      text:
        "Each returned row prints as a map such as `{name=Thomas, balance=91000}`. The order of fields inside a printed row map is not part of the language contract. The record count and aggregate value are deterministic for the seeded mock data.",
    },
    {
      type: "heading",
      level: 2,
      text: "4. Understand the output",
    },
    {
      type: "table",
      headers: ["Output", "What it means"],
      rows: [
        [
          "`Mock database connected:` followed by `Host`, `Port`, `Database`, and `Username`",
          "The mock adapter prints the connection details it received. The password is not printed.",
        ],
        ["`Connection successful.`", "The runtime confirmed that the connection context is open."],
        ["`Using collection: users`", "`plug.use(\"users\")` selected the collection for the statements that follow."],
        [
          "`Records found: 2` and the two rows",
          "The read matched two users, sorted by `balance` descending, and applied `limit(2)`.",
        ],
        ["`COUNT = 11`", "The aggregate counted all matching users in Ghana. Aggregate output uses `NAME = value` or `FUNCTION(field) = value`."],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "5. Validate syntax with plug check",
    },
    {
      type: "paragraph",
      text:
        "`plug check` tokenizes and parses the file, then stops. It never opens a database connection and does not validate live schemas or runtime behavior.",
    },
    {
      type: "terminal",
      command: "plug check hello.plug",
      output: "ok: hello.plug",
      label: "Output",
    },
    {
      type: "paragraph",
      text:
        "Use `plug run hello.plug` to execute the script. Use `plug check hello.plug` when you only want to catch syntax errors before running it.",
    },
    {
      type: "heading",
      level: 2,
      text: "6. Understand common errors",
    },
    {
      type: "table",
      headers: ["Error", "Cause", "Fix"],
      rows: [
        [
          "`Error: No such file: hello.plug`",
          "The CLI cannot find the file at that path (exit code 1).",
          "Run the command from the folder containing the file, or pass the correct relative or absolute path. Quote paths that contain spaces.",
        ],
        [
          "`Error: line 3: Expected a value.`",
          "A lex or parse error. Lex and parse errors include a line number.",
          "Inspect the reported line for missing punctuation, an unclosed string, or an invalid value; run `plug check` to find it before executing.",
        ],
        [
          "`Error: No database connection. Use plug.connect() first.`",
          "A query, write, or DDL statement ran without an open connection, or after `plug.close()`.",
          "Call `plug.connect()` before the statement, or move `plug.close()` to the end of the script.",
        ],
        [
          "`Error: No collection selected. Use plug.use() first.`",
          "A read or write ran before a collection was selected.",
          "Call `plug.use(\"users\")` (or the collection you want) before `plug.get`, `plug.insert`, `plug.update`, or `plug.delete`.",
        ],
        [
          "`Error: Unknown field: x`",
          "A field name in a projection, condition, sort, or payload does not exist in the backend schema.",
          "Check the field spelling against the collection schema. The mock `users` fields are `id`, `name`, `age`, `email`, `balance`, `active`, `country`, and `role`.",
        ],
        [
          "`Error: Unknown driver: sqlite. Available drivers: mock, postgres, postgresql, mongo, mongodb`",
          "The `driver` value is not registered.",
          "Use one of the available driver names. SQLite is not implemented.",
        ],
      ],
    },
    {
      type: "paragraph",
      text:
        "CLI errors go to stderr and the process exits with code `1`. Usage errors such as an unknown command or missing file argument exit with code `2`; see the [CLI Reference](/docs/cli#exit-codes).",
    },
    {
      type: "callout",
      variant: "tip",
      title: "Next step: change the driver",
      text:
        "The same script can target PostgreSQL or MongoDB by adding a `driver` argument and valid connection details. See [Database Connections](/docs/database-connections) for the connection fields and adapter-specific requirements.",
    },
    {
      type: "heading",
      level: 2,
      text: "Next steps",
    },
    {
      type: "list",
      items: [
        "Learn the statement grammar in [Program Structure](/docs/language/program-structure).",
        "Explore filters and operators in [Values & Expressions](/docs/language/values-and-expressions).",
        "Learn reads, joins, aggregates, writes, and DDL in the [Language Guide](/docs/language/reading-data).",
        "Check every command in the [CLI Reference](/docs/cli).",
      ],
    },
  ],
};
