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
  const visibleCount = useVisibleCount({ base: 2, sm: 3, md: 4, lg: 6 });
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
  const step = Math.min(3, visibleCount);

  const visibleAuthors = AUTHORS.slice(safeOffset, safeOffset + visibleCount);

  return (
    <section id="authors" aria-labelledby="authors-heading" className="mt-14">
      <SectionHeader
        id="authors-heading"
        title="Most Popular Authors"
        showChevron
        href="#authors"
        meta={`${safeOffset + 1}–${Math.min(total, safeOffset + visibleCount)} of ${total}`}
        onPrev={() => setOffset((prev) => Math.max(0, prev - step))}
        onNext={() => setOffset((prev) => Math.min(maxOffset, prev + step))}
        prevDisabled={safeOffset === 0}
        nextDisabled={safeOffset >= maxOffset}
        prevLabel="Previous authors"
        nextLabel="Next authors"
      />

      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {visibleAuthors.map((author) => {
          const wikiSrc = wikiPhotos[author.wikiTitle];
          const useWiki = Boolean(wikiSrc && !failedUrls[wikiSrc]);
          const fallbackSrc =
            author.photo && !failedUrls[author.photo] ? author.photo : undefined;
          const resolvedSrc = useWiki ? wikiSrc : fallbackSrc;

          return (
            <article
              key={author.rank}
              className="group flex flex-col items-center rounded-md px-3 py-4 text-center transition-colors hover:bg-[#13151A]"
            >
              <div className="relative mb-3.5 h-28 w-28 overflow-hidden rounded-full bg-[#191C22] ring-1 ring-white/15">
                {resolvedSrc ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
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
                      className="h-full w-full object-cover object-[center_20%] transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="portrait-vignette pointer-events-none absolute inset-0 rounded-full"
                    />
                  </>
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-lg font-black tracking-wider text-[#8E929B]">
                    {author.initials}
                  </span>
                )}
              </div>

              <div className="flex w-full items-baseline justify-center gap-1.5">
                <span className="font-mono text-[11px] font-bold text-[#D4A853] tabular-nums">
                  {String(author.rank).padStart(2, "0")}
                </span>
                <h3 className="truncate text-[14px] font-bold tracking-tight text-[#F3F1EC]">
                  {author.name}
                </h3>
              </div>

              <p className="mt-0.5 w-full truncate text-[12px] text-[#8E929B]">
                {author.work}
              </p>
              <p className="mt-1 text-[11px] font-bold text-[#8E929B]/80 tabular-nums">
                {author.readers}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
