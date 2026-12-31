"use client";

import { useState } from "react";
import { USER_RATINGS, getWorkById } from "@/app/data/catalog";
import SectionHeader from "./SectionHeader";
import { useVisibleCount } from "./useVisibleCount";

interface RatingsCarouselProps {
  onOpenWork: (workId: string) => void;
}

const MEAN_SCORE = (
  USER_RATINGS.reduce((sum, entry) => sum + entry.score, 0) /
  USER_RATINGS.length
).toFixed(2);

export default function RatingsCarousel({ onOpenWork }: RatingsCarouselProps) {
  const visibleCount = useVisibleCount({ base: 1, sm: 2, lg: 4 });
  const [offset, setOffset] = useState(0);

  const total = USER_RATINGS.length;
  const maxOffset = Math.max(0, total - visibleCount);
  const safeOffset = Math.min(offset, maxOffset);
  const step = Math.min(2, visibleCount);

  const visibleEntries = USER_RATINGS.slice(safeOffset, safeOffset + visibleCount);

  return (
    <section id="ratings" aria-labelledby="ratings-heading" className="mt-14">
      <SectionHeader
        id="ratings-heading"
        title="Your Ratings"
        showChevron
        meta={`Mean ${MEAN_SCORE} · ${safeOffset + 1}–${Math.min(total, safeOffset + visibleCount)} of ${total}`}
        onPrev={() => setOffset((prev) => Math.max(0, prev - step))}
        onNext={() => setOffset((prev) => Math.min(maxOffset, prev + step))}
        prevDisabled={safeOffset === 0}
        nextDisabled={safeOffset >= maxOffset}
        prevLabel="Previous ratings"
        nextLabel="Next ratings"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visibleEntries.map((entry) => {
          const work = getWorkById(entry.workId);
          if (!work) return null;

          return (
            <button
              key={entry.workId}
              type="button"
              onClick={() => onOpenWork(work.id)}
              className="group flex w-full items-center gap-3.5 rounded-md border border-white/[0.06] bg-[#13151A] p-3 text-left transition-colors hover:border-white/[0.12] hover:bg-[#191C22]"
            >
              <span className="w-14 shrink-0 overflow-hidden rounded-[3px] bg-[#191C22] ring-1 ring-inset ring-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.cover}
                  alt={`${work.title} cover`}
                  className="aspect-[2/3] w-full object-cover"
                />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-bold leading-snug text-[#F3F1EC] transition-colors group-hover:text-[#D4A853]">
                  {work.title}
                </span>
                <span className="mt-0.5 block truncate text-[12px] text-[#8E929B]">
                  Rated {entry.date}
                </span>
                <span className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[12px] tabular-nums">
                  <span className="font-bold text-[#D4A853]">
                    You: ★ {entry.score.toFixed(1)}
                  </span>
                  <span className="text-[#8E929B]">
                    Avg {work.rating.toFixed(2)}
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
