"use client";

import Link from "next/link";
import { primaryNavLinks } from "@/data/content";
import { ResourcesMenu } from "./ResourcesMenu";
import { useActiveNavigation } from "./useActiveNavigation";

export function SiteNavLinks({ className = "" }: { className?: string }) {
  const { isLinkActive } = useActiveNavigation();

  return (
    <nav
      aria-label="Main Navigation"
      className={`flex items-center gap-4 text-sm font-medium xl:gap-5 ${className}`}
    >
      {primaryNavLinks.map((link) => {
        const active = isLinkActive(link.href);
        const isHashLink = link.href.includes("#");

        return (
          <Link
            key={link.name}
            href={link.href}
            aria-current={active ? (isHashLink ? "location" : "page") : undefined}
            className={`relative rounded px-1 py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-[#A3E635] dark:focus-visible:ring-offset-[#171717] ${
              active
                ? "text-[#171717] dark:text-[#F8FAFC]"
                : "text-[#525252] hover:text-[#4D7C0F] dark:text-neutral-300 dark:hover:text-[#A3E635]"
            }`}
          >
            {link.name}
            {active && (
              <span
                className="absolute inset-x-1 -bottom-0.5 h-0.5 rounded-full bg-[#4D7C0F] dark:bg-[#A3E635]"
                aria-hidden="true"
              />
            )}
          </Link>
        );
      })}

      <ResourcesMenu />
    </nav>
  );
}
