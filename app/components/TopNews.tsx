"use client";

import { COMMUNITY_REVIEWS, getWorkById } from "@/app/data/catalog";
import SectionHeader from "./SectionHeader";

interface TopNewsProps {
  onOpenWork: (workId: string) => void;
}

export default function TopNews({ onOpenWork }: TopNewsProps) {
  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="mt-14 mb-6"
    >
      <SectionHeader
        id="community-heading"
        title="Recent Community Reviews"
        label="Notes across editions"
        actionLabel="View all"
        actionHref="#community"
      />

      <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
        {COMMUNITY_REVIEWS.map((review, index) => {
          const work = getWorkById(review.workId);
          if (!work) return null;

          const padClass =
            index === 0
              ? "pb-6 md:pb-1 md:pr-8"
              : index === 1
                ? "py-6 md:py-0 md:px-8"
                : "pt-6 md:pt-0 md:pl-8";

          return (
            <article key={review.id} className={`flex flex-col ${padClass}`}>
              <div className="flex items-start gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenWork(work.id)}
                  aria-label={`Open ${work.title}`}
                  className="w-12 shrink-0 overflow-hidden rounded-[3px] bg-[#1D2026] ring-1 ring-inset ring-white/10"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={work.cover}
                    alt={`${work.title} cover`}
                    className="aspect-[2/3] w-full object-cover"
                  />
                </button>

                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => onOpenWork(work.id)}
                    className="block truncate text-left text-[14.5px] font-bold leading-snug text-[#F3F1EC] transition-colors hover:text-[#ECE6D8]"
                  >
                    {work.title}
                  </button>
                  <p className="mt-0.5 truncate text-[11.5px] text-[#8E929B]">
                    {review.edition}
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-[11.5px] font-bold tabular-nums">
                    <span className="text-[#C87D55]">
                      ★ {review.score.toFixed(1)}
                    </span>
                    <span className="text-white/20" aria-hidden="true">
                      &middot;
                    </span>
                    <span className="text-[#8E929B]">{review.date}</span>
                  </p>
                </div>
              </div>

              <blockquote className="mt-3.5 line-clamp-3 flex-1 text-[13.5px] leading-[1.6] text-[#C8CBD2]">
                “{review.quote}”
              </blockquote>

              <div className="mt-4 flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1D2026] text-[10px] font-bold text-[#ECE6D8] ring-1 ring-white/15">
                  {review.initials}
                </span>
                <span className="truncate text-[12px] font-bold text-[#F3F1EC]">
                  {review.reviewer}
                </span>
                <span className="truncate text-[11.5px] text-[#8E929B]">
                  {review.handle}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
