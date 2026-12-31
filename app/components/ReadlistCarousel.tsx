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
    <section id="readlist" aria-labelledby="readlist-heading" className="mt-14">
      <SectionHeader
        id="readlist-heading"
        title="Your Readlist"
        meta={`${total} work${total === 1 ? "" : "s"} queued`}
        onPrev={total > visibleCount ? () => setOffset((p) => Math.max(0, p - step)) : undefined}
        onNext={total > visibleCount ? () => setOffset((p) => Math.min(maxOffset, p + step)) : undefined}
        prevDisabled={safeOffset === 0}
        nextDisabled={safeOffset >= maxOffset}
        prevLabel="Previous readlist works"
        nextLabel="Next readlist works"
      />

      {total === 0 ? (
        <div className="rounded-md border border-white/[0.06] bg-[#13151A] px-5 py-8 text-center text-[13px] text-[#8E929B]">
          Your readlist is empty. Click the bookmark ribbon on any work to queue it.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((work) => (
            <button
              key={work.id}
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
                  {work.author}
                </span>
                <span className="mt-2 flex items-center gap-2 text-[11.5px] font-bold text-[#8E929B] tabular-nums">
                  <span>{work.pages} pp.</span>
                  <span aria-hidden="true" className="text-white/20">
                    &middot;
                  </span>
                  <span className="text-[#D4A853]">
                    ★ {work.rating.toFixed(2)}
                  </span>
                </span>
              </span>

              <ChevronRight
                className="h-4 w-4 shrink-0 text-[#8E929B]/50 transition-all group-hover:translate-x-0.5 group-hover:text-[#F3F1EC]"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
