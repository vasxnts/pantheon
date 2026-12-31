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
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs" />
        <Dialog.Content className="telemetry-panel fixed top-1/2 left-1/2 z-50 w-[calc(100%-32px)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-lg p-7 text-[#F0F4F8] focus:outline-none">
          <Dialog.Close
            aria-label="Close modal"
            className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] bg-[#0E1217] text-[#B9C4D0] transition-colors hover:border-white/25 hover:text-[#F0F4F8]"
          >
            <X className="h-4 w-4" />
          </Dialog.Close>

          <div className="mb-5 text-center">
            <PantheonLogo size={36} className="mx-auto mb-3" />
            <Dialog.Title className="text-xl font-black tracking-tight text-[#F0F4F8]">
              {isSignup
                ? "Create your Pantheon account"
                : "Sign in to Pantheon"}
            </Dialog.Title>
            <Dialog.Description className="mt-1.5 text-[13px] text-[#7F8D9E]">
              {isSignup
                ? "Track canonical works, localized editions, and personal ratings."
                : "Restore your readlist, canonical ratings, and edition notes."}
            </Dialog.Description>
          </div>

          <form
            className="flex flex-col gap-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              if (mode) onSubmit(mode);
            }}
          >
            <label className="flex flex-col gap-1.5 text-[12px] font-bold text-[#B9C4D0]">
              <span>Email</span>
              <input
                type="email"
                required
                placeholder="reader@pantheon.archive"
                className="h-10 rounded-md border border-white/[0.1] bg-[#07090C] px-3 text-[13px] font-normal text-[#F0F4F8] placeholder:text-[#7F8D9E] transition-colors focus:border-[#57C5B6]/60 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[12px] font-bold text-[#B9C4D0]">
              <span>Password</span>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="h-10 rounded-md border border-white/[0.1] bg-[#07090C] px-3 text-[13px] font-normal text-[#F0F4F8] placeholder:text-[#7F8D9E] transition-colors focus:border-[#57C5B6]/60 focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="mt-1 inline-flex h-10 w-full items-center justify-center rounded-md bg-[#EBF1F7] text-[13px] font-bold text-[#07090C] transition-colors hover:bg-white"
            >
              {isSignup ? "Create account" : "Log in"}
            </button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
