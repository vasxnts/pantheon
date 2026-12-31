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
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[calc(100%-32px)] max-w-[700px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[4px] border border-white/[0.14] bg-[#111317] p-7 text-[#F4F4F2] focus:outline-none">
          <Dialog.Close
            aria-label="Close modal"
            className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-white/[0.12] bg-[#16191F] text-[#C8CCD4] transition-colors hover:border-white/30 hover:text-[#F4F4F2]"
          >
            <X className="h-4 w-4" />
          </Dialog.Close>

          {work && (
            <div className="grid grid-cols-1 items-start gap-7 sm:grid-cols-[180px_minmax(0,1fr)]">
              <div className="max-w-[180px] overflow-hidden rounded-[2px] bg-[#16191F] ring-1 ring-white/15">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.cover}
                  alt={`${work.title} cover`}
                  className="aspect-[2/3] w-full object-cover"
                />
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 text-[12px] text-[#8B909A] tabular-nums">
                  <span className="font-bold text-[#F4F4F2]">
                    {work.rating.toFixed(2)} / 5.00
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{work.genre}</span>
                </p>

                <Dialog.Title className="text-2xl font-black leading-tight tracking-tight text-[#F4F4F2] sm:text-3xl">
                  {work.title}
                </Dialog.Title>
                <Dialog.Description className="mt-1.5 text-[13px] text-[#8B909A] tabular-nums">
                  {work.author} &middot; {work.year} &middot; {work.pages} pages
                </Dialog.Description>

                <p className="mt-4 mb-5 text-[13.5px] leading-[1.6] text-[#C8CCD4]">
                  {work.synopsis}
                </p>

                <button
                  type="button"
                  onClick={() => onToggleReadlist(work.id)}
                  className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-[4px] border px-4 text-[13px] font-bold transition-colors ${
                    isInReadlist
                      ? "border-white/25 bg-[#16191F] text-[#F4F4F2]"
                      : "border-[#F4F4F2] bg-[#F4F4F2] text-[#0B0C0E] hover:bg-white"
                  }`}
                >
                  {isInReadlist ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                      <span>In readlist</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to readlist</span>
                    </>
                  )}
                </button>

                <div className="mt-6 border-t border-white/[0.08] pt-4">
                  <p className="mb-2 text-[12px] font-bold text-[#F4F4F2] tabular-nums">
                    Canonical editions ({work.editionCount} total)
                  </p>
                  <div className="divide-y divide-white/[0.06]">
                    {work.editions.map((ed) => (
                      <div
                        key={ed.isbn}
                        className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-[12.5px]"
                      >
                        <span className="text-[#C8CCD4]">
                          <strong className="text-[#F4F4F2]">{ed.lang}</strong>{" "}
                          &mdash; {ed.title}
                        </span>
                        <code className="font-mono text-[11px] text-[#8B909A] tabular-nums">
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
