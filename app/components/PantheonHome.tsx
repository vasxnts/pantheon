"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  INITIAL_READLIST,
  USER_RATINGS,
  WORKS,
  getWorkById,
} from "@/app/data/catalog";
import CanonicalIndex from "./CanonicalIndex";
import CuratedDirectory from "./CuratedDirectory";
import SidebarRail from "./SidebarRail";
import SpineShelfStage from "./SpineShelfStage";
import WorkModal from "./WorkModal";

const MEAN_SCORE = (
  USER_RATINGS.reduce((sum, entry) => sum + entry.score, 0) /
  USER_RATINGS.length
).toFixed(2);

export default function PantheonHome() {
  const [selectedId, setSelectedId] = useState("dune");
  const [readlistIds, setReadlistIds] = useState<string[]>(INITIAL_READLIST);
  const [activeWorkId, setActiveWorkId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleToggleReadlist = useCallback(
    (workId: string) => {
      const work = getWorkById(workId);
      if (!work) return;
      setReadlistIds((prev) => {
        if (prev.includes(workId)) {
          showToast(`Removed “${work.title}” from readlist`);
          return prev.filter((id) => id !== workId);
        }
        showToast(`Added “${work.title}” to readlist`);
        return [workId, ...prev];
      });
    },
    [showToast]
  );

  const selectedWork = getWorkById(selectedId) ?? WORKS[0];
  const activeWork = activeWorkId ? (getWorkById(activeWorkId) ?? null) : null;

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-[#0B0C0E] text-[#F4F4F2] lg:flex-row">
      <SidebarRail
        readlistIds={readlistIds}
        meanScore={MEAN_SCORE}
        onSelectWork={setSelectedId}
        onOpenWork={setActiveWorkId}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1">
          <SpineShelfStage
            selectedWork={selectedWork}
            isInReadlist={readlistIds.includes(selectedWork.id)}
            onSelectWork={setSelectedId}
            onOpenWork={setActiveWorkId}
            onToggleReadlist={handleToggleReadlist}
          />

          <section
            aria-label="Canonical index and curated directory"
            className="grid w-full grid-cols-1 xl:grid-cols-12"
          >
            <CanonicalIndex
              selectedId={selectedWork.id}
              readlistIds={readlistIds}
              onSelectWork={setSelectedId}
              onOpenWork={setActiveWorkId}
              onToggleReadlist={handleToggleReadlist}
            />

            <CuratedDirectory
              onSelectWork={setSelectedId}
              onOpenWork={setActiveWorkId}
            />
          </section>
        </main>

        <footer className="flex flex-col items-start justify-between gap-2 border-t border-white/[0.08] px-6 py-5 text-xs text-[#8B909A] sm:flex-row sm:items-center lg:px-8">
          <p>Pantheon &mdash; One canonical work, every edition.</p>
          <p className="tabular-nums">
            <a href="#canonical-index" className="hover:text-[#F4F4F2]">
              Browse
            </a>{" "}
            &middot;{" "}
            <a href="#canonical-index" className="hover:text-[#F4F4F2]">
              Top 250
            </a>{" "}
            &middot;{" "}
            <a href="#authors" className="hover:text-[#F4F4F2]">
              Authors
            </a>{" "}
            &middot;{" "}
            <a href="#shelf-stage" className="hover:text-[#F4F4F2]">
              About
            </a>{" "}
            &middot; &copy; 2026
          </p>
        </footer>
      </div>

      <WorkModal
        work={activeWork}
        isInReadlist={activeWork ? readlistIds.includes(activeWork.id) : false}
        onClose={() => setActiveWorkId(null)}
        onToggleReadlist={handleToggleReadlist}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-6 bottom-6 z-[60] rounded-[4px] border border-white/[0.15] bg-[#16191F] px-4 py-2 text-xs font-bold text-[#F4F4F2]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
