import { AlertCircle, Database } from "../icons";
import { AnimateIn } from "../AnimateIn";
import { Section } from "../ui/Section";
import { MarkdownText } from "../docs/MarkdownText";
import { PageSectionHeader } from "./PageSectionHeader";
import { ConnectivityExplorer } from "./ConnectivityExplorer";

const parameters = [
  {
    name: "driver",
    required: "Optional",
    type: "String",
    defaultValue: '"mock"',
    meaning:
      "Registered adapter name: mock, postgres / postgresql, or mongo / mongodb.",
  },
  {
    name: "host",
    required: "Required",
    type: "String",
    defaultValue: "—",
    meaning: "Server hostname or address.",
  },
  {
    name: "port",
    required: "Optional",
    type: "Whole number",
    defaultValue: "5432",
    meaning:
      "Server port. The default is 5432 for every driver, including MongoDB.",
  },
  {
    name: "database",
    required: "Required",
    type: "String",
    defaultValue: "—",
    meaning: "Database name passed to the adapter.",
  },
  {
    name: "username",
    required: "Required",
    type: "String",
    defaultValue: "—",
    meaning:
      "Username string; may be empty for servers or adapters that allow it.",
  },
  {
    name: "password",
    required: "Required",
    type: "String",
    defaultValue: "—",
    meaning: "Password string; may be empty. The mock adapter does not print it.",
  },
];

const connectionLifecycle = [
  "Calling `plug.connect(...)` again closes any existing connection first.",
  "Runtime validates named arguments: `driver` defaults to `mock`, `port` to `5432`, and `host` / `database` / `username` / `password` are required strings.",
  "`DatabaseAdapterRegistry.create(driver)` instantiates the selected adapter.",
  "`adapter.connect(config)` opens the backend and probes reachability; failures propagate as an error.",
  "Runtime stores `DatabaseContext` and prints `Connection successful.`. Auto-close runs in `finally` at the end of the program.",
];

export function ConnectivitySection() {
  return (
    <Section
      id="connectivity"
      className="architecture-section"
      containerClassName="max-w-6xl"
    >
      <AnimateIn>
        <PageSectionHeader
          index="05"
          eyebrow="Database Connectivity"
          title="Named arguments in, ConnectionConfig through"
          description="Connectivity is deliberately small: six fields travel from a named-argument plug.connect(...) call into an adapter-specific transport. There is no connection string, URI, or DSN syntax."
          icon={<Database className="h-3.5 w-3.5" aria-hidden="true" />}
        />
      </AnimateIn>

      <AnimateIn delay={40}>
        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-neutral-200 border-l-2 border-l-[#A3E635] bg-white p-5 shadow-sm dark:border-neutral-800 dark:border-l-[#A3E635] dark:bg-neutral-950/60 sm:p-6">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#A3E635]/20 text-[#4D7C0F] dark:bg-[#A3E635]/10 dark:text-[#A3E635]">
            <AlertCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC] sm:text-lg">
              There is no connection string
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
              <MarkdownText
                text={
                  "`plug.connect(...)` accepts named arguments only, in the shape `name: value`. `ConnectionConfig` carries exactly `driver`, `host`, `port`, `database`, `username`, and `password` — no URL or connection-string field exists. Positional arguments fail with `connect() requires named arguments.`; unknown names fail with `Unknown connection parameter: <name>`."
                }
              />
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                "named arguments only",
                "6 fields in ConnectionConfig",
                "port defaults to 5432 for every driver",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded border border-neutral-200 bg-neutral-50 px-2 py-1 font-mono text-[10px] text-[#525252] dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </AnimateIn>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
        <AnimateIn className="min-w-0">
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60">
            <div className="border-b border-neutral-200 px-4 py-3 dark:border-neutral-800 sm:px-5">
              <h3 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC]">
                Arguments accepted by plug.connect()
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                All six names are case-sensitive and may appear in any order.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-neutral-50 font-mono text-[10px] uppercase tracking-wider text-[#525252] dark:bg-neutral-900/70 dark:text-neutral-400">
                    <th scope="col" className="px-4 py-2.5 font-semibold sm:px-5">
                      Parameter
                    </th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">
                      Required
                    </th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">
                      Type
                    </th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">
                      Default
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-semibold sm:px-5">
                      Meaning
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {parameters.map((parameter) => (
                    <tr
                      key={parameter.name}
                      className="border-t border-neutral-200 align-top dark:border-neutral-800"
                    >
                      <th
                        scope="row"
                        className="whitespace-nowrap px-4 py-3 text-left font-normal sm:px-5"
                      >
                        <code className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#171717] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
                          {parameter.name}
                        </code>
                      </th>
                      <td className="whitespace-nowrap px-3 py-3 text-xs text-[#525252] dark:text-neutral-400">
                        {parameter.required}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-xs text-[#525252] dark:text-neutral-400">
                        {parameter.type}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 font-mono text-[11px] text-[#525252] dark:text-neutral-400">
                        {parameter.defaultValue}
                      </td>
                      <td className="px-4 py-3 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:px-5">
                        {parameter.meaning}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={60} className="min-w-0">
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-950/60 sm:p-6">
            <h3 className="font-heading text-base font-semibold text-[#171717] dark:text-[#F8FAFC]">
              Connection lifecycle
            </h3>
            <ol className="mt-4 space-y-3">
              {connectionLifecycle.map((step, index) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#A3E635]/20 font-mono text-[10px] font-semibold text-[#4D7C0F] dark:bg-[#A3E635]/10 dark:text-[#A3E635]"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <span className="text-xs leading-relaxed text-[#525252] dark:text-neutral-400">
                    <MarkdownText text={step} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </AnimateIn>
      </div>

      <div className="mb-4 mt-10 max-w-3xl">
        <h3 className="font-heading text-xl font-semibold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-2xl">
          Driver-by-driver connectivity
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-neutral-400">
          Select a driver to see its exact named-argument call, handshake, and adapter-specific
          requirements. MongoDB requires an explicit port because Plug&apos;s default is 5432
          for every driver.
        </p>
      </div>

      <AnimateIn delay={100}>
        <ConnectivityExplorer />
      </AnimateIn>
    </Section>
  );
}
