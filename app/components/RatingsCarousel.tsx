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
    <section id="ratings" aria-labelledby="ratings-heading" className="mt-12">
      <SectionHeader
        id="ratings-heading"
        title="Your ratings"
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
              className="telemetry-panel group flex w-full items-center gap-3.5 rounded-md p-3 text-left transition-colors hover:border-[#57C5B6]/30 hover:bg-[#141920]"
            >
              <span className="w-14 shrink-0 overflow-hidden rounded-[4px] bg-[#141920] ring-1 ring-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.cover}
                  alt={`${work.title} cover`}
                  className="aspect-[2/3] w-full object-cover"
                />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-bold leading-snug text-[#F0F4F8] transition-colors group-hover:text-[#57C5B6]">
                  {work.title}
                </span>
                <span className="mt-0.5 block truncate text-[12px] text-[#7F8D9E]">
                  Rated {entry.date}
                </span>
                <span className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[11.5px] tabular-nums">
                  <span className="font-semibold text-[#57C5B6]">
                    You: {entry.score.toFixed(1)}
                  </span>
                  <span className="text-[#7F8D9E]">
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
