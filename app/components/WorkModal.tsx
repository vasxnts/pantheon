"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Check, Plus, X } from "lucide-react";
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
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[calc(100%-32px)] max-w-[700px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-white/12 bg-[#16181C] p-7 focus:outline-none">
          <Dialog.Close
            aria-label="Close modal"
            className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-[#1D2026] text-[#C8CBD2] transition-colors hover:border-white/25 hover:text-[#F3F1EC]"
          >
            <X className="h-4 w-4" />
          </Dialog.Close>

          {work && (
            <div className="grid grid-cols-1 items-start gap-7 sm:grid-cols-[184px_minmax(0,1fr)]">
              <div className="max-w-[184px] overflow-hidden rounded-[3px] bg-[#1D2026] ring-1 ring-inset ring-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.cover}
                  alt={`${work.title} cover`}
                  className="aspect-[2/3] w-full object-cover"
                />
              </div>

              <div>
                <p className="eyebrow mb-2 flex items-center gap-2 tabular-nums">
                  <span className="text-[#C87D55]">
                    ★ {work.rating.toFixed(2)} / 5.0
                  </span>
                  <span className="text-white/25" aria-hidden="true">
                    &middot;
                  </span>
                  <span>{work.genre}</span>
                </p>

                <Dialog.Title className="text-2xl font-black leading-tight tracking-tight text-[#F3F1EC] sm:text-3xl">
                  {work.title}
                </Dialog.Title>
                <Dialog.Description className="mt-1.5 text-[13.5px] text-[#8E929B] tabular-nums">
                  {work.author} &middot; {work.year} &middot; {work.pages} pp.
                </Dialog.Description>

                <p className="mt-4 mb-5 text-[14px] leading-[1.62] text-[#C8CBD2]">
                  {work.synopsis}
                </p>

                <button
                  type="button"
                  onClick={() => onToggleReadlist(work.id)}
                  className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-md border px-4 text-[13px] font-bold transition-colors ${
                    isInReadlist
                      ? "border-white/15 bg-[#262A32] text-[#ECE6D8] hover:bg-[#2F343E]"
                      : "border-[#ECE6D8] bg-[#ECE6D8] text-[#0F1012] hover:bg-[#F5F1E8]"
                  }`}
                >
                  {isInReadlist ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#C87D55]"
                        aria-hidden="true"
                      />
                      <span>In Readlist</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to Readlist</span>
                    </>
                  )}
                </button>

                <div className="mt-6 border-t border-white/[0.08] pt-4">
                  <p className="eyebrow mb-3 tabular-nums">
                    Canonical Editions ({work.editions.length})
                  </p>
                  <div className="divide-y divide-white/[0.06]">
                    {work.editions.map((ed) => (
                      <div
                        key={ed.isbn}
                        className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-[12.5px]"
                      >
                        <span className="text-[#C8CBD2]">
                          <strong className="text-[#F3F1EC]">{ed.lang}</strong>{" "}
                          &mdash; {ed.title}
                        </span>
                        <code className="font-mono text-[11.5px] text-[#8E929B] tabular-nums">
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
