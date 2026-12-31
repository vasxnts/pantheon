"use client";

import {
  COMMUNITY_REVIEWS,
  USER_RATINGS,
  getWorkById,
  type Work,
} from "@/app/data/catalog";

interface BroadsheetLedgerProps {
  isSignedIn: boolean;
  readlistIds: string[];
  onOpenWork: (workId: string) => void;
  onRequestSignIn: () => void;
}

const MEAN_SCORE = (
  USER_RATINGS.reduce((sum, entry) => sum + entry.score, 0) /
  USER_RATINGS.length
).toFixed(2);

export default function BroadsheetLedger({
  isSignedIn,
  readlistIds,
  onOpenWork,
  onRequestSignIn,
}: BroadsheetLedgerProps) {
  const readlistItems = readlistIds
    .map((id) => getWorkById(id))
    .filter((w): w is Work => w !== undefined);

  const visibleRatings = USER_RATINGS.slice(0, Math.max(5, readlistItems.length));

  return (
    <section
      id="broadsheet"
      aria-label="Personal archive and reader notes"
      className="mx-auto mt-16 w-full max-w-[1600px] border-t border-[#121211]/15 px-6 lg:px-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#121211]/15">
        {/* Column 1: Your readlist */}
        <div id="readlist-col" className="py-8 lg:col-span-4 lg:pr-8">
          <div className="mb-5 flex items-baseline justify-between gap-3 border-b border-[#121211]/12 pb-3">
            <h2 className="text-[19px] font-black tracking-[-0.02em] text-[#121211]">
              Your readlist
            </h2>
            <span className="text-[12.5px] text-[#635E55] tabular-nums">
              {isSignedIn ? `${readlistItems.length} queued` : "Members only"}
            </span>
          </div>

          {!isSignedIn ? (
            <div className="py-4">
              <p className="text-[13.5px] leading-relaxed text-[#635E55]">
                Sign in to view the works queued on your personal shelf.
              </p>
              <button
                type="button"
                onClick={onRequestSignIn}
                className="mt-4 inline-flex h-9 items-center justify-center rounded-[2px] bg-[#121211] px-4 text-[13px] font-bold text-[#F3EFE6] transition-colors hover:bg-[#B83227]"
              >
                Sign in
              </button>
            </div>
          ) : readlistItems.length === 0 ? (
            <p className="py-4 text-[13px] text-[#635E55]">
              Your readlist is empty. Use Save below any book on the shelf.
            </p>
          ) : (
            <ul className="divide-y divide-[#121211]/10">
              {readlistItems.map((work) => (
                <li key={work.id}>
                  <button
                    type="button"
                    onClick={() => onOpenWork(work.id)}
                    className="group flex w-full items-center gap-3.5 py-3 text-left transition-colors hover:bg-[#EAE4D6]/60"
                  >
                    <span className="w-10 shrink-0 overflow-hidden rounded-[2px] border border-[#121211]/15 bg-[#EAE4D6]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={work.cover}
                        alt={`${work.title} cover`}
                        className="aspect-[2/3] w-full object-cover"
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-bold leading-snug text-[#121211] transition-colors group-hover:text-[#B83227]">
                        {work.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[12px] text-[#635E55]">
                        {work.author}
                      </span>
                    </span>

                    <span className="shrink-0 text-right text-[12px] tabular-nums">
                      <span className="block font-bold text-[#121211]">
                        {work.rating.toFixed(2)}
                      </span>
                      <span className="block text-[#635E55]">
                        {work.pages} pp.
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Column 2: Your ratings */}
        <div
          id="ratings-col"
          className="border-t border-[#121211]/15 py-8 lg:col-span-4 lg:border-t-0 lg:px-8"
        >
          <div className="mb-5 flex items-baseline justify-between gap-3 border-b border-[#121211]/12 pb-3">
            <h2 className="text-[19px] font-black tracking-[-0.02em] text-[#121211]">
              Your ratings
            </h2>
            <span className="text-[12.5px] text-[#635E55] tabular-nums">
              {isSignedIn ? `Mean ${MEAN_SCORE}` : "Members only"}
            </span>
          </div>

          {!isSignedIn ? (
            <p className="py-4 text-[13.5px] leading-relaxed text-[#635E55]">
              Your personal scores appear alongside the archive consensus once you sign in.
            </p>
          ) : (
            <ul className="divide-y divide-[#121211]/10">
              {visibleRatings.map((entry) => {
                const work = getWorkById(entry.workId);
                if (!work) return null;

                return (
                  <li key={entry.workId}>
                    <button
                      type="button"
                      onClick={() => onOpenWork(work.id)}
                      className="group flex w-full items-center gap-3.5 py-3 text-left transition-colors hover:bg-[#EAE4D6]/60"
                    >
                      <span className="w-10 shrink-0 overflow-hidden rounded-[2px] border border-[#121211]/15 bg-[#EAE4D6]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={work.cover}
                          alt={`${work.title} cover`}
                          className="aspect-[2/3] w-full object-cover"
                        />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13.5px] font-bold leading-snug text-[#121211] transition-colors group-hover:text-[#B83227]">
                          {work.title}
                        </span>
                        <span className="mt-0.5 block truncate text-[12px] text-[#635E55] tabular-nums">
                          {entry.date}
                        </span>
                      </span>

                      <span className="shrink-0 text-right text-[12px] tabular-nums">
                        <span className="block font-bold text-[#B83227]">
                          You {entry.score.toFixed(1)}
                        </span>
                        <span className="block text-[#635E55]">
                          Archive {work.rating.toFixed(2)}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Column 3: Notes across editions */}
        <div
          id="notes"
          className="border-t border-[#121211]/15 py-8 lg:col-span-4 lg:border-t-0 lg:pl-8"
        >
          <div className="mb-5 flex items-baseline justify-between gap-3 border-b border-[#121211]/12 pb-3">
            <h2 className="text-[19px] font-black tracking-[-0.02em] text-[#121211]">
              Notes across editions
            </h2>
            <span className="text-[12.5px] text-[#635E55]">
              Community ledger
            </span>
          </div>

          <ul className="divide-y divide-[#121211]/10">
            {COMMUNITY_REVIEWS.map((review) => {
              const work = getWorkById(review.workId);
              if (!work) return null;

              return (
                <li key={review.id} className="py-4 first:pt-1 last:pb-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenWork(work.id)}
                      className="truncate text-left text-[13.5px] font-bold text-[#121211] transition-colors hover:text-[#B83227]"
                    >
                      {work.title}
                    </button>
                    <span className="shrink-0 font-mono text-[12px] font-bold text-[#B83227] tabular-nums">
                      {review.score.toFixed(1)}
                    </span>
                  </div>

                  <p className="mt-0.5 text-[11.5px] text-[#635E55]">
                    {review.edition}
                  </p>

                  <blockquote className="mt-2 line-clamp-2 text-[13px] leading-[1.58] text-[#121211]/85">
                    “{review.quote}”
                  </blockquote>

                  <p className="mt-2 text-[11.5px] text-[#635E55]">
                    <span className="font-bold text-[#121211]">
                      {review.reviewer}
                    </span>{" "}
                    &middot; {review.date}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
