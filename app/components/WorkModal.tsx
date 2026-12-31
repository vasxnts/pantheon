"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { Work } from "@/app/data/catalog";

interface WorkModalProps {
  work: Work | null;
  isInReadlist: boolean;
  onClose: () => void;
  onToggleReadlist: (workId: string) => void;
}

export default function WorkModal({
  work,
  isInReadlist,
  onClose,
  onToggleReadlist,
}: WorkModalProps) {
  return (
    <Dialog.Root
      open={work !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/72 backdrop-blur-xs" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[calc(100%-32px)] max-w-[700px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border-strong bg-surface-elevated p-7 shadow-[0_28px_72px_rgba(0,0,0,0.68)] focus:outline-none">
          <Dialog.Close
            aria-label="Close modal"
            className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-surface text-secondary transition-colors hover:bg-subtle hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </Dialog.Close>

          {work && (
            <div className="grid grid-cols-1 items-start gap-[26px] sm:grid-cols-[190px_minmax(0,1fr)]">
              <div className="max-w-[190px] overflow-hidden rounded-lg border border-border-strong shadow-[0_14px_32px_rgba(0,0,0,0.52)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.cover}
                  alt={`${work.title} cover`}
                  className="aspect-[2/3] w-full object-cover"
                />
              </div>

              <div>
                <span className="mb-2.5 inline-flex h-[26px] items-center gap-1.5 rounded-full border border-border bg-subtle px-[11px] font-mono text-[11.5px] font-semibold text-foreground">
                  <span className="text-accent" aria-hidden="true">
                    ★
                  </span>
                  <span>{work.rating.toFixed(2)} / 5.0</span>
                </span>

                <Dialog.Title className="font-sans text-[30px] font-black leading-[1.12] tracking-[-0.025em] text-foreground">
                  {work.title}
                </Dialog.Title>
                <Dialog.Description className="mt-1.5 text-[14px] text-muted">
                  {work.author} &middot; {work.year} &middot; {work.pages} pages
                  &middot; {work.genre}
                </Dialog.Description>

                <p className="mt-3.5 mb-[18px] text-[14px] leading-[1.6] text-secondary">
                  {work.synopsis}
                </p>

                <button
                  type="button"
                  onClick={() => onToggleReadlist(work.id)}
                  className={`inline-flex h-9 items-center justify-center rounded-full border px-[18px] text-[13px] font-semibold transition-colors ${
                    isInReadlist
                      ? "border-border-strong bg-subtle text-foreground hover:bg-[#2a2622]"
                      : "border-accent bg-accent text-white hover:border-accent-hover hover:bg-accent-hover"
                  }`}
                >
                  {isInReadlist ? "✓ In your readlist" : "+ Add to readlist"}
                </button>

                <div className="mt-[18px] border-t border-border pt-3.5">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    Canonical Editions ({work.editions.length})
                  </p>
                  <div className="space-y-1.5">
                    {work.editions.map((ed) => (
                      <div
                        key={ed.isbn}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface px-2.5 py-2 text-[12.5px]"
                      >
                        <span className="text-secondary">
                          <strong className="text-foreground">{ed.lang}</strong>{" "}
                          &mdash; {ed.title}
                        </span>
                        <code className="font-mono text-[11.5px] text-muted">
                          {ed.isbn}
                        </code>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
