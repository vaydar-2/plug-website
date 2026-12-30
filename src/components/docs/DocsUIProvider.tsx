"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface DocsUIContextValue {
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  mobileNavOpen: boolean;
  openMobileNav: () => void;
  closeMobileNav: () => void;
}

const DocsUIContext = createContext<DocsUIContextValue | undefined>(undefined);

export function DocsUIProvider({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openMobileNav = useCallback(() => setMobileNavOpen(true), []);
  const closeMobileNav = useCallback(() => setMobileNavOpen(false), []);

  /* Global search shortcut. */
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  /* Prevent background scrolling while an overlay is open. */
  useEffect(() => {
    if (!searchOpen && !mobileNavOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [searchOpen, mobileNavOpen]);

  const value = useMemo(
    () => ({
      searchOpen,
      openSearch,
      closeSearch,
      mobileNavOpen,
      openMobileNav,
      closeMobileNav,
    }),
    [
      searchOpen,
      openSearch,
      closeSearch,
      mobileNavOpen,
      openMobileNav,
      closeMobileNav,
    ]
  );

  return <DocsUIContext.Provider value={value}>{children}</DocsUIContext.Provider>;
}

export function useDocsUI(): DocsUIContextValue {
  const context = useContext(DocsUIContext);
  if (!context) {
    throw new Error("useDocsUI must be used within DocsUIProvider");
  }
  return context;
}
