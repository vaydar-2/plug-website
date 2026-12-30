import React from "react";
import Image from "next/image";
import { Boxes, ArrowRight } from "./icons";
import { AnimateIn } from "./AnimateIn";
import { Section } from "./ui/Section";
import { Badge } from "./ui/Badge";
import {
  MockMemoryIcon,
  PlugDbIcon,
  RoadmapDbIcon,
} from "./adapter-icons";
import { adapters } from "@/data/content";
import { release } from "@/data/release";

const adapterIcons: Record<string, React.ReactNode> = {
  mock: <MockMemoryIcon className="h-7 w-7" />,
  postgres: (
    <Image
      src="/assets/comm/PostgreSQL_logo.3colors.svg"
      alt=""
      width={28}
      height={29}
      className="h-7 w-7 object-contain"
      unoptimized
    />
  ),
  mongo: (
    <Image
      src="/assets/comm/SpringGreen%20-%20Logomark.svg"
      alt=""
      width={16}
      height={28}
      className="h-7 w-auto object-contain"
      unoptimized
    />
  ),
  plugdb: <PlugDbIcon className="h-7 w-7" />,
  more: <RoadmapDbIcon className="h-7 w-7" />,
};

export function Adapters() {
  return (
    <Section id="adapters">
      <AnimateIn>
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <Badge className="mb-3">
            <Boxes className="h-3.5 w-3.5" />
            <span>Adapter Registry</span>
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-[#171717] dark:text-[#F8FAFC] sm:text-4xl">
            Supported database adapters
          </h2>
          <p className="mt-4 text-base text-[#525252] dark:text-neutral-400 sm:text-lg">
            Drivers register by name in <code className="font-mono text-sm">DatabaseAdapterRegistry</code>.
            Changing the driver in <code className="font-mono text-sm">plug.connect()</code> switches backends.
          </p>
        </div>
      </AnimateIn>

      <div className="plug-3d-stage grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {adapters.map((adapter, idx) => {
          const implemented = adapter.status === "Implemented";

          return (
            <AnimateIn key={adapter.id} delay={idx * 60}>
              <div
                className={`flex h-full flex-col justify-between rounded-xl border p-6 shadow-xs transition-colors dark:shadow-none ${
                  implemented
                    ? "plug-3d-card border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:border-neutral-300 dark:hover:border-neutral-700"
                    : "border-neutral-200/80 dark:border-neutral-800/60 bg-neutral-50/80 dark:bg-neutral-900/25 opacity-90 hover:border-neutral-300 dark:hover:border-neutral-800"
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#525252] dark:text-neutral-400">
                      {adapter.type}
                    </span>
                    <Badge tone={implemented ? "accent" : "warning"}>{adapter.status}</Badge>
                  </div>

                  <div className="mb-3 flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950">
                      {adapterIcons[adapter.id]}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold leading-tight text-[#171717] dark:text-[#F8FAFC]">
                        {adapter.name}
                      </h3>
                      <code className="mt-0.5 block truncate font-mono text-xs text-[#4D7C0F] dark:text-[#A3E635]">
                        {adapter.driverId}
                      </code>
                    </div>
                  </div>

                  <p className="mb-5 mt-3 text-xs leading-relaxed text-[#525252] dark:text-neutral-400 sm:text-sm">
                    {adapter.description}
                  </p>

                  <div className="space-y-2 border-t border-neutral-200 pt-4 dark:border-neutral-800/80">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Capabilities
                    </span>
                    {adapter.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#171717] dark:text-neutral-300"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#65A30D] dark:bg-[#A3E635]" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {adapter.limitations && adapter.limitations.length > 0 && (
                    <div className="mt-4 space-y-2 border-t border-neutral-200 pt-4 dark:border-neutral-800/80">
                      <span className="mb-2 block font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        Current limitations
                      </span>
                      {adapter.limitations.map((limitation) => (
                        <div
                          key={limitation}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#525252] dark:text-neutral-400"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#525252] dark:bg-neutral-500" />
                          <span>{limitation}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 border-t border-neutral-200 pt-4 dark:border-neutral-800/60">
                  {implemented ? (
                    <span className="font-mono text-xs text-[#525252] dark:text-neutral-300">
                      Select via <code className="text-[#4D7C0F] dark:text-[#A3E635]">plug.connect(driver: ...)</code>
                    </span>
                  ) : (
                    <span className="font-mono text-xs italic text-neutral-500">
                      Planned on the project roadmap
                    </span>
                  )}
                </div>
              </div>
            </AnimateIn>
          );
        })}
      </div>

      <AnimateIn delay={120}>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30 p-6 shadow-xs dark:shadow-none sm:flex-row">
          <div>
            <h4 className="text-sm font-semibold text-[#171717] dark:text-[#F8FAFC]">
              The DatabaseAdapter contract
            </h4>
            <p className="mt-1 text-xs text-[#525252] dark:text-neutral-400">
              Adapters implement <code>connect</code>, <code>execute(plan)</code>,{" "}
              <code>executeSchema(plan)</code>, and <code>close</code>. Query results are returned
              as structured QueryResult objects, with display handled by the runtime.
            </p>
          </div>
          <a
            href={`${release.repositoryUrl}/blob/main/plug-language/src/main/java/dev/victor/plug/runtime/DatabaseAdapter.java`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 px-4 py-2 font-mono text-xs font-medium text-[#171717] dark:text-neutral-200 transition-colors hover:bg-neutral-200 dark:hover:bg-neutral-700 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635]"
          >
            <span>Inspect interface</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </AnimateIn>
    </Section>
  );
}
