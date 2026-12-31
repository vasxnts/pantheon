"use client";

import { useMemo, useState } from "react";
import { Check, Plus } from "lucide-react";
import { WORKS, type WorkCategory } from "@/app/data/catalog";

interface CanonicalIndexProps {
  selectedId: string;
  readlistIds: string[];
  onSelectWork: (workId: string) => void;
  onOpenWork: (workId: string) => void;
  onToggleReadlist: (workId: string) => void;
}

type FilterOption = "all" | WorkCategory;

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All works" },
  { id: "fiction", label: "Fiction" },
  { id: "sci-fi", label: "Science fiction" },
  { id: "philosophy", label: "Philosophy" },
];

export default function CanonicalIndex({
  selectedId,
  readlistIds,
  onSelectWork,
  onOpenWork,
  onToggleReadlist,
}: CanonicalIndexProps) {
  const [filter, setFilter] = useState<FilterOption>("all");

  const filtered = useMemo(() => {
    const base =
      filter === "all" ? WORKS : WORKS.filter((w) => w.category === filter);
    return [...base].sort((a, b) => b.rating - a.rating);
  }, [filter]);

  return (
    <div
      id="canonical-index"
      className="min-w-0 p-6 lg:p-8 xl:col-span-7 xl:border-r xl:border-white/[0.08]"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[19px] font-black tracking-tight text-[#F4F4F2]">
          Canonical index
        </h2>

        <div
          role="tablist"
          aria-label="Filter canonical works"
          className="flex flex-wrap items-center gap-1"
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`rounded-[4px] px-2.5 py-1 text-[12px] font-bold transition-colors ${
                  active
                    ? "bg-[#F4F4F2] text-[#0B0C0E]"
                    : "text-[#8B909A] hover:bg-white/[0.05] hover:text-[#F4F4F2]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Column Headers */}
      <div className="hidden grid-cols-[28px_36px_minmax(0,1fr)_52px_68px_98px_32px] items-center gap-3 border-b border-white/[0.08] px-2 pb-2 text-[11px] font-bold text-[#8B909A] sm:grid">
        <span>#</span>
        <span aria-hidden="true" />
        <span>Work</span>
        <span className="text-right">Year</span>
        <span className="text-right">Editions</span>
        <span className="text-right">Rating</span>
        <span aria-hidden="true" />
      </div>

      <ul className="divide-y divide-white/[0.06]">
        {filtered.map((work, idx) => {
          const isSelected = work.id === selectedId;
          const inList = readlistIds.includes(work.id);
          const pct = Math.round((work.rating / 5) * 100);

          return (
            <li
              key={work.id}
              className={`group grid grid-cols-[24px_32px_minmax(0,1fr)_auto_32px] items-center gap-3 px-2 py-2.5 transition-colors sm:grid-cols-[28px_36px_minmax(0,1fr)_52px_68px_98px_32px] ${
                isSelected ? "bg-white/[0.04]" : "hover:bg-white/[0.03]"
              }`}
            >
              <span className="font-mono text-[11.5px] text-[#8B909A] tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => onOpenWork(work.id)}
                aria-label={`Open ${work.title}`}
                className="w-8 shrink-0 overflow-hidden rounded-[2px] bg-[#16191F] ring-1 ring-white/10"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.cover}
                  alt=""
                  className="aspect-[2/3] w-full object-cover"
                />
              </button>

              <button
                type="button"
                onClick={() => onSelectWork(work.id)}
                className="min-w-0 text-left focus:outline-none"
              >
                <span className="block truncate text-[13.5px] font-bold leading-snug text-[#F4F4F2] transition-colors group-hover:text-white">
                  {work.title}
                </span>
                <span className="block truncate text-[12px] text-[#8B909A]">
                  {work.author}
                </span>
              </button>

              <span className="hidden text-right font-mono text-[12px] text-[#8B909A] tabular-nums sm:block">
                {work.year}
              </span>

              <span className="hidden text-right text-[12px] text-[#8B909A] tabular-nums sm:block">
                {work.editionCount} eds.
              </span>

              <div className="flex items-center justify-end gap-2">
                <span className="hidden h-[3px] w-10 bg-white/[0.1] sm:block">
                  <span
                    className="block h-full bg-[#F4F4F2]"
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span className="font-mono text-[12.5px] font-bold text-[#F4F4F2] tabular-nums">
                  {work.rating.toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleReadlist(work.id)}
                aria-label={
                  inList
                    ? `Remove ${work.title} from readlist`
                    : `Add ${work.title} to readlist`
                }
                aria-pressed={inList}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-[4px] border transition-colors ${
                  inList
                    ? "border-[#F4F4F2] bg-[#F4F4F2] text-[#0B0C0E]"
                    : "border-white/[0.1] bg-transparent text-[#8B909A] hover:border-white/30 hover:text-[#F4F4F2]"
                }`}
              >
                {inList ? (
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                ) : (
                  <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
