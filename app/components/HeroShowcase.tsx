"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { WORKS, type Work } from "@/app/data/catalog";

interface HeroShowcaseProps {
  featuredWork: Work;
  isInReadlist: boolean;
  onSelectWork: (workId: string) => void;
  onOpenWork: (workId: string) => void;
  onToggleReadlist: (workId: string) => void;
}

const FEATURED_SET = WORKS.filter((w) => w.popularRank !== undefined).sort(
  (a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99)
);

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function HeroShowcase({
  featuredWork,
  isInReadlist,
  onSelectWork,
  onOpenWork,
  onToggleReadlist,
}: HeroShowcaseProps) {
  useEffect(() => {
    FEATURED_SET.forEach((work) => {
      if (!work.backdrop) return;
      const img = new Image();
      img.src = work.backdrop;
    });
  }, []);

  const backdropSrc = featuredWork.backdrop ?? "/assets/hero-library.jpg";
  const editionCount = featuredWork.editionCount ?? featuredWork.editions.length;
  const editionChips =
    featuredWork.editionChips ?? featuredWork.editions.map((e) => e.lang);

  return (
    <section
      id="discover"
      aria-label="Canonical spotlight"
      className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#14161A]"
    >
      {/* Main Widescreen Stage */}
      <div className="relative flex min-h-[390px] items-center overflow-hidden lg:min-h-[420px]">
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={backdropSrc}
            src={backdropSrc}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.72 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Smooth editorial horizontal scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111215] via-[#111215]/85 to-[#111215]/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111215]/80 via-transparent to-[#111215]/25"
        />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={featuredWork.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            className="relative z-10 flex w-full flex-col items-start gap-7 px-7 py-9 sm:flex-row sm:items-center sm:gap-10 sm:px-10 lg:px-12 lg:py-11"
          >
            {/* Full-bleed Book Cover */}
            <button
              type="button"
              onClick={() => onOpenWork(featuredWork.id)}
              aria-label={`Open ${featuredWork.title}`}
              className="w-[168px] shrink-0 overflow-hidden rounded-[3px] bg-[#1D2026] shadow-2xl ring-1 ring-white/10 transition-transform duration-300 hover:scale-[1.015] sm:w-[190px] lg:w-[215px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featuredWork.cover}
                alt={`${featuredWork.title} cover`}
                className="aspect-[2/3] w-full object-cover"
              />
            </button>

            {/* Editorial Copy + Edition Unification USP Strip */}
            <div className="min-w-0 flex-1">
              <p className="eyebrow mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[#C87D55]">Canonical Work</span>
                <span aria-hidden="true" className="text-white/25">
                  &middot;
                </span>
                <span>{featuredWork.genre}</span>
              </p>

              <h1 className="text-3xl font-black leading-[1.06] tracking-tight text-[#F3F1EC] sm:text-4xl lg:text-5xl">
                {featuredWork.title}
              </h1>

              <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] font-medium text-[#C8CBD2] tabular-nums">
                <span className="text-[#F3F1EC]">{featuredWork.author}</span>
                <span aria-hidden="true" className="text-white/25">
                  &middot;
                </span>
                <span>{featuredWork.year}</span>
                <span aria-hidden="true" className="text-white/25">
                  &middot;
                </span>
                <span>{featuredWork.pages} pp.</span>
                <span aria-hidden="true" className="text-white/25">
                  &middot;
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="text-[#C87D55]" aria-hidden="true">
                    ★
                  </span>
                  <span className="font-bold text-[#F3F1EC]">
                    {featuredWork.rating.toFixed(2)}
                  </span>
                  {featuredWork.ratingsCount && (
                    <span className="text-[#8E929B]">
                      &middot; {featuredWork.ratingsCount}
                    </span>
                  )}
                </span>
              </p>

              <p className="mt-4 line-clamp-2 max-w-2xl text-[15px] leading-[1.6] text-[#C8CBD2]/90">
                {featuredWork.synopsis}
              </p>

              {/* Pantheon USP Strip: Unified Editions */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-[10.5px] font-bold tracking-[0.12em] text-[#8E929B] uppercase tabular-nums">
                  {editionCount} Editions Unified:
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {editionChips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded border border-white/[0.1] bg-[#16181C]/80 px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#C8CBD2]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenWork(featuredWork.id)}
                  className="inline-flex h-10 items-center justify-center rounded-md bg-[#ECE6D8] px-5 text-[13px] font-bold text-[#0F1012] transition-colors hover:bg-[#F5F1E8]"
                >
                  View Work
                </button>
                <button
                  type="button"
                  onClick={() => onToggleReadlist(featuredWork.id)}
                  className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-md border px-4 text-[13px] font-bold transition-colors ${
                    isInReadlist
                      ? "border-white/20 bg-[#262A32] text-[#ECE6D8] hover:bg-[#2F343E]"
                      : "border-white/15 bg-transparent text-[#F3F1EC] hover:bg-white/5"
                  }`}
                >
                  {isInReadlist ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#C87D55]"
                        aria-hidden="true"
                      />
                      <span>In Readlist</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Readlist</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom 4-Column Horizontal Index Selector Bar */}
      <div
        role="tablist"
        aria-label="Featured canonical works"
        className="grid grid-cols-1 divide-y divide-white/[0.08] border-t border-white/[0.08] bg-[#111215]/90 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
      >
        {FEATURED_SET.map((work, index) => {
          const active = work.id === featuredWork.id;
          return (
            <button
              key={work.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectWork(work.id)}
              className={`group relative flex items-center gap-3.5 px-5 py-3.5 text-left transition-colors ${
                active ? "bg-[#16181C]" : "hover:bg-white/[0.03]"
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#ECE6D8]"
                />
              )}

              <span
                className={`font-mono text-[11px] font-bold tabular-nums ${
                  active ? "text-[#C87D55]" : "text-[#8E929B]"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="w-8 shrink-0 overflow-hidden rounded-[2px] bg-[#1D2026] ring-1 ring-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.cover}
                  alt=""
                  className="aspect-[2/3] w-full object-cover"
                />
              </span>

              <span className="min-w-0 flex-1">
                <span
                  className={`block truncate text-[13px] font-bold leading-tight ${
                    active
                      ? "text-[#F3F1EC]"
                      : "text-[#C8CBD2] group-hover:text-[#F3F1EC]"
                  }`}
                >
                  {work.title}
                </span>
                <span className="mt-1 flex items-center gap-1.5 text-[11.5px] text-[#8E929B] tabular-nums">
                  <span className="truncate">{work.shortAuthor ?? work.author}</span>
                  <span aria-hidden="true" className="text-white/20">
                    &middot;
                  </span>
                  <span className="shrink-0 font-bold text-[#C87D55]">
                    ★ {work.rating.toFixed(2)}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
