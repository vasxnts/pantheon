"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { INITIAL_READLIST, WORKS, getWorkById } from "@/app/data/catalog";
import AuthModal from "./AuthModal";
import HeroShowcase from "./HeroShowcase";
import LibrarySplit from "./LibrarySplit";
import PopularAuthors from "./PopularAuthors";
import TopNav from "./TopNav";
import TopNews from "./TopNews";
import TopPicksCarousel from "./TopPicksCarousel";
import WorkModal from "./WorkModal";

const FOOTER_LINKS = [
  { label: "Browse", href: "#top-picks" },
  { label: "Top 250", href: "#library" },
  { label: "Authors", href: "#authors" },
  { label: "About", href: "#discover" },
  { label: "API", href: "#community" },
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
          showToast("Removed rating bookmark");
        } else {
          next.add(workId);
          showToast(`Saved rating mark for “${work.title}”`);
        }
        return next;
      });
    },
    [showToast]
  );

  const featuredWork = getWorkById(featuredId) ?? WORKS[0];
  const activeWork = activeWorkId ? (getWorkById(activeWorkId) ?? null) : null;

  return (
    <div id="top" className="min-h-screen bg-[#0F1012] text-[#F3F1EC]">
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

      <main className="mx-auto w-full max-w-[1520px] px-6 pt-8 pb-16 lg:px-10">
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
          <LibrarySplit
            readlistIds={readlistIds}
            onOpenWork={setActiveWorkId}
          />
        ) : (
          <section
            id="library"
            aria-label="Personal library sign in prompt"
            className="mt-14 flex flex-col items-start justify-between gap-4 border-y border-white/[0.08] py-8 sm:flex-row sm:items-center"
          >
            <div>
              <p className="eyebrow text-[#C87D55]">Personal Archive</p>
              <h2 className="mt-1.5 text-xl font-black tracking-tight text-[#F3F1EC]">
                Sign in to access your readlist and ratings
              </h2>
              <p className="mt-1 text-[13.5px] text-[#8E929B]">
                Keep canonical ratings, edition notes, and queued works synced across sessions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAuthMode("login")}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-[#ECE6D8] px-5 text-[13px] font-bold text-[#0F1012] transition-colors hover:bg-[#F5F1E8]"
            >
              Sign in
            </button>
          </section>
        )}

        <TopNews onOpenWork={setActiveWorkId} />
      </main>

      <footer className="border-t border-white/[0.08] bg-[#0F1012]">
        <div className="mx-auto flex w-full max-w-[1520px] flex-col items-start justify-between gap-5 px-6 py-7 md:flex-row md:items-center lg:px-10">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-[13px] font-black tracking-[0.18em] text-[#ECE6D8] uppercase">
              Pantheon
            </span>
            <span className="text-[12px] text-[#8E929B]">
              One canonical work. Every edition.
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[12.5px] font-bold text-[#8E929B] transition-colors hover:text-[#F3F1EC]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <span className="text-[12px] text-[#8E929B] tabular-nums">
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
          setIsSignedIn(true);
          setAuthMode(null);
          showToast("Signed in to demo session");
        }}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-md border border-white/12 bg-[#1D2026] px-4 py-2 text-[12.5px] font-bold text-[#F3F1EC]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
