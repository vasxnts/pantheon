"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AUTHORS } from "@/app/data/catalog";
import { useVisibleCount } from "./useVisibleCount";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

interface WikiSummaryResponse {
  thumbnail?: {
    source?: string;
    width?: number;
    height?: number;
  };
  originalimage?: {
    source?: string;
    width?: number;
    height?: number;
  };
}

export default function PopularAuthors() {
  const visibleCount = useVisibleCount({ base: 1, sm: 2, md: 3, lg: 5 });
  const [offset, setOffset] = useState(0);
  const [wikiPhotos, setWikiPhotos] = useState<Record<string, string>>({});
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});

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

    return () => {
      controller.abort();
    };
  }, []);

  const total = AUTHORS.length;
  const maxOffset = Math.max(0, total - visibleCount);
  const safeOffset = Math.min(offset, maxOffset);
  const step = visibleCount === 1 ? 1 : 2;

  return (
    <section id="authors" aria-labelledby="authors-heading" className="mt-10">
      <div className="mb-[18px] flex items-baseline justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span
            className="h-[22px] w-[3.5px] shrink-0 rounded-[2px] bg-accent"
            aria-hidden="true"
          />
          <h2
            id="authors-heading"
            className="font-sans text-[26px] font-black leading-[1.15] tracking-[-0.025em] text-foreground"
          >
            <a
              href="#authors"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <span>Most popular authors</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </h2>
        </div>
        <span className="text-[12px] whitespace-nowrap text-muted">
          Weekly ranking &middot; {total} authors
        </span>
      </div>

      <div className="overflow-hidden py-2 -my-2 px-0.5 -mx-0.5">
        <motion.div
          className="flex -mx-2"
          animate={{ x: `-${safeOffset * (100 / visibleCount)}%` }}
          transition={{ duration: 0.44, ease: EASE_EDITORIAL }}
        >
          {AUTHORS.map((author) => {
            const wikiSrc = wikiPhotos[author.wikiTitle];
            const useWiki = Boolean(wikiSrc && !failedUrls[wikiSrc]);
            const resolvedSrc = useWiki ? wikiSrc : author.photo;
            const isLoaded = Boolean(loadedMap[resolvedSrc]);

            return (
              <div
                key={author.rank}
                className="shrink-0 px-2"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <article className="h-full rounded-xl border border-border bg-surface px-4 pt-6 pb-[22px] text-center shadow-[0_6px_18px_rgba(0,0,0,0.22)] transition-all hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-elevated hover:shadow-[0_12px_28px_rgba(0,0,0,0.38)]">
                  <div className="relative mx-auto mb-3.5 h-24 w-24">
                    <div className="h-full w-full overflow-hidden rounded-full border border-border-strong bg-[#1b1815]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={resolvedSrc}
                        alt={author.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onLoad={() =>
                          setLoadedMap((prev) => ({
                            ...prev,
                            [resolvedSrc]: true,
                          }))
                        }
                        onError={() => {
                          if (useWiki && wikiSrc) {
                            setFailedUrls((prev) => ({
                              ...prev,
                              [wikiSrc]: true,
                            }));
                          }
                        }}
                        className={`h-full w-full object-cover object-[center_20%] transition-opacity duration-300 ${
                          isLoaded ? "opacity-100" : "opacity-80"
                        }`}
                      />
                    </div>
                    <span
                      className={`absolute -right-0.5 bottom-0.5 inline-flex h-[22px] min-w-[28px] items-center justify-center rounded-full border-2 border-surface px-[7px] font-mono text-[10.5px] font-semibold ${
                        author.rank === 1
                          ? "bg-accent text-white"
                          : "bg-subtle text-foreground"
                      }`}
                    >
                      #{author.rank}
                    </span>
                  </div>
                  <h3 className="truncate text-[15px] font-bold tracking-[-0.01em] text-foreground">
                    {author.name}
                  </h3>
                  <p className="mt-[3px] mb-1.5 truncate text-[12.5px] text-muted">
                    {author.work}
                  </p>
                  <p className="font-mono text-[11px] text-secondary">
                    {author.readers}
                  </p>
                </article>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div
        className="mt-4 flex items-center justify-end gap-2"
        aria-label="Popular authors pagination"
      >
        <span className="mr-1 font-mono text-[11.5px] text-muted">
          {safeOffset + 1}&ndash;{Math.min(total, safeOffset + visibleCount)} of{" "}
          {total}
        </span>
        <button
          type="button"
          disabled={safeOffset === 0}
          onClick={() => setOffset((prev) => Math.max(0, prev - step))}
          aria-label="Previous authors"
          className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:bg-subtle disabled:opacity-35"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          disabled={safeOffset >= maxOffset}
          onClick={() => setOffset((prev) => Math.min(maxOffset, prev + step))}
          aria-label="Next authors"
          className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:bg-subtle disabled:opacity-35"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
