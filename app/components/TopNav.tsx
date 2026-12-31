"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { WORKS, type Work } from "@/app/data/catalog";
import PantheonLogo from "./PantheonLogo";

interface TopNavProps {
  readlistCount: number;
  onOpenWork: (workId: string) => void;
  onOpenAuth: (mode: "login" | "signup") => void;
}

const NAV_ITEMS = [
  { id: "discover", label: "Discover", href: "#discover" },
  { id: "authors", label: "Authors", href: "#authors" },
  { id: "top-picks", label: "Picks", href: "#top-picks" },
  { id: "readlist", label: "Readlist", href: "#readlist", showCount: true },
  { id: "ratings", label: "Ratings", href: "#ratings" },
] as const;

export default function TopNav({
  readlistCount,
  onOpenWork,
  onOpenAuth,
}: TopNavProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("discover");
  const [activeResult, setActiveResult] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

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
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
      if ((e.key === "/" || (e.key === "k" && (e.metaKey || e.ctrlKey))) && !isTyping) {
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
  const safeResultIndex =
    matches.length > 0 ? Math.min(activeResult, matches.length - 1) : 0;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-b border-white/[0.09] bg-[#0b0a09]/92 shadow-[0_14px_38px_rgba(0,0,0,0.58)] backdrop-blur-xl"
          : "border-b border-white/[0.06] bg-[#0d0c0b]/78 backdrop-blur-lg"
      }`}
    >
      {/* Subtle architectural top hairline */}
      <div
        className="pointer-events-none h-[1px] w-full bg-[linear-gradient(90deg,transparent_0%,rgba(229,179,76,0.38)_20%,rgba(184,41,74,0.65)_50%,rgba(229,179,76,0.38)_80%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-5 py-2.5 lg:grid lg:h-[74px] lg:grid-cols-[auto_1fr_auto] lg:flex-nowrap lg:gap-6 lg:px-7 lg:py-0">
        {/* Left: Frameless Emblem & Wordmark Lockup */}
        <a
          href="#top"
          className="group inline-flex shrink-0 items-center gap-3 focus:outline-none"
          aria-label="Pantheon home"
        >
          <PantheonLogo
            size={42}
            className="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
          <span className="flex flex-col leading-none">
            <span className="font-sans text-[17px] font-black tracking-[0.18em] text-[#f7f2e9] uppercase transition-colors group-hover:text-[#f2cc74]">
              Pantheon
            </span>
            <span className="mt-[5px] flex items-center gap-1.5 text-[9.5px] font-bold tracking-[0.22em] text-[#c7b9a5]/75 uppercase">
              <span
                className="h-[3px] w-[3px] rounded-full bg-gold"
                aria-hidden="true"
              />
              <span>Canonical Archive</span>
            </span>
          </span>
        </a>

        {/* Center: Navigation Rail + Search */}
        <div className="order-3 flex w-full min-w-0 items-center justify-center gap-3 lg:order-none lg:gap-4">
          <nav
            aria-label="Primary navigation"
            className="hidden shrink-0 items-center rounded-full border border-white/[0.08] bg-white/[0.03] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] min-[1160px]:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveNav(item.id)}
                  className={`relative inline-flex h-[32px] items-center gap-1.5 rounded-full px-3 text-[12.5px] font-bold whitespace-nowrap transition-colors xl:px-3.5 ${
                    isActive
                      ? "text-[#f8f4ed]"
                      : "text-[#a9a093] hover:text-[#ebe4da]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full border border-white/[0.11] bg-[linear-gradient(180deg,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.04)_100%)] shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  {"showCount" in item && item.showCount && (
                    <span className="relative z-10 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent/22 px-1 font-mono text-[10px] font-semibold text-[#f17f99] ring-1 ring-accent/35">
                      {readlistCount}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Command Search */}
          <div
            ref={wrapRef}
            className="relative w-full min-w-[180px] flex-1 lg:max-w-[360px]"
            role="search"
          >
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9b9286]"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveResult(0);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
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
                    setOpen(false);
                  }
                }
              }}
              placeholder="Search works, authors, ISBN…"
              autoComplete="off"
              aria-label="Search works, authors, or ISBN"
              role="combobox"
              aria-controls="search-results"
              aria-expanded={showResults}
              className="h-[40px] w-full rounded-full border border-white/[0.09] bg-[#161412]/88 pr-11 pl-10 text-[13px] text-foreground placeholder:text-[#8d8478] shadow-[inset_0_1px_2px_rgba(0,0,0,0.45)] transition-all focus:border-gold/50 focus:bg-[#1c1916] focus:ring-2 focus:ring-gold/15 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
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
                className="absolute top-1/2 right-3 inline-flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-white/[0.08] text-secondary transition-colors hover:bg-white/[0.16] hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            ) : (
              <kbd
                className="pointer-events-none absolute top-1/2 right-3 inline-flex h-[22px] min-w-[22px] -translate-y-1/2 items-center justify-center rounded-md border border-white/[0.1] bg-white/[0.05] px-1.5 font-mono text-[10.5px] font-medium text-[#9f968a]"
                aria-hidden="true"
              >
                /
              </kbd>
            )}

            <AnimatePresence>
              {showResults && (
                <motion.div
                  id="search-results"
                  role="listbox"
                  initial={{ opacity: 0, y: 6, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.99 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-[calc(100%+10px)] right-0 left-0 z-50 max-h-[380px] overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#161412]/97 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.72)] backdrop-blur-xl"
                >
                  {matches.length === 0 ? (
                    <p className="px-3 py-5 text-center text-[12.5px] text-muted">
                      No canonical works matching “{query.trim()}”.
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
                            setOpen(false);
                          }}
                          className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors ${
                            selected
                              ? "bg-white/[0.09]"
                              : "hover:bg-white/[0.06]"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={w.cover}
                            alt={`${w.title} cover`}
                            className="h-12 w-[34px] shrink-0 rounded-[4px] border border-white/10 object-cover"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13px] font-bold text-foreground">
                              {w.title}
                            </span>
                            <span className="block truncate text-[11.5px] text-muted">
                              {w.author} &middot; {w.year}
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-2 font-mono text-[11.5px] text-secondary">
                            <span>
                              <span className="text-accent">★</span>{" "}
                              {w.rating.toFixed(2)}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                          </span>
                        </button>
                      );
                    })
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Refined Auth Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenAuth("login")}
            className="inline-flex h-[38px] items-center justify-center rounded-full border border-transparent px-4 text-[13px] font-bold whitespace-nowrap text-[#d6cec2] transition-colors hover:border-white/[0.1] hover:bg-white/[0.06] hover:text-white"
          >
            Log in
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => onOpenAuth("signup")}
            className="inline-flex h-[38px] items-center justify-center rounded-full border border-[#df4c70]/45 bg-[linear-gradient(180deg,#cc3156_0%,#a82242_100%)] px-5 text-[13px] font-bold whitespace-nowrap text-white shadow-[0_6px_20px_rgba(184,41,74,0.34),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all hover:brightness-110"
          >
            Sign up
          </motion.button>
        </div>
      </div>

      {/* Scroll-linked editorial progress hairline */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="pointer-events-none h-[1.5px] w-full bg-[linear-gradient(90deg,#e5b34c_0%,#b8294a_62%,#f6d887_100%)] opacity-85"
        aria-hidden="true"
      />
    </header>
  );
}
