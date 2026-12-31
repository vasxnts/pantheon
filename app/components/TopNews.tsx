import { TOP_NEWS } from "@/app/data/catalog";

export default function TopNews() {
  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="mt-10 mb-5"
    >
      <div className="mb-[18px] flex items-baseline justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span
            className="h-[22px] w-[3.5px] shrink-0 rounded-[2px] bg-accent"
            aria-hidden="true"
          />
          <h2
            id="news-heading"
            className="font-sans text-[26px] font-black leading-[1.15] tracking-[-0.025em] text-foreground"
          >
            Top news
          </h2>
        </div>
        <span className="text-[12px] whitespace-nowrap text-muted">
          Literary wire
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {TOP_NEWS.map((item) => (
          <article
            key={item.id}
            className="flex flex-col rounded-xl border border-border bg-surface px-6 pt-[22px] pb-5 shadow-[0_6px_18px_rgba(0,0,0,0.22)] transition-all hover:border-border-strong hover:bg-surface-elevated hover:shadow-[0_12px_28px_rgba(0,0,0,0.38)]"
          >
            <p className="mb-2 text-[11.5px] font-semibold text-[#e05272]">
              {item.category}
            </p>
            <h3 className="mb-[9px] text-[17px] font-bold leading-[1.3] tracking-[-0.01em] text-foreground">
              {item.title}
            </h3>
            <p className="mb-4 flex-1 text-[13px] leading-[1.5] text-muted">
              {item.excerpt}
            </p>
            <p className="text-[11.5px] text-muted">{item.source}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
