"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { getWorkById, type Work } from "@/app/data/catalog";
import SectionHeader from "./SectionHeader";
import { useVisibleCount } from "./useVisibleCount";

interface ReadlistCarouselProps {
  readlistIds: string[];
  onOpenWork: (workId: string) => void;
}

export default function ReadlistCarousel({
  readlistIds,
  onOpenWork,
}: ReadlistCarouselProps) {
  const visibleCount = useVisibleCount({ base: 1, sm: 2, lg: 4 });
  const [offset, setOffset] = useState(0);

  const items = readlistIds
    .map((id) => getWorkById(id))
    .filter((w): w is Work => w !== undefined);
  const total = items.length;
  const maxOffset = Math.max(0, total - visibleCount);
  const safeOffset = Math.min(offset, maxOffset);
  const step = Math.min(2, visibleCount);

  const visibleItems = items.slice(safeOffset, safeOffset + visibleCount);

  return (
    <section id="readlist" aria-labelledby="readlist-heading" className="mt-12">
      <SectionHeader
        id="readlist-heading"
        title="Your readlist"
        meta={`${total} work${total === 1 ? "" : "s"} queued`}
        onPrev={
          total > visibleCount
            ? () => setOffset((p) => Math.max(0, p - step))
            : undefined
        }
        onNext={
          total > visibleCount
            ? () => setOffset((p) => Math.min(maxOffset, p + step))
            : undefined
        }
        prevDisabled={safeOffset === 0}
        nextDisabled={safeOffset >= maxOffset}
        prevLabel="Previous readlist items"
        nextLabel="Next readlist items"
      />

      {total === 0 ? (
        <div className="telemetry-panel rounded-md px-5 py-7 text-center text-[13px] text-[#7F8D9E]">
          Your readlist is empty. Use the + button below any cover to save a work.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((work) => (
            <button
              key={work.id}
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
                  {work.author}
                </span>
                <span className="mt-2 flex items-center gap-2 font-mono text-[11.5px] text-[#7F8D9E] tabular-nums">
                  <span>{work.pages} pp.</span>
                  <span aria-hidden="true" className="text-white/20">
                    &middot;
                  </span>
                  <span className="font-semibold text-[#57C5B6]">
                    ★ {work.rating.toFixed(2)}
                  </span>
                </span>
              </span>

              <ChevronRight
                className="h-4 w-4 shrink-0 text-[#7F8D9E]/60 transition-transform group-hover:translate-x-0.5 group-hover:text-[#F0F4F8]"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
