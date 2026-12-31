"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { INITIAL_READLIST, WORKS, getWorkById } from "@/app/data/catalog";
import AuthModal from "./AuthModal";
import CommunityReviews from "./CommunityReviews";
import HeroShowcase from "./HeroShowcase";
import PopularAuthors from "./PopularAuthors";
import RatingsCarousel from "./RatingsCarousel";
import ReadlistCarousel from "./ReadlistCarousel";
import TopNav from "./TopNav";
import TopPicksCarousel from "./TopPicksCarousel";
import WorkModal from "./WorkModal";

const FOOTER_LINKS = [
  { label: "Browse", href: "#top-picks" },
  { label: "Top 250", href: "#ratings" },
  { label: "Authors", href: "#authors" },
  { label: "About", href: "#discover" },
  { label: "Reviews", href: "#reviews" },
] as const;

export default function PantheonHome() {
  const [featuredId, setFeaturedId] = useState("brothers-karamazov");
  const [readlistIds, setReadlistIds] = useState<string[]>(INITIAL_READLIST);
  const [starredIds, setStarredIds] = useState<Set<string>>(() => new Set());
  const [activeWorkId, setActiveWorkId] = useState<string | null>(null);
  const [isSignedIn, setIsSignedIn] = useState(true);
  const [authMode, setAuthMode] = useState<"login" | "signup" | null>(null);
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

  const handleToggleStar = useCallback(
    (workId: string) => {
      const work = getWorkById(workId);
      if (!work) return;
      setStarredIds((prev) => {
        const next = new Set(prev);
        if (next.has(workId)) {
          next.delete(workId);
          showToast("Removed rating mark");
        } else {
          next.add(workId);
          showToast(`Marked “${work.title}”`);
        }
        return next;
      });
    },
    [showToast]
  );

  const featuredWork = getWorkById(featuredId) ?? WORKS[0];
  const activeWork = activeWorkId ? (getWorkById(activeWorkId) ?? null) : null;

  return (
    <div id="top" className="min-h-screen text-[#F0F4F8]">
      <TopNav
        readlistCount={readlistIds.length}
        isSignedIn={isSignedIn}
        onOpenWork={setActiveWorkId}
        onOpenAuth={setAuthMode}
        onSignOut={() => {
          setIsSignedIn(false);
          showToast("Signed out of demo session");
        }}
      />

      <main className="mx-auto w-full max-w-[1600px] px-5 pt-7 pb-14 lg:px-8">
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

        {isSignedIn ? (
          <>
            <ReadlistCarousel
              readlistIds={readlistIds}
              onOpenWork={setActiveWorkId}
            />

            <RatingsCarousel onOpenWork={setActiveWorkId} />
          </>
        ) : (
          <section
            id="readlist"
            aria-label="Personal library sign in prompt"
            className="telemetry-panel mt-12 flex flex-col items-start justify-between gap-4 rounded-lg px-6 py-6 sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-mono text-[11px] font-semibold text-[#57C5B6]">
                Personal archive
              </p>
              <h2 className="mt-1 text-xl font-black tracking-tight text-[#F0F4F8]">
                Sign in to access your readlist and ratings
              </h2>
              <p className="mt-1 text-[13.5px] text-[#7F8D9E]">
                Keep canonical ratings, edition notes, and queued works synced across sessions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAuthMode("login")}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-[#EBF1F7] px-5 text-[13px] font-bold text-[#07090C] transition-colors hover:bg-white"
            >
              Sign in
            </button>
          </section>
        )}

        <CommunityReviews onOpenWork={setActiveWorkId} />
      </main>

      <footer className="border-t border-white/[0.08] bg-[#07090C]/90">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-start justify-between gap-4 px-5 py-6 md:flex-row md:items-center lg:px-8">
          <p className="text-[12.5px] text-[#7F8D9E]">
            <span className="font-black tracking-tight text-[#F0F4F8]">
              Pantheon
            </span>{" "}
            &mdash; One canonical work, every edition.
          </p>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[12.5px] font-bold text-[#7F8D9E] transition-colors hover:text-[#F0F4F8]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <span className="font-mono text-[11.5px] text-[#7F8D9E] tabular-nums">
            &copy; 2026 Pantheon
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
          setIsSignedIn(true);
          setAuthMode(null);
          showToast("Signed in to demo session");
        }}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="telemetry-panel fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-md px-4 py-2 text-[12.5px] font-bold text-[#F0F4F8]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
