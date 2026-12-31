"use client";

import { useCallback, useMemo, useState } from "react";
import { Bookmark, Check, Plus, Star } from "lucide-react";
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
  const visibleCount = useVisibleCount({ base: 2, sm: 3, md: 4, lg: 6 });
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

  return (
    <section
      id="top-picks"
      aria-labelledby="picks-heading"
      className="mt-14"
    >
      <SectionHeader
        id="picks-heading"
        title="Top Picks for You"
        showChevron
        meta={`Curated for your shelf · ${total} works`}
        onPrev={handlePrev}
        onNext={handleNext}
        prevLabel="Previous picks"
        nextLabel="Next picks"
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {visibleItems.map((work) => {
          const inList = readlistIds.includes(work.id);
          const isStarred = starredIds.has(work.id);

          return (
            <article key={work.id} className="group flex min-w-0 flex-col">
              {/* Full-bleed book poster with top-right bookmark ribbon */}
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[3px] bg-[#191C22] ring-1 ring-inset ring-white/10">
                <button
                  type="button"
                  onClick={() => onOpenWork(work.id)}
                  aria-label={`Open ${work.title}`}
                  className="block h-full w-full focus:outline-none"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={work.cover}
                    alt={`${work.title} cover`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                {/* IMDb-style quick-add bookmark ribbon (top-right) */}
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
                  className={`absolute top-0 right-1.5 flex h-9 w-7 items-start justify-center pt-1.5 transition-colors ${
                    inList
                      ? "text-[#D4A853]"
                      : "text-[#0C0D10]/85 hover:text-[#191C22]"
                  }`}
                >
                  <Bookmark
                    className={`absolute inset-0 h-9 w-7 ${
                      inList
                        ? "fill-[#D4A853] stroke-[#0C0D10]/40"
                        : "fill-[#0C0D10]/72 stroke-white/30"
                    }`}
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />
                  {inList ? (
                    <Check
                      className="relative z-10 mt-0.5 h-3.5 w-3.5 stroke-[2.6] text-[#0C0D10]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Plus
                      className="relative z-10 mt-0.5 h-3.5 w-3.5 stroke-[2.4] text-[#F3F1EC]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>

              {/* Clean metadata directly beneath cover (no outer card box) */}
              <div className="mt-2.5 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#F3F1EC] tabular-nums">
                    <span className="text-[#D4A853]" aria-hidden="true">
                      ★
                    </span>
                    <span>{work.rating.toFixed(2)}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onToggleStar(work.id)}
                    aria-label={
                      isStarred ? `Remove rating star on ${work.title}` : `Rate ${work.title}`
                    }
                    aria-pressed={isStarred}
                    className={`inline-flex items-center gap-1 text-[11px] font-bold transition-colors ${
                      isStarred
                        ? "text-[#D4A853]"
                        : "text-[#8E929B] hover:text-[#F3F1EC]"
                    }`}
                  >
                    <Star
                      className="h-3.5 w-3.5"
                      fill={isStarred ? "currentColor" : "none"}
                      strokeWidth={1.9}
                    />
                    <span className={isStarred ? "opacity-100" : "opacity-0 transition-opacity group-hover:opacity-100"}>
                      {isStarred ? "Saved" : "Rate"}
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenWork(work.id)}
                  className="mt-1 truncate text-left text-[14px] font-bold leading-snug text-[#F3F1EC] transition-colors hover:text-[#D4A853]"
                >
                  {work.title}
                </button>
                <p className="mt-0.5 truncate text-[12px] text-[#8E929B] tabular-nums">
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
