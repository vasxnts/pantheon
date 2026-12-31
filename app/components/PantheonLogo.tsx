import { useId } from "react";

interface PantheonLogoProps {
  size?: number;
  className?: string;
}

export default function PantheonLogo({
  size = 38,
  className = "",
}: PantheonLogoProps) {
  const uid = useId().replace(/:/g, "");
  const goldId = `pantheon-gold-${uid}`;
  const ivoryId = `pantheon-ivory-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="15 22 70 66"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={`shrink-0 overflow-visible ${className}`}
    >
      <defs>
        <linearGradient
          id={goldId}
          x1="16"
          y1="25"
          x2="84"
          y2="86"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f6d887" />
          <stop offset="52%" stopColor="#e5b34c" />
          <stop offset="100%" stopColor="#c68a24" />
        </linearGradient>
        <linearGradient
          id={ivoryId}
          x1="22"
          y1="20"
          x2="78"
          y2="78"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#fbf7f0" />
          <stop offset="100%" stopColor="#dfd6c7" />
        </linearGradient>
      </defs>

      {/* Classical dome rising behind pediment */}
      <path d="M31.8 33.4A18.2 18.2 0 0 1 68.2 33.4Z" fill={`url(#${ivoryId})`} />

      {/* Golden pediment roof frame */}
      <path
        d="M50 25.2L80.2 38.4V41.4H19.8V38.4L50 25.2ZM50 29.8L30.4 38.4H69.6L50 29.8Z"
        fill={`url(#${goldId})`}
        fillRule="evenodd"
      />

      {/* Entablature beam */}
      <rect
        x="22.4"
        y="42.5"
        width="55.2"
        height="4"
        rx="0.6"
        fill={`url(#${ivoryId})`}
      />

      {/* Four vertical book-spine columns */}
      <path d="M25.6 47.6H34.4V74.4L25.6 75.5Z" fill={`url(#${ivoryId})`} />
      <path d="M38.4 47.6H47.2V73.7L38.4 72.7Z" fill={`url(#${ivoryId})`} />
      <path d="M52.8 47.6H61.6V72.7L52.8 73.7Z" fill={`url(#${ivoryId})`} />
      <path d="M65.6 47.6H74.4V75.5L65.6 74.4Z" fill={`url(#${ivoryId})`} />

      {/* Engraved spine bands */}
      <g fill="#12100e" opacity="0.62">
        <rect x="27.2" y="51.3" width="5.6" height="1.15" rx="0.3" />
        <rect x="27.2" y="53.6" width="5.6" height="1.15" rx="0.3" />
        <rect x="27.2" y="67.2" width="5.6" height="1.15" rx="0.3" />
        <rect x="27.2" y="69.5" width="5.6" height="1.15" rx="0.3" />

        <rect x="40" y="51.3" width="5.6" height="1.15" rx="0.3" />
        <rect x="40" y="53.6" width="5.6" height="1.15" rx="0.3" />
        <rect x="40" y="67.2" width="5.6" height="1.15" rx="0.3" />
        <rect x="40" y="69.5" width="5.6" height="1.15" rx="0.3" />

        <rect x="54.4" y="51.3" width="5.6" height="1.15" rx="0.3" />
        <rect x="54.4" y="53.6" width="5.6" height="1.15" rx="0.3" />
        <rect x="54.4" y="67.2" width="5.6" height="1.15" rx="0.3" />
        <rect x="54.4" y="69.5" width="5.6" height="1.15" rx="0.3" />

        <rect x="67.2" y="51.3" width="5.6" height="1.15" rx="0.3" />
        <rect x="67.2" y="53.6" width="5.6" height="1.15" rx="0.3" />
        <rect x="67.2" y="67.2" width="5.6" height="1.15" rx="0.3" />
        <rect x="67.2" y="69.5" width="5.6" height="1.15" rx="0.3" />
      </g>

      {/* Open golden book pages */}
      <path
        d="M18.6 79.6L21.1 76.2H31.8C36.6 74.1 44.3 73.9 48.2 76.6L50 77.9L51.8 76.6C55.7 73.9 63.4 74.1 68.2 76.2H78.9L81.4 79.6H53.8C52 79.6 50.8 80.5 50 81.3C49.2 80.5 48 79.6 46.2 79.6H18.6Z"
        fill={`url(#${goldId})`}
      />

      {/* Hardcover base & center spine cradle */}
      <path
        d="M16.5 81.2H45.2L47.3 83.2H52.7L54.8 81.2H83.5V84.1H55.5L53.6 86.1H46.4L44.5 84.1H16.5V81.2Z"
        fill={`url(#${goldId})`}
      />
    </svg>
  );
}
