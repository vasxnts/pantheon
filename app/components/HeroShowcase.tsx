"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bookmark, Check, Plus } from "lucide-react";
import { WORKS, type Work } from "@/app/data/catalog";

interface HeroShowcaseProps {
  featuredWork: Work;
  isInReadlist: boolean;
  onSelectWork: (workId: string) => void;
  onOpenWork: (workId: string) => void;
  onToggleReadlist: (workId: string) => void;
}

const POPULAR_WORKS = WORKS.filter((w) => w.popularRank !== undefined).sort(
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
    POPULAR_WORKS.forEach((work) => {
      if (!work.backdrop) return;
      const img = new Image();
      img.src = work.backdrop;
    });
  }, []);

  const backdropSrc = featuredWork.backdrop ?? "/assets/hero-library.jpg";

  return (
    <section
      id="discover"
      aria-label="Featured work and popular chart"
      className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
    >
      {/* Left 8 Columns: Editorial Hero Showcase */}
      <article className="relative flex min-h-[420px] items-center overflow-hidden rounded-lg border border-white/[0.08] bg-[#13151A] lg:col-span-8 lg:h-[456px]">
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

        {/* Rich cinematic scrim gradient: dark left to transparent right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C0D10] via-[#0C0D10]/78 to-[#0C0D10]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C0D10]/85 via-transparent to-[#0C0D10]/30"
        />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={featuredWork.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            className="relative z-10 flex w-full flex-col items-start gap-6 px-7 py-8 sm:flex-row sm:items-center sm:gap-8 sm:px-9"
          >
            <button
              type="button"
              onClick={() => onOpenWork(featuredWork.id)}
              aria-label={`Open ${featuredWork.title}`}
              className="w-[152px] shrink-0 overflow-hidden rounded-[3px] bg-[#191C22] ring-1 ring-inset ring-white/10 shadow-[0_18px_36px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-[1.015] sm:w-[192px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featuredWork.cover}
                alt={`${featuredWork.title} cover`}
                className="aspect-[2/3] w-full object-cover"
              />
            </button>

            <div className="min-w-0 flex-1">
              <p className="eyebrow mb-3 flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
                <span className="text-[#D4A853]">
                  #{featuredWork.popularRank ?? 1} Canonical Pick
                </span>
                <span aria-hidden="true" className="text-white/25">
                  &middot;
                </span>
                <span>{featuredWork.genre}</span>
              </p>

              <h1 className="text-3xl font-black leading-[1.08] tracking-tight text-[#F3F1EC] sm:text-4xl">
                {featuredWork.title}
              </h1>

              <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] font-medium text-[#C8CBD2] tabular-nums">
                <span>{featuredWork.author}</span>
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
                <span className="inline-flex items-center gap-1 font-bold text-[#F3F1EC]">
                  <span className="text-[#D4A853]" aria-hidden="true">
                    ★
                  </span>
                  <span>{featuredWork.rating.toFixed(2)}</span>
                </span>
              </p>

              <p className="mt-4 mb-6 line-clamp-3 max-w-xl text-[14.5px] leading-[1.6] text-[#C8CBD2]/90">
                {featuredWork.synopsis}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenWork(featuredWork.id)}
                  className="inline-flex h-10 items-center justify-center rounded-md bg-[#D4A853] px-5 text-[13px] font-bold text-[#0C0D10] transition-colors hover:bg-[#E2B969]"
                >
                  View Work
                </button>
                <button
                  type="button"
                  onClick={() => onToggleReadlist(featuredWork.id)}
                  className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-md border px-4 text-[13px] font-bold transition-colors ${
                    isInReadlist
                      ? "border-white/12 bg-[#2A2E37] text-[#F3F1EC] hover:bg-[#343944]"
                      : "border-white/15 bg-[#13151A]/80 text-[#F3F1EC] hover:border-white/30 hover:bg-[#191C22]"
                  }`}
                >
                  {isInReadlist ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#D4A853]"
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
      </article>

      {/* Right 4 Columns: Flat Hairline-Separated "Popular Now" Rail */}
      <aside
        aria-labelledby="popular-heading"
        className="flex flex-col justify-between lg:col-span-4 lg:h-[456px]"
      >
        <div>
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <h2
              id="popular-heading"
              className="eyebrow flex items-center gap-2 text-[#F3F1EC]"
            >
              <span
                aria-hidden="true"
                className="h-3.5 w-[2.5px] bg-[#D4A853]"
              />
              <span>Popular Now</span>
            </h2>
            <a
              href="#top-picks"
              className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#8E929B] transition-colors hover:text-[#D4A853]"
            >
              <span>View chart</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <ul className="divide-y divide-white/[0.06]">
            {POPULAR_WORKS.map((w) => {
              const active = w.id === featuredWork.id;
              return (
                <li key={w.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectWork(w.id)}
                    className={`flex w-full items-center gap-3.5 border-l-2 px-3 py-3 text-left transition-colors ${
                      active
                        ? "border-[#D4A853] bg-white/[0.04]"
                        : "border-transparent hover:bg-white/[0.025]"
                    }`}
                  >
                    <span className="w-5 shrink-0 font-mono text-[11.5px] font-bold text-[#8E929B] tabular-nums">
                      {String(w.popularRank ?? 0).padStart(2, "0")}
                    </span>
                    <span className="w-11 shrink-0 overflow-hidden rounded-[3px] bg-[#191C22] ring-1 ring-inset ring-white/10">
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
                          active ? "text-[#F3F1EC]" : "text-[#C8CBD2]"
                        }`}
                      >
                        {w.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[12px] text-[#8E929B] tabular-nums">
                        {w.author} &middot; {w.year}
                      </span>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#D4A853] tabular-nums">
                        <span aria-hidden="true">★</span>
                        <span>{w.rating.toFixed(2)}</span>
                      </span>
                    </span>
                    {active && (
                      <Bookmark
                        className="h-3.5 w-3.5 shrink-0 text-[#D4A853]"
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-4 hidden border-t border-white/[0.06] pt-3 text-[11.5px] text-[#8E929B] lg:block">
          One canonical record per work, uniting translations and editions.
        </p>
      </aside>
    </section>
  );
}
