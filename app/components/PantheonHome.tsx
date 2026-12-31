"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { INITIAL_READLIST, WORKS, getWorkById } from "@/app/data/catalog";
import AuthModal from "./AuthModal";
import BroadsheetLedger from "./BroadsheetLedger";
import HeroShowcase from "./HeroShowcase";
import PopularAuthors from "./PopularAuthors";
import TopNav from "./TopNav";
import TopPicksCarousel from "./TopPicksCarousel";
import WorkModal from "./WorkModal";

const FOOTER_LINKS = [
  { label: "Browse", href: "#shelf" },
  { label: "Top 250", href: "#broadsheet" },
  { label: "Authors", href: "#authors" },
  { label: "About", href: "#discover" },
  { label: "Archive catalog", href: "#notes" },
] as const;

export default function PantheonHome() {
  const [featuredId, setFeaturedId] = useState("dune");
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
        showToast(`Saved “${work.title}” to readlist`);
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
    <div id="top" className="min-h-screen bg-[#F3EFE6] text-[#121211]">
      <TopNav
        readlistCount={readlistIds.length}
        isSignedIn={isSignedIn}
        onOpenWork={setActiveWorkId}
        onOpenAuth={setAuthMode}
        onSignOut={() => {
          setIsSignedIn(false);
          showToast("Signed out");
        }}
      />

      <main className="pb-16">
        <HeroShowcase
          featuredWork={featuredWork}
          isInReadlist={readlistIds.includes(featuredWork.id)}
          onSelectWork={setFeaturedId}
          onOpenWork={setActiveWorkId}
          onToggleReadlist={handleToggleReadlist}
        />

        <TopPicksCarousel
          readlistIds={readlistIds}
          starredIds={starredIds}
          onOpenWork={setActiveWorkId}
          onToggleReadlist={handleToggleReadlist}
          onToggleStar={handleToggleStar}
        />

        <PopularAuthors />

        <BroadsheetLedger
          isSignedIn={isSignedIn}
          readlistIds={readlistIds}
          onOpenWork={setActiveWorkId}
          onRequestSignIn={() => setAuthMode("login")}
        />
      </main>

      <footer className="border-t-2 border-[#121211] bg-[#F3EFE6]">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-start justify-between gap-5 px-6 py-8 md:flex-row md:items-center lg:px-10">
          <p className="text-[13px] text-[#635E55]">
            <span className="font-black tracking-[-0.02em] text-[#121211]">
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
                className="text-[13px] text-[#635E55] transition-colors hover:text-[#121211]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <span className="text-[12.5px] text-[#635E55] tabular-nums">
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
          showToast("Signed in");
        }}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-[2px] bg-[#121211] px-4 py-2 text-[12.5px] font-bold text-[#F3EFE6]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
