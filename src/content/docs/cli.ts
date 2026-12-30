import { release } from "@/data/release";
import type { DocPageDefinition } from "./types";

const helpOutput = `Plug - a database-agnostic query language.

Usage:
  plug run <file.plug>    Execute a Plug script
  plug check <file.plug>  Validate syntax only (lex + parse; nothing executes)
  plug --version          Show CLI and language versions
  plug --help             Show this help

A bare <file.plug> argument (exactly one file) runs that script directly.

Exit codes: 0 success, 1 script or file failure, 2 usage error.
The interactive REPL is not yet supported.`;

export const cliDoc: DocPageDefinition = {
  slug: "cli",
  title: "CLI Reference",
  description:
    "Reference for the Plug command-line interface: plug run, plug check, plug --version, plug --help, bare file invocation, exit codes, and error output.",
  lead:
    `The Plug CLI in ${release.version} wraps the language pipeline behind four documented commands and a legacy bare-file form. This page lists the exact supported arguments, behavior, output, and exit codes in the current implementation.`,
  blocks: [
    {
      type: "heading",
      level: 2,
      text: "Command summary",
    },
    {
      type: "table",
      headers: ["Invocation", "Behavior", "Exit on success"],
      rows: [
        ["`plug run <file.plug>`", "Executes a script. Lex, parse, and runtime failures exit with code 1.", "`0`"],
        ["`plug check <file.plug>`", "Tokenizes and parses only. Never opens a connection or executes statements.", "`0`"],
        ["`plug --version`", "Prints the CLI and language build versions.", "`0`"],
        ["`plug --help`", "Prints the usage text shown below.", "`0`"],
        ["`plug <file.plug>`", "Bare single-file invocation. Runs the script directly.", "`0`"],
        ["`plug repl`", "Rejected because the interactive REPL is not implemented.", "None (usage error, `2`)"],
      ],
      caption: "Supported CLI invocations",
    },
    {
      type: "paragraph",
      text:
        "There are no run or check flags in this preview. Options such as `--quiet`, `--format`, `--driver`, or a config file are not recognized: anything other than the shapes on this page is a usage error. Aliases `-v` and `-h` (and the word `help`) are accepted for `--version` and `--help`; `run` and `check` accept exactly one file path.",
    },
    {
      type: "heading",
      level: 2,
      text: "plug run",
    },
    {
      type: "paragraph",
      text:
        "`plug run <file.plug>` reads one file, tokenizes and parses it, and executes every statement in order through the runtime. Results print to stdout; errors print to stderr. The path may be relative or absolute. Quote paths that contain spaces so the shell passes them as one argument.",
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
      label: "Run output",
    },
    {
      type: "list",
      items: [
        "**Exactly one file required.** Calling `plug run` with no file prints `Error: run requires exactly one script file.` followed by `Run 'plug --help' for usage.`, and exits with code `2`.",
        "**Extra arguments rejected.** More than one file prints `Error: run accepts exactly one script file; got N.` and exits with code `2`.",
        "**Blank filename rejected.** An empty or whitespace-only argument prints `Error: run requires a non-empty script file name.` and exits with code `2`.",
        "**File errors exit 1.** A missing file prints `Error: No such file: <target>`. A permissions problem prints `Error: Permission denied: <target>`. An unrepresentable path prints `Error: Invalid path: <target>`. Any other read error prints `Error: Cannot read file: <target> (<detail>)`.",
        "**Script errors exit 1.** Parse or runtime failures print a single line `Error: <message>`; lex and parse failures include a line number such as `Error: line 3: Expected a value.` Stack traces are not printed.",
        "**Connections close automatically.** If a script fails after opening a connection, the runtime still closes the connection before the CLI exits.",
      ],
    },
    {
      type: "callout",
      variant: "note",
      title: "Quoted paths",
      text:
        "In PowerShell or Command Prompt, wrap paths containing spaces in double quotes: `plug run \"my script.plug\"`. The quoted text arrives at the CLI as a single argument.",
    },
    {
      type: "heading",
      level: 2,
      text: "plug check",
    },
    {
      type: "paragraph",
      text:
        "`plug check <file.plug>` performs syntax validation only: it runs the lexer and parser, including parsing of DDL blocks, and stops. It does not open a connection, check driver availability, validate collection schemas or field types, or execute any statement. On success it prints `ok: <target>` and exits with code `0`.",
    },
    {
      type: "terminal",
      command: "plug check hello.plug",
      output: "ok: hello.plug",
      label: "Success output",
    },
    {
      type: "terminal",
      command: "plug check invalid.plug",
      output: "Error: line 3: Expected a value.",
      label: "Syntax error (stderr, exit code 1)",
    },
    {
      type: "table",
      headers: ["Situation", "Result"],
      rows: [
        ["Valid syntax", "`ok: <target>` on stdout, exit code `0`."],
        ["Syntax error", "`Error: line N: <message>` on stderr, exit code `1`."],
        ["Missing or unreadable file", "The same file errors as `plug run`, exit code `1`."],
        ["Missing, extra, or blank file argument", "The same usage errors as `plug run`, exit code `2`."],
        ["Valid syntax, invalid runtime behavior", "Still prints `ok: <target>` because nothing executes."],
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "check is not a dry run",
      text:
        "A successful `plug check` says only that the source parsed. Unknown drivers, bad connection details, missing collections, unknown fields, and type mismatches are only detected when `plug run` executes the script.",
    },
    {
      type: "heading",
      level: 2,
      text: "plug --version",
    },
    {
      type: "paragraph",
      text:
        "Prints two lines and exits with code `0`. Both values are embedded at build time from Maven project metadata; they are not read from the release tag.",
    },
    {
      type: "terminal",
      command: "plug --version",
      output: `plug CLI <build-version>
Plug language <build-version>`,
      label: "Output shape",
    },
    {
      type: "paragraph",
      text:
        `The alias \`plug -v\` behaves the same way. Passing extra arguments fails with \`Error: --version accepts no arguments; got N.\` and exit code \`2\`. The project README notes that local installer builds built from the Maven project report \`1.0-SNAPSHOT\`, even though the release is published as \`${release.version}\`; always treat the build output as informational rather than as a mapping to the release tag.`,
    },
    {
      type: "heading",
      level: 2,
      text: "plug --help",
    },
    {
      type: "paragraph",
      text:
        "Prints the usage text below and exits with code `0`. Aliases are `plug -h` and `plug help`. Passing extra arguments fails with `Error: --help accepts no arguments; got N.` and exit code `2`.",
    },
    {
      type: "terminal",
      command: "plug --help",
      output: helpOutput,
      label: "Exact help output",
    },
    {
      type: "heading",
      level: 2,
      text: "Bare script invocation",
    },
    {
      type: "paragraph",
      text:
        "For compatibility with earlier builds, `plug <file.plug>` with exactly one `.plug` argument runs that file directly, with the same output and exit codes as `plug run <file.plug>`. The `.plug` suffix is matched case-insensitively. Passing additional arguments after a bare script fails with `Error: Unexpected extra arguments: a bare script must be exactly one file.` and exit code `2`.",
    },
    {
      type: "terminal",
      command: "plug hello.plug",
      output: "Runs hello.plug exactly as plug run hello.plug does.",
      label: "Equivalent invocation",
    },
    {
      type: "heading",
      level: 2,
      text: "REPL",
    },
    {
      type: "paragraph",
      text:
        "The interactive read-eval-print loop is not implemented in this preview. `plug repl` prints `Error: The interactive REPL is not yet supported.` to stderr and exits with code `2`. Any other unknown command prints `Error: Unknown command: <command>` followed by `Run 'plug --help' for the available commands.` and exits with code `2`.",
    },
    {
      type: "heading",
      level: 2,
      text: "Exit codes",
    },
    {
      type: "table",
      headers: ["Code", "Meaning"],
      rows: [
        ["`0`", "Success. The script or check completed, or an informational command printed its output."],
        ["`1`", "Script or file failure: the file could not be read, parsing failed, or runtime execution failed."],
        ["`2`", "Usage error: no command, unknown command, unsupported `repl`, missing or extra arguments, or an informational command given arguments."],
      ],
      caption: "Process exit codes",
    },
    {
      type: "heading",
      level: 2,
      text: "Streams and output",
    },
    {
      type: "list",
      items: [
        "Script results, progress lines, `ok: <target>`, version lines, and help text go to stdout.",
        "Errors and usage diagnostics go to stderr.",
        "Each error begins with `Error: ` and contains the exception message; stack traces are suppressed.",
        "Calling `plug` with no arguments prints the full usage text and then `Error: No command given.` on stderr, exiting with code `2`.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Common errors",
    },
    {
      type: "table",
      headers: ["Invocation problem", "Stderr output", "Exit code"],
      rows: [
        ["No command", "Usage text + `Error: No command given.`", "`2`"],
        ["Unknown command `foo`", "`Error: Unknown command: foo` + `Run 'plug --help' for the available commands.`", "`2`"],
        ["`plug repl`", "`Error: The interactive REPL is not yet supported.`", "`2`"],
        ["`plug run` with no file", "`Error: run requires exactly one script file.` + `Run 'plug --help' for usage.`", "`2`"],
        ["`plug run a.plug b.plug`", "`Error: run accepts exactly one script file; got 2.`", "`2`"],
        ["`plug check` with no file", "`Error: check requires exactly one script file.` + `Run 'plug --help' for usage.`", "`2`"],
        ["`plug --version extra`", "`Error: --version accepts no arguments; got 1.`", "`2`"],
        ["`plug --help extra`", "`Error: --help accepts no arguments; got 1.`", "`2`"],
        ["`plug hello.plug extra`", "`Error: Unexpected extra arguments: a bare script must be exactly one file.`", "`2`"],
        ["`plug run missing.plug`", "`Error: No such file: missing.plug`", "`1`"],
      ],
    },
    {
      type: "paragraph",
      text:
        "For the script language itself, start with [Program Structure](/docs/language/program-structure) and [Quick Start](/docs/getting-started/quick-start).",
    },
  ],
};
