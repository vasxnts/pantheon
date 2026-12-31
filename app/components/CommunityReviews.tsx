"use client";

import { COMMUNITY_REVIEWS, getWorkById } from "@/app/data/catalog";
import SectionHeader from "./SectionHeader";

interface CommunityReviewsProps {
  onOpenWork: (workId: string) => void;
}

export default function CommunityReviews({
  onOpenWork,
}: CommunityReviewsProps) {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="mt-12 mb-4"
    >
      <SectionHeader
        id="reviews-heading"
        title="Recent community reviews"
        meta="Notes across editions"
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
                  className="w-12 shrink-0 overflow-hidden rounded-[4px] bg-[#141920] ring-1 ring-white/10"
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
                    className="block truncate text-left text-[14.5px] font-bold leading-snug text-[#F0F4F8] transition-colors hover:text-[#57C5B6]"
                  >
                    {work.title}
                  </button>
                  <p className="mt-0.5 truncate text-[12px] text-[#7F8D9E]">
                    {review.edition}
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 font-mono text-[11.5px] tabular-nums">
                    <span className="font-semibold text-[#57C5B6]">
                      ★ {review.score.toFixed(1)}
                    </span>
                    <span className="text-white/20" aria-hidden="true">
                      &middot;
                    </span>
                    <span className="text-[#7F8D9E]">{review.date}</span>
                  </p>
                </div>
              </div>

              <blockquote className="mt-3.5 line-clamp-3 flex-1 text-[13.5px] leading-[1.6] text-[#B9C4D0]">
                “{review.quote}”
              </blockquote>

              <div className="mt-4 flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#141920] font-mono text-[10px] font-bold text-[#F0F4F8] ring-1 ring-white/15">
                  {review.initials}
                </span>
                <span className="truncate text-[12px] font-bold text-[#F0F4F8]">
                  {review.reviewer}
                </span>
                <span className="truncate text-[11.5px] text-[#7F8D9E]">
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
