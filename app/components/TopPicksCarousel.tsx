"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { PICKS_ORDER, getWorkById, type Work } from "@/app/data/catalog";
import { useVisibleCount } from "./useVisibleCount";

interface TopPicksCarouselProps {
  readlistIds: string[];
  starredIds: Set<string>;
  onOpenWork: (workId: string) => void;
  onToggleReadlist: (workId: string) => void;
  onToggleStar: (workId: string) => void;
}

const EASE_CAROUSEL = [0.16, 1, 0.3, 1] as const;

function mod(value: number, n: number): number {
  return ((value % n) + n) % n;
}

export default function TopPicksCarousel({
  readlistIds,
  starredIds,
  onOpenWork,
  onToggleReadlist,
  onToggleStar,
}: TopPicksCarouselProps) {
  const visibleCount = useVisibleCount({ base: 1, sm: 2, md: 3, lg: 5 });

  const items = useMemo<Work[]>(
    () =>
      PICKS_ORDER.map((id) => getWorkById(id)).filter(
        (w): w is Work => w !== undefined
      ),
    []
  );
  const total = items.length;

  // Triple the track so advancing past either end slides seamlessly into clones
  // before snapping invisibly back to the middle cycle.
  const loopedItems = useMemo(
    () => [...items, ...items, ...items],
    [items]
  );

  // Use a track position measured in card widths (relative to the whole track width).
  // Starting at `total` places us at the first canonical item in the middle copy.
  const trackIndexRef = useRef(total);
  const isAnimatingRef = useRef(false);
  const pendingDeltaRef = useRef(0);
  const animControlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const draggedRef = useRef(false);
  const slideByRef = useRef<(delta: number) => void>(() => {});

  const [logicalIndex, setLogicalIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [burstWorkId, setBurstWorkId] = useState<string | null>(null);

  const xPct = useMotionValue(-(total * (100 / visibleCount)));
  const xTransform = useTransform(xPct, (latest) => `${latest}%`);

  const cardWidthPct = 100 / visibleCount;
  const step = visibleCount === 1 ? 1 : 2;

  const snapToMiddle = useCallback(
    (rawIndex: number) => {
      const normalized = mod(rawIndex, total);
      const middleIndex = total + normalized;
      trackIndexRef.current = middleIndex;
      xPct.set(-(middleIndex * (100 / visibleCount)));
      setLogicalIndex(normalized);
      return middleIndex;
    },
    [total, visibleCount, xPct]
  );

  // Keep the track aligned when viewport breakpoints change visibleCount.
  useEffect(() => {
    animControlsRef.current?.stop();
    isAnimatingRef.current = false;
    pendingDeltaRef.current = 0;
    snapToMiddle(trackIndexRef.current);
  }, [visibleCount, snapToMiddle]);

  useEffect(() => {
    return () => {
      animControlsRef.current?.stop();
    };
  }, []);

  const slideBy = useCallback(
    (delta: number) => {
      if (total === 0 || delta === 0) return;

      // Queue rapid clicks smoothly instead of dropping input or clipping clones.
      if (isAnimatingRef.current) {
        pendingDeltaRef.current += delta;
        return;
      }

      const startIdx = trackIndexRef.current;
      const targetIdx = startIdx + delta;
      const targetLogical = mod(targetIdx, total);

      setDirection(delta > 0 ? 1 : -1);
      setLogicalIndex(targetLogical);
      trackIndexRef.current = targetIdx;
      isAnimatingRef.current = true;

      const targetX = -(targetIdx * cardWidthPct);

      animControlsRef.current = animate(xPct, targetX, {
        duration: 0.62,
        ease: EASE_CAROUSEL,
        onComplete: () => {
          isAnimatingRef.current = false;

          // Silently teleport back into the middle cycle when entering either clone wing.
          if (
            trackIndexRef.current >= total * 2 ||
            trackIndexRef.current < total
          ) {
            snapToMiddle(trackIndexRef.current);
          }

          if (pendingDeltaRef.current !== 0) {
            const nextDelta = Math.sign(pendingDeltaRef.current) * Math.min(Math.abs(pendingDeltaRef.current), step);
            pendingDeltaRef.current = 0;
            slideByRef.current(nextDelta);
          }
        },
      });
    },
    [total, cardWidthPct, xPct, snapToMiddle, step]
  );

  useEffect(() => {
    slideByRef.current = slideBy;
  }, [slideBy]);

  const jumpToIndex = useCallback(
    (targetLogical: number) => {
      if (total === 0) return;
      const currentLogical = mod(trackIndexRef.current, total);
      let forward = mod(targetLogical - currentLogical, total);
      const backward = forward - total;
      if (Math.abs(backward) < forward) {
        forward = backward;
      }
      if (forward === 0) return;
      slideBy(forward);
    },
    [total, slideBy]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("button")) return;
    pointerStartXRef.current = e.clientX;
    draggedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    if (Math.abs(dx) > 10) {
      draggedRef.current = true;
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const dx = e.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    if (dx <= -48) {
      slideBy(step);
    } else if (dx >= 48) {
      slideBy(-step);
    }
    window.setTimeout(() => {
      draggedRef.current = false;
    }, 0);
  };

  const handleToggleStarClick = (workId: string) => {
    const alreadyStarred = starredIds.has(workId);
    onToggleStar(workId);
    if (!alreadyStarred) {
      setBurstWorkId(workId);
      window.setTimeout(() => {
        setBurstWorkId((prev) => (prev === workId ? null : prev));
      }, 500);
    }
  };

  const pageCount = Math.max(1, Math.ceil(total / step));
  const activePage = Math.floor(logicalIndex / step) % pageCount;
  const startLabel = String(logicalIndex + 1).padStart(2, "0");
  const endNumber = mod(logicalIndex + visibleCount - 1, total) + 1;
  const endLabel = String(endNumber).padStart(2, "0");

  return (
    <section
      id="top-picks"
      aria-labelledby="picks-heading"
      className="mt-10 outline-none"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          slideBy(step);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          slideBy(-step);
        }
      }}
    >
      <div className="mb-[18px] flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span
            className="h-[22px] w-[3.5px] shrink-0 rounded-[2px] bg-accent"
            aria-hidden="true"
          />
          <div>
            <h2
              id="picks-heading"
              className="font-sans text-[26px] font-black leading-[1.12] tracking-[-0.025em] text-foreground"
            >
              Top picks for you
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-[12px] whitespace-nowrap text-muted sm:inline">
            Endless rotation &middot; {total} works
          </span>
          <div className="inline-flex items-center gap-1.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => slideBy(-step)}
              aria-label="Previous picks"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-border-strong bg-surface text-foreground shadow-[0_4px_12px_rgba(0,0,0,0.28)] transition-colors hover:border-white/25 hover:bg-subtle hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => slideBy(step)}
              aria-label="Next picks"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-border-strong bg-surface text-foreground shadow-[0_4px_12px_rgba(0,0,0,0.28)] transition-colors hover:border-white/25 hover:bg-subtle hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Carousel Viewport with subtle side depth vignettes */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
        className="relative -mx-1 -my-3 cursor-grab overflow-hidden px-1 py-3 select-none active:cursor-grabbing"
      >
        {/* Subtle edge depth masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-7 bg-gradient-to-r from-background/85 to-transparent lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-7 bg-gradient-to-l from-background/85 to-transparent lg:block"
        />

        <motion.div
          className="-mx-2 flex will-change-transform"
          style={{
            x: xTransform,
          }}
        >
          {loopedItems.map((work, clonePos) => {
            const inList = readlistIds.includes(work.id);
            const isStarred = starredIds.has(work.id);
            const isBursting = burstWorkId === work.id;
            const originalIndex = clonePos % total;
            const rankBadge = String(originalIndex + 1).padStart(2, "0");

            return (
              <div
                key={`${work.id}-${clonePos}`}
                className="shrink-0 px-2"
                style={{ flex: `0 0 ${cardWidthPct}%`, width: `${cardWidthPct}%` }}
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-[0_8px_22px_rgba(0,0,0,0.28)] transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-white/[0.18] hover:bg-surface-elevated hover:shadow-[0_20px_40px_rgba(0,0,0,0.48)]">
                  {/* Subtle top accent gleam on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[1.5px] bg-[linear-gradient(90deg,transparent_0%,rgba(229,179,76,0.75)_45%,rgba(184,41,74,0.85)_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      if (draggedRef.current) return;
                      onOpenWork(work.id);
                    }}
                    aria-label={`Open ${work.title}`}
                    className="relative block aspect-[2/3] w-full overflow-hidden bg-[#1d1a17]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={work.cover}
                      alt={`${work.title} cover`}
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    {/* Editorial bottom vignette over cover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    {/* Light sheen sweep on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.14)_50%,transparent_75%)] transition-transform duration-700 ease-out group-hover:translate-x-full"
                    />
                    {/* Minimal index chip */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 left-2.5 inline-flex h-[22px] items-center rounded-md border border-white/15 bg-black/55 px-1.5 font-mono text-[10px] font-semibold tracking-wider text-white/90 backdrop-blur-sm"
                    >
                      {rankBadge}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col px-3.5 pt-[13px] pb-3.5">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-foreground">
                        <span className="text-accent" aria-hidden="true">
                          ★
                        </span>
                        <span>{work.rating.toFixed(2)}</span>
                      </span>
                      <div className="relative">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.78 }}
                          onClick={() => handleToggleStarClick(work.id)}
                          aria-label={`Star ${work.title}`}
                          aria-pressed={isStarred}
                          className={`relative z-10 inline-flex items-center justify-center rounded-full p-1 transition-colors hover:text-accent ${
                            isStarred ? "text-accent" : "text-muted"
                          }`}
                        >
                          <motion.span
                            key={isStarred ? "starred" : "unstarred"}
                            initial={isStarred ? { scale: 0.55, rotate: -25 } : { scale: 0.9 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 460,
                              damping: 18,
                            }}
                            className="inline-flex"
                          >
                            <Star
                              className="h-[15px] w-[15px]"
                              fill={isStarred ? "currentColor" : "none"}
                              strokeWidth={1.9}
                            />
                          </motion.span>
                        </motion.button>
                        <AnimatePresence>
                          {isBursting && (
                            <motion.span
                              aria-hidden="true"
                              initial={{ scale: 0.4, opacity: 0.85 }}
                              animate={{ scale: 2.1, opacity: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.45, ease: "easeOut" }}
                              className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-accent"
                            />
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <h3 className="truncate text-[14.5px] font-bold leading-[1.25] text-foreground transition-colors group-hover:text-white">
                      {work.title}
                    </h3>
                    <p className="mt-[3px] mb-3 truncate text-[12px] text-muted">
                      {work.shortAuthor ?? work.author} &middot; {work.year}
                    </p>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onToggleReadlist(work.id)}
                      className={`mt-auto h-[34px] w-full rounded-lg border text-[12.5px] font-bold transition-colors ${
                        inList
                          ? "border-accent/40 bg-accent-soft text-[#eb738f] hover:bg-[#3a1a24]"
                          : "border-border-strong bg-subtle text-foreground hover:bg-[#2a2622]"
                      }`}
                    >
                      {inList ? "✓ In readlist" : "+ Readlist"}
                    </motion.button>
                  </div>
                </article>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Endless Pagination Progress Rail */}
      <div
        className="mt-4 flex flex-wrap items-center justify-between gap-3"
        aria-label="Top picks pagination"
      >
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Pick pages">
          {Array.from({ length: pageCount }).map((_, pageIdx) => {
            const isActive = pageIdx === activePage;
            return (
              <button
                key={pageIdx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Jump to top picks set ${pageIdx + 1}`}
                onClick={() => jumpToIndex(pageIdx * step)}
                className="group relative flex h-5 items-center py-2 focus:outline-none"
              >
                <motion.span
                  animate={{
                    width: isActive ? 28 : 10,
                    opacity: isActive ? 1 : 0.35,
                  }}
                  transition={{ duration: 0.32, ease: EASE_CAROUSEL }}
                  className={`block h-[3px] rounded-full transition-colors ${
                    isActive
                      ? "bg-[linear-gradient(90deg,#e5b34c_0%,#b8294a_100%)]"
                      : "bg-secondary group-hover:bg-foreground"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 font-mono text-[11.5px] text-muted">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={`${startLabel}-${endLabel}`}
              initial={{ opacity: 0, y: direction * 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: direction * -5 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="tabular-nums text-secondary"
            >
              {startLabel}&ndash;{endLabel}
            </motion.span>
          </AnimatePresence>
          <span>/ {String(total).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
