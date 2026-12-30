"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { resourceLinks } from "@/data/content";
import { ChevronDown } from "../icons";
import { useActiveNavigation } from "./useActiveNavigation";

const MENU_ITEM_SELECTOR = '[role="menuitem"]';

export function ResourcesMenu() {
  const [open, setOpen] = useState(false);
  const [focusOnOpen, setFocusOnOpen] = useState<"first" | "last" | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const pathname = usePathname();
  const { isResourceActive, isResourceLinkActive } = useActiveNavigation();
  const [menuPathname, setMenuPathname] = useState(pathname);

  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !focusOnOpen) return;

    const items = menuRef.current?.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR);
    if (!items || items.length === 0) return;

    items[focusOnOpen === "last" ? items.length - 1 : 0].focus();
    setFocusOnOpen(null);
  }, [open, focusOnOpen]);

  const handleTriggerClick = () => {
    if (open) {
      setOpen(false);
      return;
    }

    setFocusOnOpen("first");
    setOpen(true);
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setFocusOnOpen(event.key === "ArrowUp" ? "last" : "first");
      setOpen(true);
    }
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR) ?? []
    );
    if (items.length === 0) return;

    const currentIndex = items.indexOf(document.activeElement as HTMLElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(currentIndex + 1 + items.length) % items.length].focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(currentIndex - 1 + items.length) % items.length].focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0].focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1].focus();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  };

  const handleSelect = () => {
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        aria-expanded={open}
        aria-controls="resources-menu"
        aria-haspopup="menu"
        className={`relative inline-flex items-center gap-1 rounded px-1 py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFC] dark:focus-visible:ring-[#A3E635] dark:focus-visible:ring-offset-[#171717] ${
          isResourceActive || open
            ? "text-[#171717] dark:text-[#F8FAFC]"
            : "text-[#525252] hover:text-[#4D7C0F] dark:text-neutral-300 dark:hover:text-[#A3E635]"
        }`}
      >
        <span>Resources</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
        {isResourceActive && (
          <span
            className="absolute inset-x-1 -bottom-0.5 h-0.5 rounded-full bg-[#4D7C0F] dark:bg-[#A3E635]"
            aria-hidden="true"
          />
        )}
      </button>

      {open && (
        <ul
          ref={menuRef}
          id="resources-menu"
          role="menu"
          aria-label="Resources"
          onKeyDown={handleMenuKeyDown}
          className="nav-menu-enter absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg shadow-neutral-900/5 dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-black/40"
        >
          {resourceLinks.map((link) => {
            const active = isResourceLinkActive(link.href);

            return (
              <li key={link.href} role="none">
                <Link
                  href={link.href}
                  role="menuitem"
                  tabIndex={-1}
                  onClick={handleSelect}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4D7C0F] dark:focus-visible:ring-[#A3E635] ${
                    active
                      ? "bg-[#A3E635]/15 font-medium text-[#171717] dark:bg-[#A3E635]/10 dark:text-[#F8FAFC]"
                      : "text-[#525252] hover:bg-neutral-100 hover:text-[#171717] dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  {active && (
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4D7C0F] dark:bg-[#A3E635]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
