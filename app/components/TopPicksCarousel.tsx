"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { PICKS_ORDER, getWorkById } from "@/app/data/catalog";
import { useVisibleCount } from "./useVisibleCount";

interface TopPicksCarouselProps {
  readlistIds: string[];
  starredIds: Set<string>;
  onOpenWork: (workId: string) => void;
  onToggleReadlist: (workId: string) => void;
  onToggleStar: (workId: string) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function TopPicksCarousel({
  readlistIds,
  starredIds,
  onOpenWork,
  onToggleReadlist,
  onToggleStar,
}: TopPicksCarouselProps) {
  const visibleCount = useVisibleCount({ base: 1, sm: 2, md: 3, lg: 5 });
  const [offset, setOffset] = useState(0);

  const items = PICKS_ORDER.map((id) => getWorkById(id)).filter(
    (w) => w !== undefined
  );
  const total = items.length;
  const maxOffset = Math.max(0, total - visibleCount);
  const safeOffset = Math.min(offset, maxOffset);
  const step = visibleCount === 1 ? 1 : 2;

  return (
    <section id="top-picks" aria-labelledby="picks-heading" className="mt-10">
      <div className="mb-[18px] flex items-baseline justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span
            className="h-[22px] w-[3.5px] shrink-0 rounded-[2px] bg-accent"
            aria-hidden="true"
          />
          <h2
            id="picks-heading"
            className="font-serif text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-foreground"
          >
            Top picks for you
          </h2>
        </div>
        <span className="text-[12px] whitespace-nowrap text-muted">
          Curated selections &middot; {total} works
        </span>
      </div>

      <div className="overflow-hidden py-2 -my-2 px-0.5 -mx-0.5">
        <motion.div
          className="flex -mx-2"
          animate={{ x: `-${safeOffset * (100 / visibleCount)}%` }}
          transition={{ duration: 0.44, ease: EASE_EDITORIAL }}
        >
          {items.map((work) => {
            const inList = readlistIds.includes(work.id);
            const isStarred = starredIds.has(work.id);
            return (
              <div
                key={work.id}
                className="shrink-0 px-2"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-[0_6px_18px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-elevated hover:shadow-[0_12px_28px_rgba(0,0,0,0.38)]">
                  <button
                    type="button"
                    onClick={() => onOpenWork(work.id)}
                    aria-label={`Open ${work.title}`}
                    className="block aspect-[2/3] w-full overflow-hidden bg-[#1d1a17]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={work.cover}
                      alt={`${work.title} cover`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col px-3.5 pt-[13px] pb-3.5">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-foreground">
                        <span className="text-accent" aria-hidden="true">
                          ★
                        </span>
                        <span>{work.rating.toFixed(2)}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleStar(work.id)}
                        aria-label={`Star ${work.title}`}
                        aria-pressed={isStarred}
                        className={`inline-flex items-center justify-center rounded-full p-0.5 transition-all hover:scale-110 hover:text-accent ${
                          isStarred ? "text-accent" : "text-muted"
                        }`}
                      >
                        <Star
                          className="h-[15px] w-[15px]"
                          fill={isStarred ? "currentColor" : "none"}
                          strokeWidth={1.9}
                        />
                      </button>
                    </div>

                    <h3 className="truncate text-[14.5px] font-bold leading-[1.25] text-foreground">
                      {work.title}
                    </h3>
                    <p className="mt-[3px] mb-3 truncate text-[12px] text-muted">
                      {work.shortAuthor ?? work.author} &middot; {work.year}
                    </p>

                    <button
                      type="button"
                      onClick={() => onToggleReadlist(work.id)}
                      className={`mt-auto h-[34px] w-full rounded-lg border text-[12.5px] font-semibold transition-colors ${
                        inList
                          ? "border-accent/40 bg-accent-soft text-[#eb738f] hover:bg-[#3a1a24]"
                          : "border-border-strong bg-subtle text-foreground hover:bg-[#2a2622]"
                      }`}
                    >
                      {inList ? "✓ In readlist" : "+ Readlist"}
                    </button>
                  </div>
                </article>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div
        className="mt-4 flex items-center justify-end gap-2"
        aria-label="Top picks pagination"
      >
        <span className="mr-1 font-mono text-[11.5px] text-muted">
          {safeOffset + 1}&ndash;{Math.min(total, safeOffset + visibleCount)} of{" "}
          {total}
        </span>
        <button
          type="button"
          disabled={safeOffset === 0}
          onClick={() => setOffset((prev) => Math.max(0, prev - step))}
          aria-label="Previous picks"
          className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:bg-subtle disabled:opacity-35"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          disabled={safeOffset >= maxOffset}
          onClick={() => setOffset((prev) => Math.min(maxOffset, prev + step))}
          aria-label="Next picks"
          className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:bg-subtle disabled:opacity-35"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
