import { ChevronLeft, ChevronRight } from "lucide-react";

interface SectionHeaderProps {
  id: string;
  title: string;
  meta?: string;
  showChevron?: boolean;
  href?: string;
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
  showChevron = false,
  href,
  onPrev,
  onNext,
  prevDisabled = false,
  nextDisabled = false,
  prevLabel = "Previous",
  nextLabel = "Next",
}: SectionHeaderProps) {
  const hasControls = Boolean(onPrev && onNext);

  return (
    <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          className="h-5 w-[3px] shrink-0 bg-[#D4A853]"
          aria-hidden="true"
        />
        <h2
          id={id}
          className="truncate text-[20px] font-black leading-tight tracking-tight text-[#F3F1EC]"
        >
          {href ? (
            <a
              href={href}
              className="inline-flex items-center gap-1 transition-colors hover:text-[#D4A853]"
            >
              <span>{title}</span>
              {showChevron && (
                <ChevronRight className="h-4 w-4 text-[#8E929B]" aria-hidden="true" />
              )}
            </a>
          ) : (
            <span className="inline-flex items-center gap-1">
              <span>{title}</span>
              {showChevron && (
                <ChevronRight className="h-4 w-4 text-[#8E929B]" aria-hidden="true" />
              )}
            </span>
          )}
        </h2>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {meta && (
          <span className="hidden text-[12px] font-bold tracking-[0.04em] text-[#8E929B] tabular-nums sm:inline">
            {meta}
          </span>
        )}
        {hasControls && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onPrev}
              disabled={prevDisabled}
              aria-label={prevLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] bg-[#13151A] text-[#F3F1EC] transition-colors hover:border-white/25 hover:bg-[#191C22] disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={nextDisabled}
              aria-label={nextLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.1] bg-[#13151A] text-[#F3F1EC] transition-colors hover:border-white/25 hover:bg-[#191C22] disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
