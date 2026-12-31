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
  { id: "lists", label: "Lists", href: "#community" },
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
    <header className="sticky top-0 z-50 h-16 w-full border-b border-white/[0.08] bg-[#0C0D10]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-6">
        {/* Left: Emblem + Wordmark + Flat Navigation */}
        <div className="flex h-full min-w-0 items-center gap-8">
          <a
            href="#top"
            onClick={() => setActiveNav("discover")}
            className="inline-flex shrink-0 items-center gap-2.5 focus:outline-none"
            aria-label="Pantheon home"
          >
            <PantheonLogo size={28} />
            <span className="text-[15px] font-black tracking-[0.18em] text-[#F3F1EC] uppercase">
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
                  className={`relative inline-flex items-center text-[13px] font-bold tracking-[0.02em] whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-[#F3F1EC]"
                      : "text-[#8E929B] hover:text-[#F3F1EC]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-[1px] left-0 h-[2px] bg-[#D4A853]"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Center-Right: Rectangular Search + Auth State */}
        <div className="flex items-center gap-4">
          <div
            ref={searchWrapRef}
            className="relative hidden w-60 sm:block md:w-72"
            role="search"
          >
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8E929B]"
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
              placeholder="Search works, authors, ISBN..."
              autoComplete="off"
              aria-label="Search works, authors, or ISBN"
              role="combobox"
              aria-controls="search-results"
              aria-expanded={showResults}
              className="h-9 w-full rounded-md border border-white/10 bg-[#15181E] pr-9 pl-9 text-[13px] text-[#F3F1EC] placeholder:text-[#8E929B] transition-colors focus:border-[#D4A853] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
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
                className="absolute top-1/2 right-2.5 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded text-[#8E929B] transition-colors hover:text-[#F3F1EC]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-2.5 inline-flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded border border-white/10 px-1 font-mono text-[10px] text-[#8E929B]"
              >
                /
              </kbd>
            )}

            {showResults && (
              <div
                id="search-results"
                role="listbox"
                className="absolute top-[calc(100%+6px)] right-0 left-0 z-50 max-h-[340px] overflow-y-auto rounded-md border border-white/12 bg-[#13151A] p-1"
              >
                {matches.length === 0 ? (
                  <p className="px-3 py-4 text-center text-[12px] text-[#8E929B]">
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
                          selected ? "bg-[#191C22]" : "hover:bg-[#191C22]"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={w.cover}
                          alt={`${w.title} cover`}
                          className="h-11 w-[30px] shrink-0 rounded-[2px] object-cover ring-1 ring-inset ring-white/10"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-bold text-[#F3F1EC]">
                            {w.title}
                          </span>
                          <span className="block truncate text-[11.5px] text-[#8E929B] tabular-nums">
                            {w.author} &middot; {w.year}
                          </span>
                        </span>
                        <span className="shrink-0 text-[11.5px] font-bold text-[#D4A853] tabular-nums">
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
                className="inline-flex h-9 items-center gap-1.5 rounded-md px-2.5 text-[12.5px] font-bold text-[#C8CBD2] transition-colors hover:bg-[#191C22] hover:text-[#F3F1EC]"
                aria-label={`Readlist, ${readlistCount} saved works`}
              >
                <Bookmark
                  className="h-3.5 w-3.5 text-[#D4A853]"
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">Readlist</span>
                <span className="rounded bg-[#2A2E37] px-1.5 py-0.5 text-[11px] font-bold text-[#F3F1EC] tabular-nums">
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
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/10 bg-[#13151A] px-2 text-[12px] font-bold text-[#F3F1EC] transition-colors hover:border-white/25 hover:bg-[#191C22]"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-[#D4A853] text-[10.5px] font-black text-[#0C0D10]">
                    TV
                  </span>
                  <ChevronDown
                    className="h-3.5 w-3.5 text-[#8E929B]"
                    aria-hidden="true"
                  />
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute top-[calc(100%+6px)] right-0 z-50 w-48 rounded-md border border-white/12 bg-[#13151A] p-1"
                  >
                    <div className="border-b border-white/[0.06] px-3 py-2">
                      <p className="text-[12.5px] font-bold text-[#F3F1EC]">
                        Tymofii V.
                      </p>
                      <p className="text-[11px] text-[#8E929B]">
                        Member &middot; Demo session
                      </p>
                    </div>
                    <a
                      href="#readlist"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="mt-1 flex items-center justify-between rounded-[4px] px-3 py-2 text-[12.5px] text-[#C8CBD2] transition-colors hover:bg-[#191C22] hover:text-[#F3F1EC]"
                    >
                      <span>Your readlist</span>
                      <span className="text-[11px] text-[#8E929B] tabular-nums">
                        {readlistCount}
                      </span>
                    </a>
                    <a
                      href="#ratings"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-[4px] px-3 py-2 text-[12.5px] text-[#C8CBD2] transition-colors hover:bg-[#191C22] hover:text-[#F3F1EC]"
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
                      className="mt-1 flex w-full items-center gap-2 border-t border-white/[0.06] rounded-[4px] px-3 py-2 text-left text-[12.5px] text-[#8E929B] transition-colors hover:bg-[#191C22] hover:text-[#F3F1EC]"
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
                className="inline-flex h-9 items-center justify-center rounded-md border border-white/10 px-3.5 text-[12.5px] font-bold text-[#F3F1EC] transition-colors hover:border-white/25 hover:bg-[#191C22]"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth("signup")}
                className="inline-flex h-9 items-center justify-center rounded-md bg-[#D4A853] px-3.5 text-[12.5px] font-bold text-[#0C0D10] transition-colors hover:bg-[#E2B969]"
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
