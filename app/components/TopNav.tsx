"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Bookmark, ChevronDown, LogOut, Search, X } from "lucide-react";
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
  { id: "browse", label: "Browse", href: "#top-picks" },
  { id: "top-250", label: "Top 250", href: "#ratings" },
  { id: "authors", label: "Authors", href: "#authors" },
  { id: "lists", label: "Lists", href: "#reviews" },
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
            e.title.toLowerCase().includes(q)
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
    <header className="sticky top-0 z-50 h-16 w-full border-b border-white/[0.08] bg-[#07090C]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-[1600px] items-center justify-between gap-4 px-5 lg:px-8">
        {/* Left: Emblem + Wordmark + Flat Horizontal Links */}
        <div className="flex h-full min-w-0 items-center gap-8">
          <a
            href="#top"
            onClick={() => setActiveNav("discover")}
            className="inline-flex shrink-0 items-center gap-2.5 focus:outline-none"
            aria-label="Pantheon home"
          >
            <PantheonLogo size={28} />
            <span className="text-[17px] font-black tracking-tight text-[#F0F4F8]">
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
                  className={`relative inline-flex items-center text-[13.5px] font-bold whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-[#F0F4F8]"
                      : "text-[#7F8D9E] hover:text-[#F0F4F8]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-[1px] left-0 h-[2px] bg-[#57C5B6]"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Center-Right: Clean Rectangular Search + Auth State */}
        <div className="flex items-center gap-4">
          <div
            ref={searchWrapRef}
            className="relative hidden w-60 sm:block md:w-72"
            role="search"
          >
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#7F8D9E]"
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
              placeholder="Search works, authors, editions..."
              autoComplete="off"
              aria-label="Search works, authors, or editions"
              role="combobox"
              aria-controls="search-results"
              aria-expanded={showResults}
              className="h-9 w-full rounded-md border border-white/[0.1] bg-[#0E1217]/95 pr-9 pl-9 text-[13px] text-[#F0F4F8] placeholder:text-[#7F8D9E] transition-colors focus:border-[#57C5B6]/60 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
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
                className="absolute top-1/2 right-2.5 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded text-[#7F8D9E] hover:text-[#F0F4F8]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-2.5 inline-flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded border border-white/[0.1] px-1 font-mono text-[10px] text-[#7F8D9E]"
              >
                /
              </kbd>
            )}

            {showResults && (
              <div
                id="search-results"
                role="listbox"
                className="telemetry-panel absolute top-[calc(100%+6px)] right-0 left-0 z-50 max-h-[340px] overflow-y-auto rounded-md p-1"
              >
                {matches.length === 0 ? (
                  <p className="px-3 py-4 text-center text-[12px] text-[#7F8D9E]">
                    No works matching “{query.trim()}”.
                  </p>
                ) : (
                  matches.map((w, idx) => {
                    const selected = idx === safeResultIndex;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onMouseEnter={() => setActiveResult(idx)}
                        onClick={() => {
                          onOpenWork(w.id);
                          setSearchOpen(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-[4px] px-2.5 py-2 text-left transition-colors ${
                          selected ? "bg-white/[0.07]" : "hover:bg-white/[0.05]"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={w.cover}
                          alt={`${w.title} cover`}
                          className="h-11 w-[30px] shrink-0 rounded-[3px] object-cover ring-1 ring-white/10"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-bold text-[#F0F4F8]">
                            {w.title}
                          </span>
                          <span className="block truncate text-[11.5px] text-[#7F8D9E] tabular-nums">
                            {w.author} &middot; {w.year}
                          </span>
                        </span>
                        <span className="shrink-0 font-mono text-[11.5px] font-bold text-[#57C5B6] tabular-nums">
                          ★ {w.rating.toFixed(2)}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>

          {isSignedIn ? (
            <div className="flex shrink-0 items-center gap-3">
              <a
                href="#readlist"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#0E1217] px-2.5 text-[12.5px] font-bold text-[#B9C4D0] transition-colors hover:border-[#57C5B6]/35 hover:text-[#F0F4F8]"
                aria-label={`Readlist, ${readlistCount} saved works`}
              >
                <Bookmark
                  className="h-3.5 w-3.5 text-[#57C5B6]"
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">Readlist</span>
                <span className="rounded bg-[#57C5B6]/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#57C5B6] tabular-nums">
                  {readlistCount}
                </span>
              </a>

              <div ref={menuWrapRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  aria-label="Account menu"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#0E1217] px-2 text-[12px] font-bold text-[#F0F4F8] transition-colors hover:border-white/25 hover:bg-[#141920]"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#57C5B6]/16 font-mono text-[10.5px] font-bold text-[#57C5B6] ring-1 ring-[#57C5B6]/35">
                    TV
                  </span>
                  <ChevronDown
                    className="h-3.5 w-3.5 text-[#7F8D9E]"
                    aria-hidden="true"
                  />
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="telemetry-panel absolute top-[calc(100%+6px)] right-0 z-50 w-48 rounded-md p-1"
                  >
                    <div className="border-b border-white/[0.08] px-3 py-2">
                      <p className="text-[12.5px] font-bold text-[#F0F4F8]">
                        Tymofii V.
                      </p>
                      <p className="text-[11px] text-[#7F8D9E]">
                        Member &middot; Demo session
                      </p>
                    </div>
                    <a
                      href="#readlist"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="mt-1 flex items-center justify-between rounded-[4px] px-3 py-2 text-[12.5px] text-[#B9C4D0] transition-colors hover:bg-white/[0.06] hover:text-[#F0F4F8]"
                    >
                      <span>Your readlist</span>
                      <span className="font-mono text-[11px] text-[#7F8D9E] tabular-nums">
                        {readlistCount}
                      </span>
                    </a>
                    <a
                      href="#ratings"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-[4px] px-3 py-2 text-[12.5px] text-[#B9C4D0] transition-colors hover:bg-white/[0.06] hover:text-[#F0F4F8]"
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
                      className="mt-1 flex w-full items-center gap-2 rounded-[4px] border-t border-white/[0.08] px-3 py-2 text-left text-[12.5px] text-[#7F8D9E] transition-colors hover:bg-white/[0.06] hover:text-[#F0F4F8]"
                    >
                      <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sign out</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenAuth("login")}
                className="inline-flex h-9 items-center justify-center rounded-md border border-white/[0.12] px-3.5 text-[12.5px] font-bold text-[#F0F4F8] transition-colors hover:bg-white/[0.06]"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth("signup")}
                className="inline-flex h-9 items-center justify-center rounded-md bg-[#EBF1F7] px-3.5 text-[12.5px] font-bold text-[#07090C] transition-colors hover:bg-white"
              >
                Sign up
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
