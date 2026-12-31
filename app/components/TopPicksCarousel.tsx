"use client";

import { useCallback, useMemo, useState } from "react";
import { Check, Plus, Star } from "lucide-react";
import { PICKS_ORDER, getWorkById, type Work } from "@/app/data/catalog";
import SectionHeader from "./SectionHeader";
import { useVisibleCount } from "./useVisibleCount";

interface TopPicksCarouselProps {
  readlistIds: string[];
  starredIds: Set<string>;
  onOpenWork: (workId: string) => void;
  onToggleReadlist: (workId: string) => void;
  onToggleStar: (workId: string) => void;
}

function mod(value: number, n: number): number {
  return ((value % n) + n) % n;
}

export default function TopPicksCarousel({
  readlistIds,
  starredIds,
  onOpenWork,
  onToggleReadlist,
  onToggleStar,
}: TopPicksCarouselProps) {
  const visibleCount = useVisibleCount({ base: 2, sm: 3, md: 4, lg: 7 });
  const [startIndex, setStartIndex] = useState(0);

  const items = useMemo<Work[]>(
    () =>
      PICKS_ORDER.map((id) => getWorkById(id)).filter(
        (w): w is Work => w !== undefined
      ),
    []
  );
  const total = items.length;
  const step = Math.min(3, Math.max(1, visibleCount));

  const visibleItems = useMemo(() => {
    if (total === 0) return [];
    const count = Math.min(visibleCount, total);
    return Array.from({ length: count }, (_, idx) => {
      return items[mod(startIndex + idx, total)];
    });
  }, [items, startIndex, total, visibleCount]);

  const handlePrev = useCallback(() => {
    if (total === 0) return;
    setStartIndex((prev) => mod(prev - step, total));
  }, [total, step]);

  const handleNext = useCallback(() => {
    if (total === 0) return;
    setStartIndex((prev) => mod(prev + step, total));
  }, [total, step]);

  const startLabel = startIndex + 1;
  const endLabel = mod(startIndex + Math.min(visibleCount, total) - 1, total) + 1;

  return (
    <section
      id="shelf"
      aria-labelledby="shelf-heading"
      className="mx-auto mt-14 w-full max-w-[1600px] px-6 lg:px-10"
    >
      <SectionHeader
        id="shelf-heading"
        title="Selected for your shelf"
        meta={`${startLabel}–${endLabel} of ${total} works`}
        onPrev={handlePrev}
        onNext={handleNext}
        prevLabel="Previous shelf works"
        nextLabel="Next shelf works"
      />

      {/* Row 1: Physical Hardcovers Resting Upright on a 2px Ink Shelf Line */}
      <div className="grid grid-cols-2 items-end gap-x-6 gap-y-8 border-b-2 border-[#121211] pt-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {visibleItems.map((work) => (
          <div key={work.id} className="group flex min-w-0 flex-col justify-end">
            <button
              type="button"
              onClick={() => onOpenWork(work.id)}
              aria-label={`Open ${work.title}`}
              className="book-spine shelf-book-shadow relative block aspect-[2/3] w-full overflow-hidden rounded-[2px] bg-[#EAE4D6] transition-transform duration-300 ease-out hover:-translate-y-2 focus:outline-none"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={work.cover}
                alt={`${work.title} cover`}
                className="h-full w-full object-cover"
              />
            </button>
          </div>
        ))}
      </div>

      {/* Row 2: Clean Typographic Catalog Strip Directly Below the Shelf Line */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-6 pt-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {visibleItems.map((work) => {
          const inList = readlistIds.includes(work.id);
          const isStarred = starredIds.has(work.id);

          return (
            <div key={work.id} className="flex min-w-0 flex-col">
              <button
                type="button"
                onClick={() => onOpenWork(work.id)}
                className="truncate text-left text-[13.5px] font-bold leading-snug text-[#121211] transition-colors hover:text-[#B83227]"
              >
                {work.title}
              </button>
              <p className="mt-0.5 truncate text-[12px] text-[#635E55] tabular-nums">
                {work.shortAuthor ?? work.author} &middot; {work.year}
              </p>

              <div className="mt-2.5 flex items-center justify-between border-t border-[#121211]/10 pt-2">
                <span className="inline-flex items-center gap-1 font-mono text-[12px] font-bold text-[#121211] tabular-nums">
                  <span className="text-[#B83227]" aria-hidden="true">
                    ★
                  </span>
                  <span>{work.rating.toFixed(2)}</span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleStar(work.id)}
                    aria-label={
                      isStarred
                        ? `Remove star on ${work.title}`
                        : `Star ${work.title}`
                    }
                    aria-pressed={isStarred}
                    className={`inline-flex items-center transition-colors ${
                      isStarred
                        ? "text-[#B83227]"
                        : "text-[#635E55] hover:text-[#121211]"
                    }`}
                  >
                    <Star
                      className="h-3.5 w-3.5"
                      fill={isStarred ? "currentColor" : "none"}
                      strokeWidth={1.8}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleReadlist(work.id)}
                    aria-label={
                      inList
                        ? `Remove ${work.title} from readlist`
                        : `Save ${work.title} to readlist`
                    }
                    aria-pressed={inList}
                    className={`inline-flex items-center gap-0.5 text-[11.5px] font-bold transition-colors ${
                      inList
                        ? "text-[#B83227]"
                        : "text-[#635E55] hover:text-[#121211]"
                    }`}
                  >
                    {inList ? (
                      <>
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                        <span>Saved</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                        <span>Save</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
