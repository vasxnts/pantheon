"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronRight } from "lucide-react";
import { WORKS, type Work } from "@/app/data/catalog";

interface HeroShowcaseProps {
  featuredWork: Work;
  isInReadlist: boolean;
  onSelectWork: (workId: string) => void;
  onOpenWork: (workId: string) => void;
  onToggleReadlist: (workId: string) => void;
}

const TOP_FOUR = WORKS.filter((w) => w.popularRank !== undefined).sort(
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
  // Preload all featured book backdrops so switching feels instantaneous.
  useEffect(() => {
    TOP_FOUR.forEach((work) => {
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
      className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_356px]"
    >
      {/* Featured Work Hero Card */}
      <article className="relative flex min-h-[448px] items-end overflow-hidden rounded-[14px] border border-border bg-[#0b0908] shadow-[0_18px_46px_rgba(0,0,0,0.48)]">
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={backdropSrc}
            src={backdropSrc}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.88, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.55, ease: EASE_EDITORIAL },
              scale: { duration: 1.05, ease: EASE_EDITORIAL },
            }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center will-change-[opacity,transform]"
          />
        </AnimatePresence>
        <div className="hero-scrim pointer-events-none absolute inset-0" aria-hidden="true" />

        <AnimatePresence mode="wait">
          <motion.div
            key={featuredWork.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
            className="relative z-10 flex w-full flex-col items-start gap-5 px-6 py-7 sm:flex-row sm:items-end sm:gap-[32px] sm:px-[38px] sm:pt-9 sm:pb-[36px]"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
              className="aspect-[2/2.9] w-[150px] shrink-0 overflow-hidden rounded-[6px] bg-[#1e1b18] shadow-[0_22px_48px_rgba(0,0,0,0.68),0_0_0_1px_rgba(255,255,255,0.12)] sm:w-[190px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featuredWork.cover}
                alt={`${featuredWork.title} cover`}
                className="h-full w-full object-cover"
              />
            </motion.div>

            <div className="min-w-0 flex-1 pb-1">
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="inline-flex h-[26px] items-center gap-1.5 rounded-full border border-white/15 bg-[#12100e]/85 px-[11px] font-mono text-[11.5px] font-semibold text-foreground backdrop-blur-sm">
                  <span className="text-accent" aria-hidden="true">
                    ★
                  </span>
                  <span>{featuredWork.rating.toFixed(2)} / 5.0</span>
                </span>
                <span className="text-[13px] font-medium text-[#e8e1d7]/85">
                  {featuredWork.genre}
                </span>
              </div>

              <h1 className="font-sans text-[clamp(32px,3.6vw,50px)] font-black leading-[1.06] tracking-[-0.025em] text-[#f7f3ec]">
                {featuredWork.title}
              </h1>
              <p className="mt-2.5 text-[14px] text-[#e5ddd2]/82">
                {featuredWork.author} &middot; {featuredWork.year} &middot;{" "}
                {featuredWork.pages} pages
              </p>
              <p className="mt-3 mb-[22px] max-w-[520px] text-[14.5px] leading-[1.58] text-[#dcd4c9]/88">
                {featuredWork.synopsis}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenWork(featuredWork.id)}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-accent bg-accent px-5 text-[13px] font-bold whitespace-nowrap text-white shadow-[0_8px_22px_rgba(184,41,74,0.32)] transition-colors hover:border-accent-hover hover:bg-accent-hover"
                >
                  <BookOpen className="h-[15px] w-[15px]" aria-hidden="true" />
                  <span>View work</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onToggleReadlist(featuredWork.id)}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-white/22 bg-white/10 px-5 text-[13px] font-bold whitespace-nowrap text-[#f5f0e8] backdrop-blur-sm transition-colors hover:border-white/35 hover:bg-white/16"
                >
                  {isInReadlist ? "✓ In readlist" : "+ Add to readlist"}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </article>

      {/* Popular Works Sidebar */}
      <aside
        aria-labelledby="popular-heading"
        className="flex flex-col rounded-[14px] border border-border bg-surface p-5 shadow-[0_8px_28px_rgba(0,0,0,0.3)]"
      >
        <div className="mb-3.5 flex items-baseline justify-between gap-3">
          <h2
            id="popular-heading"
            className="font-sans text-[20px] font-black tracking-[-0.02em] text-[#e05272]"
          >
            Popular works now
          </h2>
          <span className="text-[11.5px] text-muted">Top 4</span>
        </div>

        <div
          className="grid flex-1 grid-cols-1 gap-[9px] sm:grid-cols-2 lg:grid-cols-1"
          role="list"
        >
          {TOP_FOUR.map((w) => {
            const active = w.id === featuredWork.id;
            return (
              <motion.button
                key={w.id}
                type="button"
                whileTap={{ scale: 0.985 }}
                aria-pressed={active}
                onClick={() => onSelectWork(w.id)}
                className={`flex w-full items-center gap-[13px] rounded-[10px] border px-[11px] py-[9px] text-left transition-all ${
                  active
                    ? "border-accent bg-[#231319] shadow-[0_0_0_1px_rgba(184,41,74,0.22)]"
                    : "border-border bg-surface hover:border-border-strong hover:bg-[#1e1b18]"
                }`}
              >
                <span className="h-[62px] w-[44px] shrink-0 overflow-hidden rounded border border-border bg-[#211e1b]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={w.cover}
                    alt={`${w.title} thumbnail`}
                    className="h-full w-full object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="mb-0.5 flex items-center gap-1 font-mono text-[11px] text-muted">
                    <span className="text-accent" aria-hidden="true">
                      ★
                    </span>
                    <span>
                      {w.rating.toFixed(2)} &middot; #{w.popularRank}
                    </span>
                  </span>
                  <span className="block truncate text-[13.5px] font-bold leading-[1.25] text-foreground">
                    {w.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[11.5px] text-muted">
                    {w.author} &middot; {w.year}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <a
          href="#top-picks"
          className="mt-3.5 flex items-center justify-between border-t border-border pt-3 text-[12.5px] font-bold text-foreground transition-colors hover:text-accent"
        >
          <span>Browse all popular works</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </aside>
    </section>
  );
}
