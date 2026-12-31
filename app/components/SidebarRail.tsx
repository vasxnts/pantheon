"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { WORKS, getWorkById, type Work } from "@/app/data/catalog";
import PantheonLogo from "./PantheonLogo";

interface SidebarRailProps {
  readlistIds: string[];
  meanScore: string;
  onSelectWork: (workId: string) => void;
  onOpenWork: (workId: string) => void;
}

const NAV_ITEMS = [
  { id: "discover", label: "Discover", href: "#shelf-stage" },
  { id: "browse", label: "Browse", href: "#canonical-index" },
  { id: "top-250", label: "Top 250", href: "#canonical-index" },
  { id: "authors", label: "Authors", href: "#authors" },
  { id: "lists", label: "Lists", href: "#notes" },
] as const;

export default function SidebarRail({
  readlistIds,
  meanScore,
  onSelectWork,
  onOpenWork,
}: SidebarRailProps) {
  const [activeNav, setActiveNav] = useState<string>("discover");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const matches = useMemo<Work[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return WORKS.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        w.author.toLowerCase().includes(q) ||
        w.genre.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";
      if (e.key === "/" && !isTyping) {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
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

  const readlistItems = readlistIds
    .slice(0, 4)
    .map((id) => getWorkById(id))
    .filter((w): w is Work => w !== undefined);

  const showResults = searchOpen && query.trim().length > 0;

  const railContent = (
    <div className="flex h-full flex-col justify-between p-5">
      <div>
        {/* Brand */}
        <a
          href="#shelf-stage"
          onClick={() => {
            setActiveNav("discover");
            setMobileOpen(false);
          }}
          className="inline-flex items-center gap-2.5 focus:outline-none"
        >
          <PantheonLogo size={26} />
          <span className="flex flex-col leading-none">
            <span className="text-lg font-black tracking-tight text-[#F4F4F2]">
              Pantheon
            </span>
            <span className="mt-1 text-[11px] text-[#8B909A]">
              Canonical archive
            </span>
          </span>
        </a>

        {/* Search */}
        <div ref={searchWrapRef} className="relative mt-5" role="search">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8B909A]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchOpen(true);
            }}
            onFocus={() => setSearchOpen(true)}
            placeholder="Search archive..."
            autoComplete="off"
            aria-label="Search works, authors, or editions"
            className="w-full rounded-md border border-white/[0.08] bg-[#171A21] py-2 pr-7 pl-8 text-sm text-[#F4F4F2] placeholder:text-[#8B909A] transition-colors focus:border-white/25 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 -translate-y-1/2 text-[#8B909A] hover:text-[#F4F4F2]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded border border-white/10 px-1 font-mono text-[10px] text-[#8B909A]"
            >
              /
            </kbd>
          )}

          {showResults && (
            <div className="absolute top-[calc(100%+6px)] right-0 left-0 z-50 max-h-64 overflow-y-auto rounded-md border border-white/[0.12] bg-[#16191F] p-1">
              {matches.length === 0 ? (
                <p className="px-2.5 py-3 text-center text-xs text-[#8B909A]">
                  No matching records
                </p>
              ) : (
                matches.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      onSelectWork(w.id);
                      onOpenWork(w.id);
                      setSearchOpen(false);
                      setMobileOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-[4px] px-2 py-1.5 text-left transition-colors hover:bg-white/[0.06]"
                  >
                    <span
                      className="h-3 w-2 shrink-0 rounded-[1px]"
                      style={{ backgroundColor: w.spine.color }}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1 truncate text-xs font-bold text-[#F4F4F2]">
                      {w.title}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-[#8B909A] tabular-nums">
                      {w.rating.toFixed(2)}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Vertical Primary Navigation */}
        <nav aria-label="Primary navigation" className="mt-6 flex flex-col gap-0.5">
          {NAV_ITEMS.map((item) => {
            const active = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActiveNav(item.id);
                  setMobileOpen(false);
                }}
                className={`relative flex items-center rounded-[4px] px-3 py-2 text-[13.5px] font-bold transition-colors ${
                  active
                    ? "bg-[#1B1F27] text-[#F4F4F2]"
                    : "text-[#8B909A] hover:bg-white/[0.04] hover:text-[#F4F4F2]"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 bottom-1.5 left-0 w-[2px] bg-[#F4F4F2]"
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Live Mini Readlist Dock */}
        <div className="mt-8 border-t border-white/[0.08] pt-5">
          <div className="mb-2.5 flex items-baseline justify-between px-1">
            <span className="text-[12px] font-bold text-[#F4F4F2]">
              Your readlist
            </span>
            <span className="font-mono text-[11.5px] text-[#8B909A] tabular-nums">
              {readlistIds.length}
            </span>
          </div>

          {readlistItems.length === 0 ? (
            <p className="px-1 text-xs text-[#8B909A]">
              No works queued yet.
            </p>
          ) : (
            <ul className="flex flex-col gap-0.5">
              {readlistItems.map((work) => (
                <li key={work.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectWork(work.id);
                      onOpenWork(work.id);
                      setMobileOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-[4px] px-1.5 py-1.5 text-left transition-colors hover:bg-white/[0.05]"
                  >
                    <span
                      className="h-3.5 w-[5px] shrink-0 rounded-[1px]"
                      style={{ backgroundColor: work.spine.color }}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 flex-1 truncate text-[12.5px] text-[#D4D6DC]">
                      {work.title}
                    </span>
                    <span className="shrink-0 font-mono text-[10.5px] text-[#8B909A] tabular-nums">
                      {work.pages}p
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Bottom User Anchor */}
      <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-4">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-[#F4F4F2] text-[11px] font-black text-[#0B0C0E]">
          TV
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-[13px] font-bold text-[#F4F4F2]">
            Tymofii
          </p>
          <p className="mt-0.5 text-[11.5px] text-[#8B909A] tabular-nums">
            Mean {meanScore}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Compact Header Strip (only below lg) */}
      <div className="sticky top-0 z-40 flex h-14 w-full items-center justify-between border-b border-white/[0.08] bg-[#0F1115] px-4 lg:hidden">
        <div className="flex items-center gap-2.5">
          <PantheonLogo size={24} />
          <span className="text-base font-black tracking-tight text-[#F4F4F2]">
            Pantheon
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/[0.1] bg-[#16191F] text-[#F4F4F2]"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[240px] border-r border-white/[0.08] bg-[#0F1115]">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-4 right-4 inline-flex h-7 w-7 items-center justify-center rounded text-[#8B909A] hover:text-[#F4F4F2]"
            >
              <X className="h-4 w-4" />
            </button>
            {railContent}
          </aside>
        </div>
      )}

      {/* Desktop Persistent Left Architectural Rail (240px) */}
      <aside className="sticky top-0 hidden h-screen w-[240px] shrink-0 border-r border-white/[0.08] bg-[#0F1115] lg:flex lg:flex-col">
        {railContent}
      </aside>
    </>
  );
}
