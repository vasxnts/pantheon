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
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/72 backdrop-blur-xs" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-32px)] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border-strong bg-surface-elevated p-7 shadow-[0_28px_72px_rgba(0,0,0,0.68)] focus:outline-none">
          <Dialog.Close
            aria-label="Close modal"
            className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-surface text-secondary transition-colors hover:bg-subtle hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </Dialog.Close>

          <div className="mb-5 text-center">
            <PantheonLogo size={46} className="mx-auto mb-3.5" />
            <Dialog.Title className="font-sans text-[24px] font-black tracking-[-0.02em] text-foreground">
              {isSignup
                ? "Create your Pantheon account"
                : "Sign in to Pantheon"}
            </Dialog.Title>
            <Dialog.Description className="mt-1.5 text-[13px] text-muted">
              {isSignup
                ? "Track canonical works, localized editions, and personal ratings."
                : "Keep your readlist, canonical ratings, and edition notes in sync."}
            </Dialog.Description>
          </div>

          <form
            className="flex flex-col gap-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              if (mode) onSubmit(mode);
            }}
          >
            <label className="flex flex-col gap-1.5 text-[12.5px] font-semibold text-secondary">
              <span>Email</span>
              <input
                type="email"
                required
                placeholder="reader@pantheon.archive"
                className="h-10 rounded-lg border border-border-strong bg-surface px-3 text-[13.5px] font-normal text-foreground placeholder:text-muted transition-shadow focus:border-accent focus:ring-3 focus:ring-accent/20 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[12.5px] font-semibold text-secondary">
              <span>Password</span>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="h-10 rounded-lg border border-border-strong bg-surface px-3 text-[13.5px] font-normal text-foreground placeholder:text-muted transition-shadow focus:border-accent focus:ring-3 focus:ring-accent/20 focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="mt-1 inline-flex h-10 w-full items-center justify-center rounded-full border border-accent bg-accent text-[13px] font-semibold text-white transition-colors hover:border-accent-hover hover:bg-accent-hover"
            >
              {isSignup ? "Create account" : "Log in"}
            </button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
