"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Plus } from "lucide-react";
import { WORKS, type Work } from "@/app/data/catalog";

interface HeroShowcaseProps {
  featuredWork: Work;
  isInReadlist: boolean;
  onSelectWork: (workId: string) => void;
  onOpenWork: (workId: string) => void;
  onToggleReadlist: (workId: string) => void;
}

const POPULAR_FOUR = WORKS.filter((w) => w.popularRank !== undefined).sort(
  (a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99)
);

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export default function HeroShowcase({
  featuredWork,
  isInReadlist,
  onSelectWork,
  onOpenWork,
  onToggleReadlist,
}: HeroShowcaseProps) {
  // Preload all 4 per-book backdrops so switching feels instantaneous.
  useEffect(() => {
    POPULAR_FOUR.forEach((work) => {
      if (!work.backdrop) return;
      const img = new Image();
      img.src = work.backdrop;
    });
  }, []);

  const backdropSrc = featuredWork.backdrop ?? "/assets/hero-library.jpg";

  return (
    <section
      id="discover"
      aria-label="Featured work and popular works"
      className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12"
    >
      {/* Left 8 cols: Featured Work Spotlight with bespoke per-book backdrop */}
      <article className="relative flex min-h-[436px] items-center overflow-hidden rounded-lg border border-white/[0.1] bg-[#0B0E12] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:col-span-8 lg:h-[468px]">
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={backdropSrc}
            src={backdropSrc}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 0.72, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_SMOOTH }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Cool dark orbital scrim for crisp text legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07090C]/95 via-[#07090C]/78 to-[#090E14]/28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090C]/85 via-transparent to-[#07090C]/30"
        />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={featuredWork.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: EASE_SMOOTH }}
            className="relative z-10 flex w-full flex-col items-start gap-7 px-7 py-8 sm:flex-row sm:items-center sm:gap-9 sm:px-10"
          >
            <button
              type="button"
              onClick={() => onOpenWork(featuredWork.id)}
              aria-label={`Open ${featuredWork.title}`}
              className="w-[162px] shrink-0 overflow-hidden rounded-[4px] bg-[#141920] shadow-[0_20px_42px_rgba(0,0,0,0.62)] ring-1 ring-white/15 transition-transform duration-300 hover:scale-[1.015] sm:w-[198px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featuredWork.cover}
                alt={`${featuredWork.title} cover`}
                className="aspect-[2/3] w-full object-cover"
              />
            </button>

            <div className="min-w-0 flex-1">
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded border border-[#57C5B6]/30 bg-[#57C5B6]/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#57C5B6] tabular-nums">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#57C5B6]"
                  />
                  <span>#{featuredWork.popularRank ?? 1} Popular</span>
                </span>
                <span className="text-[12.5px] text-[#B9C4D0]">
                  {featuredWork.genre}
                </span>
                <span className="text-[12.5px] text-[#7F8D9E] tabular-nums">
                  &middot; {featuredWork.editionCount} editions unified
                </span>
              </div>

              <h1 className="text-3xl font-black leading-[1.06] tracking-tight text-[#F0F4F8] sm:text-4xl lg:text-[44px]">
                {featuredWork.title}
              </h1>

              <p className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] font-medium text-[#B9C4D0] tabular-nums">
                <span className="font-bold text-[#F0F4F8]">
                  {featuredWork.author}
                </span>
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
                <span className="inline-flex items-center gap-1 font-mono font-bold text-[#F0F4F8]">
                  <span className="text-[#57C5B6]" aria-hidden="true">
                    ★
                  </span>
                  <span>{featuredWork.rating.toFixed(2)}</span>
                </span>
              </p>

              <p className="mt-4 mb-6 line-clamp-2 max-w-xl text-[14.5px] leading-[1.6] text-[#C8D3DF]">
                {featuredWork.synopsis}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenWork(featuredWork.id)}
                  className="inline-flex h-10 items-center justify-center rounded-md bg-[#EBF1F7] px-5 text-[13px] font-bold text-[#07090C] transition-colors hover:bg-white"
                >
                  View work
                </button>
                <button
                  type="button"
                  onClick={() => onToggleReadlist(featuredWork.id)}
                  className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-md border px-4 text-[13px] font-bold backdrop-blur-sm transition-colors ${
                    isInReadlist
                      ? "border-[#57C5B6]/35 bg-[#57C5B6]/14 text-[#F0F4F8] hover:bg-[#57C5B6]/20"
                      : "border-white/[0.15] bg-[#0E1217]/70 text-[#F0F4F8] hover:border-white/30 hover:bg-[#141920]/85"
                  }`}
                >
                  {isInReadlist ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#57C5B6]"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>In readlist</span>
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
      </article>

      {/* Right 4 cols: Frosted Dark-Slate "Popular now" Rail */}
      <aside
        aria-labelledby="popular-heading"
        className="telemetry-panel flex flex-col justify-between rounded-lg p-5 lg:col-span-4 lg:h-[468px]"
      >
        <div>
          <div className="mb-3 flex items-center justify-between border-b border-white/[0.08] pb-3">
            <h2
              id="popular-heading"
              className="flex items-center gap-2 text-[14px] font-black tracking-tight text-[#F0F4F8]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#57C5B6]"
              />
              <span>Popular now</span>
            </h2>
            <a
              href="#top-picks"
              className="inline-flex items-center gap-1 text-[12px] font-bold text-[#7F8D9E] transition-colors hover:text-[#57C5B6]"
            >
              <span>Browse all</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <ul className="divide-y divide-white/[0.06]">
            {POPULAR_FOUR.map((w) => {
              const active = w.id === featuredWork.id;
              return (
                <li key={w.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectWork(w.id)}
                    className={`flex w-full items-center gap-3.5 rounded-r-[4px] border-l-2 px-3 py-3 text-left transition-colors ${
                      active
                        ? "border-[#57C5B6] bg-[#57C5B6]/[0.08]"
                        : "border-transparent hover:bg-white/[0.035]"
                    }`}
                  >
                    <span
                      className={`w-5 shrink-0 font-mono text-[11.5px] font-bold tabular-nums ${
                        active ? "text-[#57C5B6]" : "text-[#7F8D9E]"
                      }`}
                    >
                      {String(w.popularRank ?? 0).padStart(2, "0")}
                    </span>

                    <span className="w-11 shrink-0 overflow-hidden rounded-[4px] bg-[#141920] ring-1 ring-white/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={w.cover}
                        alt={`${w.title} cover`}
                        className="aspect-[2/3] w-full object-cover"
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={`block truncate text-[13.5px] font-bold leading-snug ${
                          active ? "text-[#F0F4F8]" : "text-[#C8D3DF]"
                        }`}
                      >
                        {w.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[12px] text-[#7F8D9E] tabular-nums">
                        {w.author} &middot; {w.year}
                      </span>
                      <span className="mt-1 inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-[#57C5B6] tabular-nums">
                        <span aria-hidden="true">★</span>
                        <span>{w.rating.toFixed(2)}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-3 hidden border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#7F8D9E] lg:block">
          4 featured works &middot; unique atmospheric backdrops
        </p>
      </aside>
    </section>
  );
}
