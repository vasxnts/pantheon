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
    <section id="top-picks" aria-labelledby="picks-heading" className="mt-12">
      <SectionHeader
        id="picks-heading"
        title="Top picks for you"
        meta={`${startLabel}–${endLabel} of ${total} works`}
        onPrev={handlePrev}
        onNext={handleNext}
        prevLabel="Previous picks"
        nextLabel="Next picks"
      />

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {visibleItems.map((work) => {
          const inList = readlistIds.includes(work.id);
          const isStarred = starredIds.has(work.id);

          return (
            <article key={work.id} className="group flex min-w-0 flex-col">
              {/* 100% clean, full-bleed 2:3 book poster */}
              <button
                type="button"
                onClick={() => onOpenWork(work.id)}
                aria-label={`Open ${work.title}`}
                className="block aspect-[2/3] w-full overflow-hidden rounded-[4px] bg-[#141920] ring-1 ring-white/10 focus:outline-none"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.cover}
                  alt={`${work.title} cover`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                />
              </button>

              {/* Compact metadata & quick controls directly beneath cover */}
              <div className="mt-2.5 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold text-[#F0F4F8] tabular-nums">
                    <span className="text-[#57C5B6]" aria-hidden="true">
                      ★
                    </span>
                    <span>{work.rating.toFixed(2)}</span>
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onToggleReadlist(work.id)}
                      aria-label={
                        inList
                          ? `Remove ${work.title} from readlist`
                          : `Add ${work.title} to readlist`
                      }
                      aria-pressed={inList}
                      title={inList ? "In readlist" : "Add to readlist"}
                      className={`inline-flex h-6 w-6 items-center justify-center rounded transition-colors ${
                        inList
                          ? "bg-[#57C5B6]/16 text-[#57C5B6]"
                          : "text-[#7F8D9E] hover:bg-white/[0.06] hover:text-[#F0F4F8]"
                      }`}
                    >
                      {inList ? (
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      ) : (
                        <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleStar(work.id)}
                      aria-label={
                        isStarred
                          ? `Remove star on ${work.title}`
                          : `Rate ${work.title}`
                      }
                      aria-pressed={isStarred}
                      title={isStarred ? "Starred" : "Rate"}
                      className={`inline-flex h-6 w-6 items-center justify-center rounded transition-colors ${
                        isStarred
                          ? "text-[#57C5B6]"
                          : "text-[#7F8D9E] hover:bg-white/[0.06] hover:text-[#F0F4F8]"
                      }`}
                    >
                      <Star
                        className="h-3.5 w-3.5"
                        fill={isStarred ? "currentColor" : "none"}
                        strokeWidth={1.9}
                      />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenWork(work.id)}
                  className="mt-1 truncate text-left text-[13.5px] font-bold leading-snug text-[#F0F4F8] transition-colors hover:text-[#57C5B6]"
                >
                  {work.title}
                </button>
                <p className="mt-0.5 truncate text-[12px] text-[#7F8D9E] tabular-nums">
                  {work.shortAuthor ?? work.author} &middot; {work.year}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
