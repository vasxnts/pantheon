"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { USER_RATINGS, getWorkById } from "@/app/data/catalog";
import { useVisibleCount } from "./useVisibleCount";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const MEAN_SCORE = (
  USER_RATINGS.reduce((sum, entry) => sum + entry.score, 0) /
  USER_RATINGS.length
).toFixed(2);

export default function RatingsCarousel() {
  const visibleCount = useVisibleCount({ base: 1, sm: 2, lg: 4 });
  const [offset, setOffset] = useState(0);

  const total = USER_RATINGS.length;
  const maxOffset = Math.max(0, total - visibleCount);
  const safeOffset = Math.min(offset, maxOffset);
  const step = visibleCount === 1 ? 1 : 2;

  return (
    <section id="ratings" aria-labelledby="ratings-heading" className="mt-10">
      <div className="mb-[18px] flex items-baseline justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span
            className="h-[22px] w-[3.5px] shrink-0 rounded-[2px] bg-accent"
            aria-hidden="true"
          />
          <h2
            id="ratings-heading"
            className="font-sans text-[26px] font-black leading-[1.15] tracking-[-0.025em] text-foreground"
          >
            Your ratings
          </h2>
        </div>
        <a
          href="#ratings"
          className="inline-flex items-center gap-1 text-[12px] whitespace-nowrap text-muted transition-colors hover:text-accent"
        >
          <span>
            Mean {MEAN_SCORE} &middot; View all {total}
          </span>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      <div className="overflow-hidden py-2 -my-2 px-0.5 -mx-0.5">
        <motion.div
          className="flex -mx-2"
          animate={{ x: `-${safeOffset * (100 / visibleCount)}%` }}
          transition={{ duration: 0.44, ease: EASE_EDITORIAL }}
        >
          {USER_RATINGS.map((entry) => {
            const work = getWorkById(entry.workId);
            if (!work) return null;
            return (
              <div
                key={entry.workId}
                className="shrink-0 px-2"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <article className="flex h-full items-center gap-[15px] rounded-xl border border-border bg-surface px-4 py-[15px] shadow-[0_6px_18px_rgba(0,0,0,0.22)] transition-all hover:border-border-strong hover:bg-surface-elevated hover:shadow-[0_12px_28px_rgba(0,0,0,0.38)]">
                  <div className="h-[88px] w-[58px] shrink-0 overflow-hidden rounded-[5px] border border-border bg-[#211e1b]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={work.cover}
                      alt={`${work.title} cover`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[14px] font-bold leading-[1.25] text-foreground">
                      {work.title}
                    </h3>
                    <p className="mt-[3px] truncate text-[11.5px] text-muted">
                      Rated {entry.date}
                    </p>
                    <p className="mt-0.5 mb-[9px] font-mono text-[11px] text-secondary">
                      Avg {work.rating.toFixed(2)}
                    </p>
                    <span className="inline-flex h-[25px] items-center gap-1 rounded-[6px] border border-border bg-subtle px-[11px] font-mono text-[11.5px] font-semibold text-foreground">
                      <span className="text-accent" aria-hidden="true">
                        ★
                      </span>
                      <span>{entry.score.toFixed(1)}</span>
                    </span>
                  </div>
                </article>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div
        className="mt-4 flex items-center justify-end gap-2"
        aria-label="Ratings pagination"
      >
        <span className="mr-1 font-mono text-[11.5px] text-muted">
          {safeOffset + 1}&ndash;{Math.min(total, safeOffset + visibleCount)} of{" "}
          {total}
        </span>
        <button
          type="button"
          disabled={safeOffset === 0}
          onClick={() => setOffset((prev) => Math.max(0, prev - step))}
          aria-label="Previous ratings"
          className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:bg-subtle disabled:opacity-35"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          disabled={safeOffset >= maxOffset}
          onClick={() => setOffset((prev) => Math.min(maxOffset, prev + step))}
          aria-label="Next ratings"
          className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:bg-subtle disabled:opacity-35"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
