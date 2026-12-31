import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface SectionHeaderProps {
  id: string;
  title: string;
  label?: string;
  actionLabel?: string;
  actionHref?: string;
  onPrev?: () => void;
  onNext?: () => void;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  prevLabel?: string;
  nextLabel?: string;
}

export default function SectionHeader({
  id,
  title,
  label,
  actionLabel,
  actionHref,
  onPrev,
  onNext,
  prevDisabled = false,
  nextDisabled = false,
  prevLabel = "Previous",
  nextLabel = "Next",
}: SectionHeaderProps) {
  const hasControls = Boolean(onPrev && onNext);

  return (
    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4 border-t border-white/[0.08] pt-5">
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2
          id={id}
          className="text-xl font-black leading-tight tracking-tight text-[#F3F1EC]"
        >
          {title}
        </h2>
        {label && (
          <span className="eyebrow tabular-nums">{label}</span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-4">
        {actionLabel && actionHref && (
          <a
            href={actionHref}
            className="inline-flex items-center gap-1.5 text-[12px] font-bold tracking-[0.02em] text-[#8E929B] transition-colors hover:text-[#ECE6D8]"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
        {hasControls && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              disabled={prevDisabled}
              aria-label={prevLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] bg-[#16181C] text-[#ECE6D8] transition-colors hover:border-white/25 hover:bg-[#1D2026] disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={nextDisabled}
              aria-label={nextLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] bg-[#16181C] text-[#ECE6D8] transition-colors hover:border-white/25 hover:bg-[#1D2026] disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
