import Image from "next/image";
import Link from "next/link";
import { Github } from "./icons";
import { release } from "@/data/release";

export function Footer() {
  const footerSections = [
    {
      title: "Product",
      links: [
        { label: "Overview", href: "/#overview" },
        { label: "Showcase", href: "/#showcase" },
        { label: "Language", href: "/#language" },
        { label: "Architecture", href: "/#architecture" },
        { label: "Downloads", href: "/#downloads" },
      ],
    },
    {
      title: "Adapters",
      links: [
        { label: "Mock In-Memory", href: "/#adapters" },
        { label: "PostgreSQL", href: "/#adapters" },
        { label: "MongoDB", href: "/#adapters" },
        { label: "Adapter contract", href: "/#adapters" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Documentation", href: "/docs" },
        { label: "Architecture deep dive", href: "/architecture" },
        { label: "GitHub Repository", href: release.repositoryUrl, external: true },
        { label: "README", href: release.readmeUrl, external: true },
        { label: "GitHub Releases", href: release.releasesUrl, external: true },
        { label: "Issue Tracker", href: release.issuesUrl, external: true },
      ],
    },
    {
      title: "Get Started",
      links: [
        { label: "Installation", href: "/docs/getting-started/installation" },
        { label: "Quickstart", href: "/docs/getting-started/quick-start" },
        { label: "CLI Reference", href: "/docs/cli" },
        { label: "Windows Installer (.msi)", href: release.downloads[0].url, external: true },
        { label: "Windows Portable (.zip)", href: release.downloads[1].url, external: true },
      ],
    },
  ];

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-slate-100 dark:bg-[#141414] text-xs text-[#525252] dark:text-neutral-400">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6 lg:gap-12">
          <div className="col-span-2">
            <Link href="/" className="mb-4 inline-block">
              <Image
                src="/assets/logo-light.svg"
                alt="Plug"
                width={124}
                height={48}
                className="block h-8 w-auto object-contain dark:hidden"
              />
              <Image
                src="/assets/logo-dark.svg"
                alt="Plug"
                width={124}
                height={48}
                className="hidden h-8 w-auto object-contain dark:block"
              />
            </Link>
            <p className="mb-4 max-w-sm leading-relaxed text-[#525252] dark:text-neutral-400">
              A database-agnostic query language and runtime. Write one script against any
              supported database — only the adapter driver changes.
            </p>
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#525252] dark:text-neutral-400">
              <span className="inline-block h-2 w-2 rounded-full bg-[#65A30D] dark:bg-[#A3E635]" />
              <span>{release.version} · {release.channel}</span>
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title} className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#171717] dark:text-neutral-200">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...("external" in link && link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="transition-colors hover:text-[#4D7C0F] dark:hover:text-[#A3E635]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-8 font-mono text-[11px] text-[#525252] dark:border-neutral-800/80 dark:text-neutral-400 sm:flex-row">
          <div>
            © {new Date().getFullYear()} Plug Language Contributors.
          </div>
          <a
            href={release.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 transition-colors hover:text-[#171717] dark:hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span>github.com/vaydar-2/plug</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
