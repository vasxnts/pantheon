interface PantheonLogoProps {
  size?: number;
  className?: string;
}

export default function PantheonLogo({
  size = 38,
  className = "",
}: PantheonLogoProps) {
  const iconSize = Math.round(size * 0.84);
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[7px] border border-white/12 bg-[#06070a] shadow-[0_1px_4px_rgba(0,0,0,0.45)] ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/pantheon-logo.svg"
        alt=""
        width={iconSize}
        height={iconSize}
        className="object-contain"
      />
    </span>
  );
}
