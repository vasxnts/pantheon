"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { WORKS, type Work } from "@/app/data/catalog";
import PantheonLogo from "./PantheonLogo";

interface TopNavProps {
  readlistCount: number;
  isSignedIn: boolean;
  onOpenWork: (workId: string) => void;
  onOpenAuth: (mode: "login" | "signup") => void;
  onSignOut: () => void;
}

const NAV_ITEMS = [
  { id: "discover", label: "Discover", href: "#discover" },
  { id: "browse", label: "Browse", href: "#shelf" },
  { id: "top-250", label: "Top 250", href: "#broadsheet" },
  { id: "authors", label: "Authors", href: "#authors" },
  { id: "lists", label: "Lists", href: "#notes" },
] as const;

export default function TopNav({
  readlistCount,
  isSignedIn,
  onOpenWork,
  onOpenAuth,
  onSignOut,
}: TopNavProps) {
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("discover");
  const [activeResult, setActiveResult] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const menuWrapRef = useRef<HTMLDivElement>(null);

  const matches = useMemo<Work[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return WORKS.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        w.author.toLowerCase().includes(q) ||
        w.genre.toLowerCase().includes(q) ||
        w.editions.some(
          (e) =>
            e.isbn.toLowerCase().includes(q) ||
            e.title.toLowerCase().includes(q) ||
            e.lang.toLowerCase().includes(q)
        )
    );
  }, [query]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchWrapRef.current && !searchWrapRef.current.contains(target)) {
        setSearchOpen(false);
      }
      if (menuWrapRef.current && !menuWrapRef.current.contains(target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";
      if (
        (e.key === "/" || (e.key === "k" && (e.metaKey || e.ctrlKey))) &&
        !isTyping
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const showResults = searchOpen && query.trim().length > 0;
  const safeResultIndex =
    matches.length > 0 ? Math.min(activeResult, matches.length - 1) : 0;

  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-[#121211]/15 bg-[#F3EFE6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full w-full max-w-[1600px] items-center justify-between gap-4 px-6 lg:px-10">
        {/* Left: Monochrome Mark + Bold Sentence-Case Wordmark + Flat Links */}
        <div className="flex h-full min-w-0 items-center gap-8 lg:gap-10">
          <a
            href="#top"
            onClick={() => setActiveNav("discover")}
            className="inline-flex shrink-0 items-center gap-2.5 focus:outline-none"
            aria-label="Pantheon home"
          >
            <PantheonLogo size={26} />
            <span className="text-xl font-black tracking-[-0.03em] text-[#121211]">
              Pantheon
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden h-full items-stretch gap-6 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveNav(item.id)}
                  className={`relative inline-flex items-center text-[14px] whitespace-nowrap transition-colors ${
                    isActive
                      ? "font-bold text-[#121211]"
                      : "font-normal text-[#635E55] hover:text-[#121211]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-[1px] left-0 h-[2px] bg-[#B83227]"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right: Underlined Editorial Search + Inline Readlist + Square Monogram */}
        <div className="flex items-center gap-5 lg:gap-7">
          <div
            ref={searchWrapRef}
            className="relative hidden w-60 sm:block md:w-72"
            role="search"
          >
            <Search
              className="pointer-events-none absolute top-1/2 left-0 h-3.5 w-3.5 -translate-y-1/2 text-[#635E55]"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveResult(0);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={(e) => {
                if (!showResults || matches.length === 0) return;
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActiveResult((prev) => (prev + 1) % matches.length);
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActiveResult(
                    (prev) => (prev - 1 + matches.length) % matches.length
                  );
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  const chosen = matches[safeResultIndex];
                  if (chosen) {
                    onOpenWork(chosen.id);
                    setSearchOpen(false);
                  }
                }
              }}
              placeholder="Search works, authors, or editions..."
              autoComplete="off"
              aria-label="Search works, authors, or editions"
              role="combobox"
              aria-controls="search-results"
              aria-expanded={showResults}
              className="h-9 w-full rounded-none border-b border-[#121211]/30 bg-transparent pr-6 pl-6 text-[13.5px] text-[#121211] placeholder:text-[#635E55] transition-colors focus:border-[#121211] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  setActiveResult(0);
                  inputRef.current?.focus();
                }}
                className="absolute top-1/2 right-0 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center text-[#635E55] transition-colors hover:text-[#121211]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 font-mono text-[11px] text-[#635E55]"
              >
                /
              </kbd>
            )}

            {showResults && (
              <div
                id="search-results"
                role="listbox"
                className="absolute top-[calc(100%+8px)] right-0 left-0 z-50 max-h-[340px] overflow-y-auto rounded-[2px] border border-[#121211]/15 bg-[#F3EFE6]"
              >
                {matches.length === 0 ? (
                  <p className="px-4 py-4 text-center text-[12.5px] text-[#635E55]">
                    No works matching “{query.trim()}”.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#121211]/10">
                    {matches.map((w, idx) => {
                      const selected = idx === safeResultIndex;
                      return (
                        <li key={w.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onMouseEnter={() => setActiveResult(idx)}
                            onClick={() => {
                              onOpenWork(w.id);
                              setSearchOpen(false);
                            }}
                            className={`flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors ${
                              selected ? "bg-[#EAE4D6]" : "hover:bg-[#EAE4D6]"
                            }`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={w.cover}
                              alt={`${w.title} cover`}
                              className="h-11 w-[30px] shrink-0 rounded-[2px] object-cover border border-[#121211]/15"
                            />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[13.5px] font-bold text-[#121211]">
                                {w.title}
                              </span>
                              <span className="block truncate text-[12px] text-[#635E55] tabular-nums">
                                {w.author} &middot; {w.year}
                              </span>
                            </span>
                            <span className="shrink-0 font-mono text-[12px] font-bold text-[#B83227] tabular-nums">
                              {w.rating.toFixed(2)}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          {isSignedIn ? (
            <div className="flex shrink-0 items-center gap-4">
              <a
                href="#broadsheet"
                className="text-[13.5px] font-bold text-[#121211] whitespace-nowrap tabular-nums transition-colors hover:text-[#B83227]"
              >
                Readlist ({readlistCount})
              </a>

              <div ref={menuWrapRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  aria-label="Account menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] bg-[#121211] text-[11px] font-bold tracking-[0.04em] text-[#F3EFE6] transition-colors hover:bg-[#B83227]"
                >
                  TV
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute top-[calc(100%+8px)] right-0 z-50 w-48 rounded-[2px] border border-[#121211]/15 bg-[#F3EFE6]"
                  >
                    <div className="border-b border-[#121211]/12 px-3.5 py-2.5">
                      <p className="text-[13px] font-bold text-[#121211]">
                        Tymofii V.
                      </p>
                      <p className="text-[11.5px] text-[#635E55]">
                        Archive member
                      </p>
                    </div>
                    <div className="py-1">
                      <a
                        href="#readlist-col"
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between px-3.5 py-2 text-[13px] text-[#121211] tabular-nums transition-colors hover:bg-[#EAE4D6]"
                      >
                        <span>Your readlist</span>
                        <span className="text-[#635E55]">{readlistCount}</span>
                      </a>
                      <a
                        href="#ratings-col"
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="block px-3.5 py-2 text-[13px] text-[#121211] transition-colors hover:bg-[#EAE4D6]"
                      >
                        Your ratings
                      </a>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setMenuOpen(false);
                          onSignOut();
                        }}
                        className="block w-full border-t border-[#121211]/12 px-3.5 py-2 text-left text-[13px] text-[#635E55] transition-colors hover:bg-[#EAE4D6] hover:text-[#121211]"
                      >
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenAuth("login")}
                className="text-[13.5px] font-bold text-[#121211] transition-colors hover:text-[#B83227]"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth("signup")}
                className="inline-flex h-8 items-center justify-center rounded-[2px] bg-[#121211] px-3.5 text-[13px] font-bold text-[#F3EFE6] transition-colors hover:bg-[#B83227]"
              >
                Join archive
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
