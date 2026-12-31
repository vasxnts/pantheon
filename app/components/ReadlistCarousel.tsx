"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getWorkById } from "@/app/data/catalog";
import { useVisibleCount } from "./useVisibleCount";

interface ReadlistCarouselProps {
  readlistIds: string[];
  onOpenWork: (workId: string) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function ReadlistCarousel({
  readlistIds,
  onOpenWork,
}: ReadlistCarouselProps) {
  const visibleCount = useVisibleCount({ base: 1, sm: 2, lg: 4 });
  const [offset, setOffset] = useState(0);

  const items = readlistIds
    .map((id) => getWorkById(id))
    .filter((w) => w !== undefined);
  const total = items.length;
  const maxOffset = Math.max(0, total - visibleCount);
  const safeOffset = Math.min(offset, maxOffset);
  const step = visibleCount === 1 ? 1 : 2;

  return (
    <section id="readlist" aria-labelledby="readlist-heading" className="mt-10">
      <div className="mb-[18px] flex items-baseline justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span
            className="h-[22px] w-[3.5px] shrink-0 rounded-[2px] bg-accent"
            aria-hidden="true"
          />
          <h2
            id="readlist-heading"
            className="font-sans text-[26px] font-black leading-[1.15] tracking-[-0.025em] text-foreground"
          >
            Your readlist
          </h2>
        </div>
        <span className="text-[12px] whitespace-nowrap text-muted">
          {total} work{total === 1 ? "" : "s"} queued
        </span>
      </div>

      {total === 0 ? (
        <div className="rounded-xl border border-border bg-surface px-5 py-8 text-center text-[13px] text-muted">
          Your readlist is empty. Add a work from Top picks or the hero banner.
        </div>
      ) : (
        <div className="overflow-hidden py-2 -my-2 px-0.5 -mx-0.5">
          <motion.div
            className="flex -mx-2"
            animate={{ x: `-${safeOffset * (100 / visibleCount)}%` }}
            transition={{ duration: 0.44, ease: EASE_EDITORIAL }}
          >
            {items.map((work) => (
              <div
                key={work.id}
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
                      {work.author}
                    </p>
                    <p className="mt-0.5 mb-[9px] font-mono text-[11px] text-secondary">
                      {work.pages} pages
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenWork(work.id)}
                      className="h-[26px] rounded-full border border-border-strong bg-subtle px-3.5 text-[11.5px] font-semibold text-foreground transition-colors hover:bg-[#2a2622]"
                    >
                      Open
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </motion.div>
        </div>
      )}

      <div
        className="mt-4 flex items-center justify-end gap-2"
        aria-label="Readlist pagination"
      >
        <span className="mr-1 font-mono text-[11.5px] text-muted">
          {total === 0
            ? "0 of 0"
            : `${safeOffset + 1}–${Math.min(total, safeOffset + visibleCount)} of ${total}`}
        </span>
        <button
          type="button"
          disabled={safeOffset === 0}
          onClick={() => setOffset((prev) => Math.max(0, prev - step))}
          aria-label="Previous readlist items"
          className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:bg-subtle disabled:opacity-35"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          disabled={safeOffset >= maxOffset}
          onClick={() => setOffset((prev) => Math.min(maxOffset, prev + step))}
          aria-label="Next readlist items"
          className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:bg-subtle disabled:opacity-35"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
