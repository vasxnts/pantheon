import { ChevronLeft, ChevronRight } from "lucide-react";

interface SectionHeaderProps {
  id: string;
  title: string;
  meta?: string;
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
  meta,
  onPrev,
  onNext,
  prevDisabled = false,
  nextDisabled = false,
  prevLabel = "Previous",
  nextLabel = "Next",
}: SectionHeaderProps) {
  const hasControls = Boolean(onPrev && onNext);

  return (
    <div className="mb-7 flex items-baseline justify-between gap-4 border-t border-[#121211]/15 pt-5">
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2
          id={id}
          className="text-[22px] font-black leading-tight tracking-[-0.025em] text-[#121211]"
        >
          {title}
        </h2>
        {meta && (
          <span className="text-[13px] text-[#635E55] tabular-nums">
            {meta}
          </span>
        )}
      </div>

      {hasControls && (
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onPrev}
            disabled={prevDisabled}
            aria-label={prevLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#121211]/25 bg-transparent text-[#121211] transition-colors hover:border-[#121211] hover:bg-[#EAE4D6] disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={nextDisabled}
            aria-label={nextLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#121211]/25 bg-transparent text-[#121211] transition-colors hover:border-[#121211] hover:bg-[#EAE4D6] disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
