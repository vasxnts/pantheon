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
    <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-3">
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2
          id={id}
          className="text-[20px] font-black leading-tight tracking-tight text-[#F0F4F8]"
        >
          {title}
        </h2>
        {meta && (
          <span className="font-mono text-[11.5px] text-[#7F8D9E] tabular-nums">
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
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] bg-[#0E1217] text-[#F0F4F8] transition-colors hover:border-[#57C5B6]/40 hover:bg-[#141920] disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={nextDisabled}
            aria-label={nextLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] bg-[#0E1217] text-[#F0F4F8] transition-colors hover:border-[#57C5B6]/40 hover:bg-[#141920] disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
