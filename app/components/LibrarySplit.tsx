"use client";

import { USER_RATINGS, getWorkById, type Work } from "@/app/data/catalog";
import SectionHeader from "./SectionHeader";

interface LibrarySplitProps {
  readlistIds: string[];
  onOpenWork: (workId: string) => void;
}

const MEAN_SCORE = (
  USER_RATINGS.reduce((sum, entry) => sum + entry.score, 0) /
  USER_RATINGS.length
).toFixed(2);

export default function LibrarySplit({
  readlistIds,
  onOpenWork,
}: LibrarySplitProps) {
  const readlistItems = readlistIds
    .map((id) => getWorkById(id))
    .filter((w): w is Work => w !== undefined);

  const recentRatings = USER_RATINGS.slice(0, Math.max(4, readlistItems.length));

  return (
    <section
      id="library"
      aria-label="Personal readlist and ratings"
      className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12"
    >
      {/* Left 6 cols: Your Readlist */}
      <div id="readlist" className="lg:col-span-6">
        <SectionHeader
          id="readlist-heading"
          title="Your Readlist"
          label={`${readlistItems.length} queued`}
          actionLabel="View all"
          actionHref="#top-picks"
        />

        {readlistItems.length === 0 ? (
          <p className="border-b border-white/[0.06] py-6 text-[13px] text-[#8E929B]">
            Your readlist is empty. Use the + icon below any cover to save a work.
          </p>
        ) : (
          <ul className="divide-y divide-white/[0.06]">
            {readlistItems.map((work) => (
              <li key={work.id}>
                <button
                  type="button"
                  onClick={() => onOpenWork(work.id)}
                  className="group flex w-full items-center gap-4 px-2 py-3 text-left transition-colors hover:bg-white/[0.03]"
                >
                  <span className="w-10 shrink-0 overflow-hidden rounded-[2px] bg-[#1D2026] ring-1 ring-white/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={work.cover}
                      alt={`${work.title} cover`}
                      className="aspect-[2/3] w-full object-cover"
                    />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-bold leading-snug text-[#F3F1EC] transition-colors group-hover:text-[#ECE6D8]">
                      {work.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] text-[#8E929B]">
                      {work.author}
                    </span>
                  </span>

                  <span className="shrink-0 text-right text-[12px] text-[#8E929B] tabular-nums">
                    <span>{work.pages} pp.</span>
                    <span className="mx-1.5 text-white/20" aria-hidden="true">
                      &middot;
                    </span>
                    <span className="font-bold text-[#C87D55]">
                      ★ {work.rating.toFixed(2)}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Right 6 cols: Your Ratings */}
      <div id="ratings" className="lg:col-span-6">
        <SectionHeader
          id="ratings-heading"
          title="Your Ratings"
          label={`Mean ${MEAN_SCORE}`}
          actionLabel="View all"
          actionHref="#ratings"
        />

        <ul className="divide-y divide-white/[0.06]">
          {recentRatings.map((entry) => {
            const work = getWorkById(entry.workId);
            if (!work) return null;

            return (
              <li key={entry.workId}>
                <button
                  type="button"
                  onClick={() => onOpenWork(work.id)}
                  className="group flex w-full items-center gap-4 px-2 py-3 text-left transition-colors hover:bg-white/[0.03]"
                >
                  <span className="w-10 shrink-0 overflow-hidden rounded-[2px] bg-[#1D2026] ring-1 ring-white/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={work.cover}
                      alt={`${work.title} cover`}
                      className="aspect-[2/3] w-full object-cover"
                    />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-bold leading-snug text-[#F3F1EC] transition-colors group-hover:text-[#ECE6D8]">
                      {work.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] text-[#8E929B]">
                      Rated {entry.date}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-3 text-right text-[12px] tabular-nums">
                    <span className="font-bold text-[#ECE6D8]">
                      You{" "}
                      <span className="text-[#C87D55]" aria-hidden="true">
                        ★
                      </span>{" "}
                      {entry.score.toFixed(1)}
                    </span>
                    <span className="w-16 text-[#8E929B]">
                      Avg {work.rating.toFixed(2)}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
