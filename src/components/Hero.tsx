import { ArrowRight, Download, Github, Check } from "./icons";
import { AnimateIn } from "./AnimateIn";
import { HexagonBackground } from "./hero/HexagonBackground";
import { CodeBlock } from "./ui/CodeBlock";
import { Terminal } from "./ui/Terminal";
import { Button } from "./ui/Button";
import { release } from "@/data/release";

const heroCode = `plug.connect(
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

const heroOutput = `$ plug run examples/test.plug
Mock database connected:
Host: localhost
Port: 5432
Database: mydb
Username: victor
Connection successful.
Using collection: users
Records found: 2
{name=Thomas, balance=91000}
{name=James, balance=68000}`;

const highlights = [
  "3 built-in adapters: mock, PostgreSQL, MongoDB",
  "Parameterized SQL and structured BSON pipelines",
  "Java 17+ runtime · Windows preview bundles a private runtime",
];

export function Hero() {
  return (
    <section
      id="overview"
      className="relative scroll-mt-20 overflow-hidden border-b border-neutral-200 dark:border-neutral-800"
    >
      <HexagonBackground />

      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(163,230,53,0.12),transparent_58%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(163,230,53,0.07),transparent_55%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div>
            <AnimateIn>
              <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 px-3 py-1 font-mono text-xs text-[#525252] dark:text-neutral-300 backdrop-blur">
                <span className="flex h-2 w-2 rounded-full bg-[#65A30D] dark:bg-[#A3E635]" />
                <span className="font-semibold text-[#4D7C0F] dark:text-[#A3E635]">
                  {release.version}
                </span>
                <span className="text-neutral-400 dark:text-neutral-600">|</span>
                <span>{release.channel} · x64</span>
              </div>
            </AnimateIn>

            <AnimateIn delay={60}>
              <h1 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-5xl lg:text-6xl">
                One query language.
                <br />
                <span className="text-[#4D7C0F] dark:text-[#A3E635]">Any database.</span>
              </h1>
            </AnimateIn>

            <AnimateIn delay={120}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-lg">
                Plug is a database-agnostic query language and runtime for Java 17+.
                Write one chained <code className="font-mono text-sm text-[#171717] dark:text-neutral-200">.plug</code> script
                and switch backends by changing only the adapter driver.
              </p>
            </AnimateIn>

            <AnimateIn delay={180}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  href={release.downloads[0].url}
                  external
                  size="lg"
                  icon={<Download className="h-4 w-4" />}
                >
                  Download for Windows
                </Button>
                <Button
                  href="#downloads"
                  variant="secondary"
                  size="lg"
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  All downloads
                </Button>
                <Button
                  href={release.repositoryUrl}
                  external
                  variant="ghost"
                  size="lg"
                  icon={<Github className="h-4 w-4" />}
                >
                  GitHub
                </Button>
              </div>
            </AnimateIn>

            <AnimateIn delay={240}>
              <ul className="mt-8 space-y-2.5 text-sm text-[#525252] dark:text-neutral-400">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4D7C0F] dark:text-[#A3E635]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </AnimateIn>
          </div>

          <AnimateIn delay={140}>
            <div className="plug-3d-stage relative">
              <div
                className="pointer-events-none absolute -inset-4 rounded-2xl bg-[#A3E635]/10 blur-2xl dark:bg-[#A3E635]/[0.05]"
                aria-hidden="true"
              />
              <div className="plug-3d-card relative space-y-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/50 p-3 shadow-xl backdrop-blur-sm sm:p-4">
                <CodeBlock code={heroCode} filename="users.plug" showLineNumbers={false} />
                <Terminal output={heroOutput} label="CLI output (excerpt)" />
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
