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
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#121211]/55 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[calc(100%-32px)] max-w-[720px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[2px] border border-[#121211] bg-[#F3EFE6] p-7 text-[#121211] focus:outline-none">
          <Dialog.Close
            aria-label="Close modal"
            className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#121211]/25 bg-transparent text-[#121211] transition-colors hover:border-[#121211] hover:bg-[#EAE4D6]"
          >
            <X className="h-4 w-4" />
          </Dialog.Close>

          {work && (
            <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-[190px_minmax(0,1fr)]">
              <div className="book-spine artifact-book-shadow relative max-w-[190px] overflow-hidden rounded-[2px] bg-[#EAE4D6]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.cover}
                  alt={`${work.title} cover`}
                  className="aspect-[2/3] w-full object-cover"
                />
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 text-[12.5px] text-[#635E55] tabular-nums">
                  <span className="font-bold text-[#B83227]">
                    {work.rating.toFixed(2)} / 5.00
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{work.genre}</span>
                </p>

                <Dialog.Title className="text-3xl font-black leading-[1.05] tracking-[-0.03em] text-[#121211]">
                  {work.title}
                </Dialog.Title>
                <Dialog.Description className="mt-1.5 text-[13.5px] text-[#635E55] tabular-nums">
                  {work.author} &middot; {work.year} &middot; {work.pages} pages
                </Dialog.Description>

                <p className="mt-4 mb-5 text-[14px] leading-[1.62] text-[#121211]/85">
                  {work.synopsis}
                </p>

                <button
                  type="button"
                  onClick={() => onToggleReadlist(work.id)}
                  className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-[2px] border px-4 text-[13px] font-bold transition-colors ${
                    isInReadlist
                      ? "border-[#B83227] bg-[#EAE4D6] text-[#121211]"
                      : "border-[#121211] bg-[#121211] text-[#F3EFE6] hover:border-[#B83227] hover:bg-[#B83227]"
                  }`}
                >
                  {isInReadlist ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#B83227]"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>In readlist</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to readlist</span>
                    </>
                  )}
                </button>

                <div className="mt-6 border-t border-[#121211]/15 pt-4">
                  <p className="mb-2 text-[12.5px] font-bold text-[#121211] tabular-nums">
                    Canonical editions ({work.editions.length})
                  </p>
                  <div className="divide-y divide-[#121211]/12">
                    {work.editions.map((ed) => (
                      <div
                        key={ed.isbn}
                        className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-[12.5px]"
                      >
                        <span className="text-[#121211]">
                          <strong className="font-bold">{ed.lang}</strong>{" "}
                          &mdash; {ed.title}
                        </span>
                        <code className="font-mono text-[11.5px] text-[#635E55] tabular-nums">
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
