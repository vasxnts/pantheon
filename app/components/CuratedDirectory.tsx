"use client";

import { useEffect, useState } from "react";
import {
  AUTHORS,
  COMMUNITY_REVIEWS,
  USER_RATINGS,
  getWorkById,
} from "@/app/data/catalog";

interface CuratedDirectoryProps {
  onSelectWork: (workId: string) => void;
  onOpenWork: (workId: string) => void;
}

interface WikiSummaryResponse {
  thumbnail?: { source?: string };
  originalimage?: { source?: string };
}

export default function CuratedDirectory({
  onSelectWork,
  onOpenWork,
}: CuratedDirectoryProps) {
  const [wikiPhotos, setWikiPhotos] = useState<Record<string, string>>({});
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPortraits() {
      const results = await Promise.allSettled(
        AUTHORS.map(async (author) => {
          const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
            author.wikiTitle
          )}`;
          const res = await fetch(url, {
            signal: controller.signal,
            headers: { Accept: "application/json" },
          });
          if (!res.ok) return null;
          const data = (await res.json()) as WikiSummaryResponse;
          const imageUrl = data.thumbnail?.source ?? data.originalimage?.source;
          if (!imageUrl) return null;
          return { key: author.wikiTitle, imageUrl };
        })
      );

      if (controller.signal.aborted) return;

      const resolved: Record<string, string> = {};
      for (const result of results) {
        if (result.status === "fulfilled" && result.value) {
          resolved[result.value.key] = result.value.imageUrl;
        }
      }
      if (Object.keys(resolved).length > 0) {
        setWikiPhotos((prev) => ({ ...prev, ...resolved }));
      }
    }

    fetchPortraits();
    return () => controller.abort();
  }, []);

  const recentRatings = USER_RATINGS.slice(0, 3);

  return (
    <aside className="min-w-0 divide-y divide-white/[0.08] border-t border-white/[0.08] xl:col-span-5 xl:border-t-0">
      {/* Module 1: Most read authors */}
      <div id="authors" className="p-6 lg:p-7">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-[15px] font-black tracking-tight text-[#F4F4F2]">
            Most read authors
          </h2>
          <span className="text-[11.5px] text-[#8B909A] tabular-nums">
            6 featured
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
          {AUTHORS.map((author) => {
            const wikiSrc = wikiPhotos[author.wikiTitle];
            const useWiki = Boolean(wikiSrc && !failedUrls[wikiSrc]);
            const fallbackSrc =
              author.photo && !failedUrls[author.photo]
                ? author.photo
                : undefined;
            const resolvedSrc = useWiki ? wikiSrc : fallbackSrc;

            return (
              <div
                key={author.rank}
                className="group flex items-center gap-3 rounded-[3px] p-1.5 transition-colors hover:bg-white/[0.04]"
              >
                <div className="h-14 w-12 shrink-0 overflow-hidden rounded-[2px] border border-white/10 bg-[#16191F]">
                  {resolvedSrc ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={resolvedSrc}
                      alt={author.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedUrls((prev) => ({
                          ...prev,
                          [resolvedSrc]: true,
                        }))
                      }
                      className="h-full w-full object-cover object-[center_20%] grayscale transition-all duration-300 group-hover:grayscale-0"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center font-mono text-xs font-bold text-[#8B909A]">
                      {author.initials}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold leading-snug text-[#F4F4F2]">
                    {author.name}
                  </p>
                  <p className="truncate text-[11.5px] text-[#8B909A]">
                    {author.work}
                  </p>
                </div>

                <span className="shrink-0 font-mono text-[11.5px] text-[#8B909A] tabular-nums">
                  {author.readers}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Module 2: Recent notes across editions */}
      <div id="notes" className="p-6 lg:p-7">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-[15px] font-black tracking-tight text-[#F4F4F2]">
            Recent notes across editions
          </h2>
          <span className="text-[11.5px] text-[#8B909A]">Community</span>
        </div>

        <ul className="divide-y divide-white/[0.06]">
          {COMMUNITY_REVIEWS.map((review) => {
            const work = getWorkById(review.workId);
            if (!work) return null;

            return (
              <li key={review.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectWork(work.id);
                      onOpenWork(work.id);
                    }}
                    className="truncate text-left text-[13px] font-bold text-[#F4F4F2] transition-colors hover:underline"
                  >
                    {work.title}
                  </button>
                  <span className="shrink-0 font-mono text-[12px] font-bold text-[#F4F4F2] tabular-nums">
                    {review.score.toFixed(1)}
                  </span>
                </div>
                <p className="mt-0.5 text-[11.5px] text-[#8B909A]">
                  {review.edition}
                </p>
                <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.55] text-[#C8CCD4]">
                  “{review.quote}”
                </p>
                <p className="mt-1.5 text-[11.5px] text-[#8B909A]">
                  {review.handle} &middot; {review.date}
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Module 3: Your recent ratings */}
      <div className="p-6 lg:p-7">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-[15px] font-black tracking-tight text-[#F4F4F2]">
            Your recent ratings
          </h2>
          <span className="text-[11.5px] text-[#8B909A]">Last 3 entries</span>
        </div>

        <ul className="divide-y divide-white/[0.06]">
          {recentRatings.map((entry) => {
            const work = getWorkById(entry.workId);
            if (!work) return null;

            return (
              <li key={entry.workId}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectWork(work.id);
                    onOpenWork(work.id);
                  }}
                  className="flex w-full items-baseline justify-between gap-3 py-2.5 text-left transition-colors hover:bg-white/[0.03]"
                >
                  <span className="truncate text-[13px] font-bold text-[#F4F4F2]">
                    {work.title}
                  </span>
                  <span className="shrink-0 font-mono text-[11.5px] text-[#8B909A] tabular-nums">
                    <span className="font-bold text-[#F4F4F2]">
                      You {entry.score.toFixed(1)}
                    </span>{" "}
                    / Archive {work.rating.toFixed(2)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
