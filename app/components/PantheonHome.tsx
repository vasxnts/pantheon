"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { INITIAL_READLIST, WORKS, getWorkById } from "@/app/data/catalog";
import AuthModal from "./AuthModal";
import HeroShowcase from "./HeroShowcase";
import PopularAuthors from "./PopularAuthors";
import RatingsCarousel from "./RatingsCarousel";
import ReadlistCarousel from "./ReadlistCarousel";
import TopNav from "./TopNav";
import TopNews from "./TopNews";
import TopPicksCarousel from "./TopPicksCarousel";
import WorkModal from "./WorkModal";

export default function PantheonHome() {
  const [featuredId, setFeaturedId] = useState("brothers-karamazov");
  const [readlistIds, setReadlistIds] = useState<string[]>(INITIAL_READLIST);
  const [starredIds, setStarredIds] = useState<Set<string>>(() => new Set());
  const [activeWorkId, setActiveWorkId] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "signup" | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2400);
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

  const handleToggleStar = useCallback(
    (workId: string) => {
      const work = getWorkById(workId);
      if (!work) return;
      setStarredIds((prev) => {
        const next = new Set(prev);
        if (next.has(workId)) {
          next.delete(workId);
          showToast("Removed star bookmark");
        } else {
          next.add(workId);
          showToast(`Saved star for “${work.title}”`);
        }
        return next;
      });
    },
    [showToast]
  );

  const featuredWork = getWorkById(featuredId) ?? WORKS[0];
  const activeWork = activeWorkId ? (getWorkById(activeWorkId) ?? null) : null;

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <TopNav
        readlistCount={readlistIds.length}
        onOpenWork={setActiveWorkId}
        onOpenAuth={setAuthMode}
      />

      <main className="w-full px-5 pt-6 pb-11 md:px-6">
        <HeroShowcase
          featuredWork={featuredWork}
          isInReadlist={readlistIds.includes(featuredWork.id)}
          onSelectWork={setFeaturedId}
          onOpenWork={setActiveWorkId}
          onToggleReadlist={handleToggleReadlist}
        />

        <PopularAuthors />

        <TopPicksCarousel
          readlistIds={readlistIds}
          starredIds={starredIds}
          onOpenWork={setActiveWorkId}
          onToggleReadlist={handleToggleReadlist}
          onToggleStar={handleToggleStar}
        />

        <ReadlistCarousel
          readlistIds={readlistIds}
          onOpenWork={setActiveWorkId}
        />

        <RatingsCarousel />

        <TopNews />
      </main>

      <footer className="border-t border-border bg-[#12100e]">
        <div className="flex w-full flex-col items-start justify-between gap-4 px-5 py-[22px] sm:flex-row sm:items-center md:px-6">
          <span className="font-sans text-[15px] font-black tracking-[0.16em] text-foreground uppercase">
            Pantheon
          </span>
          <span className="text-[12px] text-muted">
            &copy; 2026 Pantheon Archive
          </span>
        </div>
      </footer>

      <WorkModal
        work={activeWork}
        isInReadlist={activeWork ? readlistIds.includes(activeWork.id) : false}
        onClose={() => setActiveWorkId(null)}
        onToggleReadlist={handleToggleReadlist}
      />

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSubmit={() => {
          setAuthMode(null);
          showToast(
            "Demo mode — authentication connects to the Pantheon API"
          );
        }}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-border-strong bg-surface-elevated px-[18px] py-2.5 text-[13px] font-medium text-foreground shadow-[0_12px_30px_rgba(0,0,0,0.55)]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
