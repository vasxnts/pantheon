"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Plus } from "lucide-react";
import { WORKS, type Work } from "@/app/data/catalog";

interface HeroShowcaseProps {
  featuredWork: Work;
  isInReadlist: boolean;
  onSelectWork: (workId: string) => void;
  onOpenWork: (workId: string) => void;
  onToggleReadlist: (workId: string) => void;
}

const FEATURED_SET = WORKS.filter((w) => w.popularRank !== undefined).sort(
  (a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99)
);

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export default function HeroShowcase({
  featuredWork,
  isInReadlist,
  onSelectWork,
  onOpenWork,
  onToggleReadlist,
}: HeroShowcaseProps) {
  const editionCount = featuredWork.editionCount ?? featuredWork.editions.length;
  const ledgerRows =
    featuredWork.editionLedger ??
    featuredWork.editions.slice(0, 3).map((e) => ({
      year: featuredWork.year,
      label: `${e.lang} (${e.title})`,
    }));
  const remainingEditions = Math.max(0, editionCount - ledgerRows.length);
  const histogram = featuredWork.histogram ?? [75, 16, 6, 2, 1];
  const recordNo = featuredWork.recordNo ?? String(featuredWork.popularRank ?? 1).padStart(3, "0");

  return (
    <section
      id="discover"
      aria-label="Canonical work dossier"
      className="border-b border-[#121211]/15"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-[#121211]/15">
        {/* Left Column (4 cols): Physical Artifact Stage */}
        <div className="flex flex-col justify-between bg-[#EAE4D6] p-8 lg:col-span-4 lg:p-10">
          <div className="flex flex-1 items-center justify-center py-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.button
                key={featuredWork.id}
                type="button"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                onClick={() => onOpenWork(featuredWork.id)}
                aria-label={`Open ${featuredWork.title}`}
                className="book-spine artifact-book-shadow relative block w-[210px] overflow-hidden rounded-[2px] transition-transform duration-300 hover:-translate-y-1 xl:w-[245px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featuredWork.cover}
                  alt={`${featuredWork.title} cover`}
                  className="aspect-[2/3] w-full object-cover"
                />
              </motion.button>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#121211]/12 pt-3 text-[12px] text-[#635E55] tabular-nums">
            <span>Archive record № {recordNo}</span>
            <span>First published {featuredWork.year}</span>
          </div>
        </div>

        {/* Center Column (5 cols): Work Dossier & Unified Editions Ledger */}
        <div className="flex flex-col justify-between p-8 lg:col-span-5 lg:p-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={featuredWork.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
              className="flex h-full flex-col justify-between"
            >
              <div>
                <p className="mb-4 flex flex-wrap items-center gap-2 text-[13px] text-[#635E55]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-[#B83227]"
                  />
                  <span>Featured canonical work</span>
                  <span aria-hidden="true" className="text-[#121211]/25">
                    &middot;
                  </span>
                  <span>{featuredWork.genre}</span>
                </p>

                <h1 className="text-4xl font-black leading-[0.98] tracking-[-0.035em] text-[#121211] sm:text-5xl xl:text-6xl">
                  {featuredWork.title}
                </h1>

                <p className="mt-3 text-[15px] text-[#635E55] tabular-nums">
                  <span className="font-bold text-[#121211]">
                    {featuredWork.author}
                  </span>{" "}
                  &middot; {featuredWork.pages} pages
                </p>

                {/* Signature Rating Block with 5-bar ink histogram */}
                <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-[#121211]/12 py-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-black tracking-[-0.03em] text-[#121211] tabular-nums">
                      {featuredWork.rating.toFixed(2)}
                    </span>
                    <span className="text-[12px] text-[#635E55] tabular-nums">
                      / 5.00
                    </span>
                  </div>

                  <div
                    className="flex flex-col gap-[3px] min-w-[116px]"
                    aria-label="Rating distribution from 5 stars to 1 star"
                  >
                    {histogram.map((pct, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="w-3 text-right font-mono text-[9.5px] text-[#635E55] tabular-nums">
                          {5 - i}
                        </span>
                        <span className="h-[3px] flex-1 bg-[#121211]/10">
                          <span
                            className={`block h-full ${
                              i === 0 ? "bg-[#B83227]" : "bg-[#121211]"
                            }`}
                            style={{ width: `${Math.max(2, pct)}%` }}
                          />
                        </span>
                      </div>
                    ))}
                  </div>

                  <span className="text-[12.5px] text-[#635E55] tabular-nums">
                    {featuredWork.ratingsTotal ?? "Reader archive score"}
                  </span>
                </div>

                <p className="mt-5 max-w-xl text-[14.5px] leading-[1.62] text-[#121211]/85">
                  {featuredWork.synopsis}
                </p>

                {/* Live Editions Unified Mini-Ledger */}
                <div className="mt-6">
                  <div className="flex items-baseline justify-between pb-2">
                    <span className="text-[12.5px] font-bold text-[#121211] tabular-nums">
                      {editionCount} editions unified
                    </span>
                    <span className="text-[12px] text-[#635E55]">
                      One canonical record
                    </span>
                  </div>
                  <ul className="divide-y divide-[#121211]/12 border-y border-[#121211]/12 text-[12.5px]">
                    {ledgerRows.map((row) => (
                      <li
                        key={`${row.year}-${row.label}`}
                        className="flex items-baseline gap-4 py-2"
                      >
                        <span className="w-10 shrink-0 font-mono text-[12px] text-[#635E55] tabular-nums">
                          {row.year}
                        </span>
                        <span className="truncate text-[#121211]">
                          {row.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {remainingEditions > 0 && (
                    <button
                      type="button"
                      onClick={() => onOpenWork(featuredWork.id)}
                      className="mt-2 inline-flex items-center gap-1 text-[12px] font-bold text-[#635E55] tabular-nums transition-colors hover:text-[#B83227]"
                    >
                      <span>+ {remainingEditions} more editions</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Crisp Rectangular Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenWork(featuredWork.id)}
                  className="inline-flex h-10 items-center justify-center rounded-[2px] bg-[#121211] px-5 text-[13.5px] font-bold text-[#F3EFE6] transition-colors hover:bg-[#B83227]"
                >
                  Open work
                </button>
                <button
                  type="button"
                  onClick={() => onToggleReadlist(featuredWork.id)}
                  className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-[2px] border px-4 text-[13.5px] font-bold transition-colors ${
                    isInReadlist
                      ? "border-[#B83227] bg-[#EAE4D6] text-[#121211]"
                      : "border-[#121211] bg-transparent text-[#121211] hover:bg-[#121211]/5"
                  }`}
                >
                  {isInReadlist ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#B83227]"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>In readlist</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to readlist</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Column (3 cols): Live Index Switcher */}
        <aside
          aria-label="Highlighted in the archive"
          className="flex flex-col border-t border-[#121211]/15 lg:col-span-3 lg:border-t-0"
        >
          <div className="border-b border-[#121211]/12 px-6 py-4">
            <h2 className="text-[13.5px] font-bold text-[#121211]">
              Highlighted in the archive
            </h2>
          </div>

          <ul className="flex flex-1 flex-col divide-y divide-[#121211]/12">
            {FEATURED_SET.map((work, index) => {
              const active = work.id === featuredWork.id;
              return (
                <li key={work.id} className="flex-1">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectWork(work.id)}
                    className={`flex h-full w-full items-center gap-3.5 border-l-[3px] px-5 py-4 text-left transition-colors ${
                      active
                        ? "border-[#B83227] bg-[#EAE4D6]"
                        : "border-transparent hover:bg-[#EAE4D6]/55"
                    }`}
                  >
                    <span className="w-5 shrink-0 font-mono text-[11.5px] font-bold text-[#B83227] tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="w-10 shrink-0 overflow-hidden rounded-[2px] border border-[#121211]/15 bg-[#EAE4D6]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={work.cover}
                        alt=""
                        className="aspect-[2/3] w-full object-cover"
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-bold leading-snug text-[#121211]">
                        {work.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[12px] text-[#635E55] tabular-nums">
                        {work.shortAuthor ?? work.author} &middot; {work.year}
                      </span>
                    </span>

                    <span className="shrink-0 font-mono text-[12.5px] font-bold text-[#121211] tabular-nums">
                      {work.rating.toFixed(2)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </section>
  );
}
