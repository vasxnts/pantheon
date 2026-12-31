"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { WORKS, type Work } from "@/app/data/catalog";

interface SpineShelfStageProps {
  selectedWork: Work;
  isInReadlist: boolean;
  onSelectWork: (workId: string) => void;
  onOpenWork: (workId: string) => void;
  onToggleReadlist: (workId: string) => void;
}

const EASE_DESK = [0.22, 1, 0.36, 1] as const;

export default function SpineShelfStage({
  selectedWork,
  isInReadlist,
  onSelectWork,
  onOpenWork,
  onToggleReadlist,
}: SpineShelfStageProps) {
  const scorePct = Math.round((selectedWork.rating / 5) * 100);

  return (
    <section
      id="shelf-stage"
      aria-label="Featured bookcase and active reading desk"
      className="grid w-full grid-cols-1 border-b border-white/[0.08] xl:grid-cols-12"
    >
      {/* Left 7 Columns: Interactive Physical Bookcase */}
      <div className="flex min-w-0 flex-col justify-between bg-[#0B0C0E] xl:col-span-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-6 pt-6 pb-4 lg:px-8">
          <h1 className="text-[19px] font-black tracking-tight text-[#F4F4F2]">
            Featured shelf
          </h1>
          <p className="text-[12.5px] text-[#8B909A]">
            Select a spine to inspect its canonical record
          </p>
        </div>

        {/* Physical Spine Stage */}
        <div className="overflow-x-auto px-6 pt-8 pb-0 lg:px-8">
          <div className="flex h-[396px] min-w-[590px] items-end justify-start gap-[5px] border-b-[6px] border-[#1F232B] bg-gradient-to-b from-[#0B0C0E] to-[#111318] pb-0">
            {WORKS.map((work) => {
              const active = work.id === selectedWork.id;
              const spineTitle = work.spine.shortTitle ?? work.title;

              return (
                <button
                  key={work.id}
                  type="button"
                  onClick={() => onSelectWork(work.id)}
                  aria-pressed={active}
                  aria-label={`${work.title} by ${work.author}, ${work.pages} pages`}
                  style={{
                    width: work.spine.widthPx,
                    height: work.spine.heightPx,
                    backgroundColor: work.spine.color,
                    color: work.spine.ink,
                  }}
                  className={`spine-lighting relative flex shrink-0 flex-col items-center justify-between overflow-hidden rounded-t-[2px] py-3.5 transition-all duration-200 focus:outline-none ${
                    active
                      ? "z-10 -translate-y-5 shadow-[0_20px_35px_rgba(0,0,0,0.75)] ring-1 ring-white/55"
                      : "hover:z-10 hover:-translate-y-3 hover:shadow-[0_14px_26px_rgba(0,0,0,0.62)] hover:ring-1 hover:ring-white/30"
                  }`}
                >
                  {/* Top headband rule */}
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-[72%] shrink-0"
                    style={{ backgroundColor: work.spine.band }}
                  />

                  {/* Author at top */}
                  <span className="spine-text mt-2 shrink-0 text-[9.5px] font-bold tracking-[0.04em] opacity-80">
                    {work.shortAuthor}
                  </span>

                  {/* Title centered vertically */}
                  <span className="spine-text my-2 flex-1 truncate text-center text-[12px] font-black leading-none tracking-[0.01em]">
                    {spineTitle}
                  </span>

                  {/* Year at foot */}
                  <span className="spine-text mb-2 shrink-0 font-mono text-[9.5px] opacity-75 tabular-nums">
                    {work.year}
                  </span>

                  {/* Bottom headband rule */}
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-[72%] shrink-0"
                    style={{ backgroundColor: work.spine.band }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right 5 Columns: Active Reading Desk */}
      <aside
        aria-label="Active reading desk"
        className="flex min-w-0 flex-col justify-between border-t border-white/[0.08] bg-[#111317] p-6 lg:p-8 xl:col-span-5 xl:border-t-0 xl:border-l"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selectedWork.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EASE_DESK }}
            className="flex h-full flex-col justify-between"
          >
            <div>
              {/* Top Row: Cover + Title + Stats */}
              <div className="flex items-start gap-5">
                <button
                  type="button"
                  onClick={() => onOpenWork(selectedWork.id)}
                  aria-label={`Open ${selectedWork.title}`}
                  className="w-[116px] shrink-0 overflow-hidden rounded-[2px] bg-[#16191F] shadow-2xl ring-1 ring-white/15 sm:w-[130px]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedWork.cover}
                    alt={`${selectedWork.title} cover`}
                    className="aspect-[2/3] w-full object-cover"
                  />
                </button>

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] text-[#8B909A]">
                    {selectedWork.genre}
                  </p>
                  <h2 className="mt-1.5 text-2xl font-black leading-tight tracking-tight text-[#F4F4F2] sm:text-3xl">
                    {selectedWork.title}
                  </h2>
                  <p className="mt-2 text-[13px] text-[#8B909A] tabular-nums">
                    <span className="font-bold text-[#D4D6DC]">
                      {selectedWork.author}
                    </span>{" "}
                    &middot; {selectedWork.year} &middot; {selectedWork.pages} pp.
                  </p>

                  {/* Crisp Rating Badge + Score Bar */}
                  <div className="mt-4">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xl font-black text-[#F4F4F2] tabular-nums">
                        {selectedWork.rating.toFixed(2)}
                      </span>
                      <span className="text-[11.5px] text-[#8B909A] tabular-nums">
                        {selectedWork.ratingsTotal}
                      </span>
                    </div>
                    <div className="mt-1.5 h-[3px] w-full max-w-[180px] bg-white/[0.1]">
                      <div
                        className="h-full bg-[#F4F4F2]"
                        style={{ width: `${scorePct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Synopsis */}
              <p className="mt-6 line-clamp-3 text-[13.5px] leading-[1.6] text-[#C8CCD4]">
                {selectedWork.synopsis}
              </p>

              {/* Unified Editions Matrix */}
              <div className="mt-6">
                <div className="flex items-baseline justify-between pb-2">
                  <h3 className="text-[12px] font-bold text-[#F4F4F2] tabular-nums">
                    Editions unified under this work &middot;{" "}
                    {selectedWork.editionCount} total
                  </h3>
                </div>
                <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08] text-[12.5px]">
                  {selectedWork.editionLedger.map((row) => (
                    <li
                      key={`${row.year}-${row.lang}-${row.label}`}
                      className="flex items-baseline justify-between gap-3 py-2.5"
                    >
                      <span className="min-w-0 truncate text-[#D4D6DC]">
                        <span className="font-mono text-[11.5px] text-[#8B909A] tabular-nums">
                          {row.year}
                        </span>
                        <span className="mx-1.5 text-white/20" aria-hidden="true">
                          &middot;
                        </span>
                        <span>{row.lang}</span>
                        <span className="mx-1.5 text-white/20" aria-hidden="true">
                          &middot;
                        </span>
                        <span className="text-[#8B909A]">{row.label}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-[#8B909A]">
                        {row.format}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenWork(selectedWork.id)}
                className="inline-flex h-10 items-center justify-center rounded-[4px] bg-[#F4F4F2] px-5 text-[13px] font-bold text-[#0B0C0E] transition-colors hover:bg-white"
              >
                Open work
              </button>
              <button
                type="button"
                onClick={() => onToggleReadlist(selectedWork.id)}
                className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-[4px] border px-4 text-[13px] font-bold transition-colors ${
                  isInReadlist
                    ? "border-white/25 bg-[#16191F] text-[#F4F4F2]"
                    : "border-white/[0.14] bg-transparent text-[#F4F4F2] hover:border-white/30 hover:bg-white/[0.04]"
                }`}
              >
                {isInReadlist ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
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
      </aside>
    </section>
  );
}
