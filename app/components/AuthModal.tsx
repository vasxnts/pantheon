"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import PantheonLogo from "./PantheonLogo";

interface AuthModalProps {
  mode: "login" | "signup" | null;
  onClose: () => void;
  onSubmit: (mode: "login" | "signup") => void;
}

export default function AuthModal({ mode, onClose, onSubmit }: AuthModalProps) {
  const isSignup = mode === "signup";
  return (
    <Dialog.Root
      open={mode !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#121211]/55 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-32px)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-[2px] border border-[#121211] bg-[#F3EFE6] p-7 text-[#121211] focus:outline-none">
          <Dialog.Close
            aria-label="Close modal"
            className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#121211]/25 bg-transparent text-[#121211] transition-colors hover:border-[#121211] hover:bg-[#EAE4D6]"
          >
            <X className="h-4 w-4" />
          </Dialog.Close>

          <div className="mb-5 text-center">
            <PantheonLogo size={34} className="mx-auto mb-3" />
            <Dialog.Title className="text-xl font-black tracking-[-0.02em] text-[#121211]">
              {isSignup
                ? "Create your Pantheon account"
                : "Sign in to Pantheon"}
            </Dialog.Title>
            <Dialog.Description className="mt-1.5 text-[13px] text-[#635E55]">
              {isSignup
                ? "Track canonical works, localized editions, and personal ratings."
                : "Restore your readlist, canonical ratings, and edition notes."}
            </Dialog.Description>
          </div>

          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (mode) onSubmit(mode);
            }}
          >
            <label className="flex flex-col gap-1.5 text-[12.5px] font-bold text-[#121211]">
              <span>Email</span>
              <input
                type="email"
                required
                placeholder="reader@pantheon.archive"
                className="h-10 rounded-[2px] border border-[#121211]/25 bg-[#EAE4D6]/60 px-3 text-[13.5px] font-normal text-[#121211] placeholder:text-[#635E55] transition-colors focus:border-[#121211] focus:bg-[#F3EFE6] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[12.5px] font-bold text-[#121211]">
              <span>Password</span>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="h-10 rounded-[2px] border border-[#121211]/25 bg-[#EAE4D6]/60 px-3 text-[13.5px] font-normal text-[#121211] placeholder:text-[#635E55] transition-colors focus:border-[#121211] focus:bg-[#F3EFE6] focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="mt-1 inline-flex h-10 w-full items-center justify-center rounded-[2px] bg-[#121211] text-[13.5px] font-bold text-[#F3EFE6] transition-colors hover:bg-[#B83227]"
            >
              {isSignup ? "Create account" : "Sign in"}
            </button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
