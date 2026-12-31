"use client";

import { useEffect, useState } from "react";
import { AUTHORS } from "@/app/data/catalog";
import SectionHeader from "./SectionHeader";
import { useVisibleCount } from "./useVisibleCount";

interface WikiSummaryResponse {
  thumbnail?: { source?: string };
  originalimage?: { source?: string };
}

export default function PopularAuthors() {
  const visibleCount = useVisibleCount({ base: 2, sm: 3, md: 4, lg: 7 });
  const [offset, setOffset] = useState(0);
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

  const total = AUTHORS.length;
  const maxOffset = Math.max(0, total - visibleCount);
  const safeOffset = Math.min(offset, maxOffset);
  const step = Math.min(2, visibleCount);

  const visibleAuthors = AUTHORS.slice(safeOffset, safeOffset + visibleCount);

  return (
    <section
      id="authors"
      aria-labelledby="authors-heading"
      className="mx-auto mt-14 w-full max-w-[1600px] px-6 lg:px-10"
    >
      <SectionHeader
        id="authors-heading"
        title="Most read authors"
        meta={`${safeOffset + 1}–${Math.min(total, safeOffset + visibleCount)} of ${total}`}
        onPrev={() => setOffset((prev) => Math.max(0, prev - step))}
        onNext={() => setOffset((prev) => Math.min(maxOffset, prev + step))}
        prevDisabled={safeOffset === 0}
        nextDisabled={safeOffset >= maxOffset}
        prevLabel="Previous authors"
        nextLabel="Next authors"
      />

      <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {visibleAuthors.map((author) => {
          const wikiSrc = wikiPhotos[author.wikiTitle];
          const useWiki = Boolean(wikiSrc && !failedUrls[wikiSrc]);
          const fallbackSrc =
            author.photo && !failedUrls[author.photo] ? author.photo : undefined;
          const resolvedSrc = useWiki ? wikiSrc : fallbackSrc;

          return (
            <article key={author.rank} className="group flex min-w-0 flex-col">
              {/* Vertical Rectangular Monograph Plate */}
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-[#121211]/15 bg-[#EAE4D6]">
                {resolvedSrc ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={resolvedSrc}
                    alt={author.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => {
                      setFailedUrls((prev) => ({
                        ...prev,
                        [resolvedSrc]: true,
                      }));
                    }}
                    className="h-full w-full object-cover object-[center_20%] grayscale contrast-110 transition-all duration-300 group-hover:grayscale-0 group-hover:contrast-100"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center font-mono text-lg font-bold text-[#635E55]">
                    {author.initials}
                  </span>
                )}
              </div>

              {/* Left-Aligned Editorial Caption */}
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="shrink-0 font-mono text-[11px] font-bold text-[#B83227] tabular-nums">
                  {String(author.rank).padStart(2, "0")}
                </span>
                <h3 className="truncate text-[14px] font-bold leading-snug text-[#121211]">
                  {author.name}
                </h3>
              </div>

              <p className="mt-0.5 truncate text-[12px] text-[#635E55]">
                {author.work}
              </p>
              <p className="mt-1 text-[11.5px] text-[#635E55] tabular-nums">
                {author.readers}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
