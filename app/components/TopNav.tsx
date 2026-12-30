"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { WORKS, type Work } from "@/app/data/catalog";
import PantheonLogo from "./PantheonLogo";

interface TopNavProps {
  readlistCount: number;
  onOpenWork: (workId: string) => void;
  onOpenAuth: (mode: "login" | "signup") => void;
}

export default function TopNav({
  readlistCount,
  onOpenWork,
  onOpenAuth,
}: TopNavProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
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
        setOpen(false);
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

  const showResults = open && query.trim().length > 0;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-[#12100e]/92 backdrop-blur-md">
      <div className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-2.5 md:h-[68px] md:flex-nowrap md:gap-5 md:px-6 md:py-0">
        <div className="flex shrink-0 items-center gap-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5"
            aria-label="Pantheon home"
          >
            <PantheonLogo size={38} />
            <span className="flex flex-col leading-[1.15]">
              <span className="font-serif text-[18px] font-bold tracking-[-0.015em] text-foreground">
                Pantheon
              </span>
              <span className="mt-0.5 text-[11px] tracking-[0.005em] text-muted">
                One work, one page
              </span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-5 md:flex"
            aria-label="Primary navigation"
          >
            <a
              href="#discover"
              className="py-1.5 text-[13.5px] font-medium text-foreground transition-colors hover:text-accent"
            >
              Discover
            </a>
            <a
              href="#readlist"
              className="inline-flex items-center gap-1.5 py-1.5 text-[13.5px] font-medium text-secondary transition-colors hover:text-foreground"
            >
              <span>Readlist</span>
              <span className="inline-flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-accent-soft px-1.5 font-mono text-[10.5px] font-semibold text-[#e66482]">
                {readlistCount}
              </span>
            </a>
            <a
              href="#ratings"
              className="py-1.5 text-[13.5px] font-medium text-secondary transition-colors hover:text-foreground"
            >
              Ratings
            </a>
          </nav>
        </div>

        <div
          ref={wrapRef}
          className="relative order-3 w-full min-w-[200px] flex-1 md:order-none md:max-w-[440px]"
          role="search"
        >
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            placeholder="Search works, authors, or ISBN..."
            autoComplete="off"
            aria-label="Search works, authors, or ISBN"
            role="combobox"
            aria-controls="search-results"
            aria-expanded={showResults}
            className="h-[38px] w-full rounded-full border border-border bg-[#1c1916] pr-9 pl-9 text-[13px] text-foreground placeholder:text-muted transition-all focus:border-border-strong focus:bg-surface-elevated focus:ring-3 focus:ring-accent/18 focus:outline-none"
          />
          <kbd
            className="pointer-events-none absolute top-1/2 right-3 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-[5px] border border-border-strong bg-subtle font-mono text-[11px] text-muted"
            aria-hidden="true"
          >
            /
          </kbd>

          {showResults && (
            <div
              id="search-results"
              role="listbox"
              className="absolute top-[calc(100%+8px)] right-0 left-0 z-50 max-h-[360px] overflow-y-auto rounded-xl border border-border-strong bg-surface-elevated p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.6)]"
            >
              {matches.length === 0 ? (
                <p className="px-3 py-4 text-center text-[12.5px] text-muted">
                  No canonical works matching “{query.trim()}”.
                </p>
              ) : (
                matches.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    role="option"
                    aria-selected={false}
                    onClick={() => {
                      onOpenWork(w.id);
                      setOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[#2a2622]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={w.cover}
                      alt={`${w.title} cover`}
                      className="h-12 w-[34px] shrink-0 rounded border border-border object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-semibold text-foreground">
                        {w.title}
                      </span>
                      <span className="block truncate text-[11.5px] text-muted">
                        {w.author} &middot; {w.year}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[11.5px] text-secondary">
                      <span className="text-accent">★</span>{" "}
                      {w.rating.toFixed(2)}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenAuth("login")}
            className="inline-flex h-9 items-center justify-center rounded-full border border-border-strong bg-surface px-[18px] text-[13px] font-semibold whitespace-nowrap text-foreground transition-colors hover:bg-subtle"
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth("signup")}
            className="inline-flex h-9 items-center justify-center rounded-full border border-accent bg-accent px-[18px] text-[13px] font-semibold whitespace-nowrap text-white transition-colors hover:border-accent-hover hover:bg-accent-hover"
          >
            Sign up
          </button>
        </div>
      </div>
    </header>
  );
}
