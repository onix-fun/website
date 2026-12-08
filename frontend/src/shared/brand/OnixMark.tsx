import type { CSSProperties } from 'react'

export interface OnixMarkProps {
  className?: string
  style?: CSSProperties
}

export function OnixMark({ className, style }: OnixMarkProps) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="47 42 72 82"
      fill="none"
      role="img"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#onix-mark-shadow)">
        <path
          d="M98.2363 57.9556L71.4503 44L69.0785 46.8889C59.9522 58.0222 62.9299 72.6556 75.4076 80.9889L58.3152 72.0889C48.467 84.1 52.695 100.189 67.7637 108.044L94.5497 122C103.676 110.867 100.698 96.2333 88.2206 87.9L105.313 96.8L107.685 93.9111C117.533 81.9 113.305 65.8111 98.2363 57.9556Z"
          fill="var(--color-accent-soft)"
        />
        <path
          d="M98.2363 57.9556L71.4503 44L69.0785 46.8889C59.9522 58.0222 62.9299 72.6556 75.4076 80.9889L58.3152 72.0889C48.467 84.1 52.695 100.189 67.7637 108.044L94.5497 122C103.676 110.867 100.698 96.2333 88.2206 87.9L105.313 96.8L107.685 93.9111C117.533 81.9 113.305 65.8111 98.2363 57.9556Z"
          stroke="url(#onix-mark-stroke)"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="bevel"
        />
      </g>
      <defs>
        <linearGradient id="onix-mark-stroke" x1="47.25" y1="83" x2="118.75" y2="83" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-accent)" />
          <stop offset="1" stopColor="var(--color-accent-soft)" />
        </linearGradient>
        <filter id="onix-mark-shadow" x="0" y="0" width="166" height="166" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feDropShadow dx="-12" dy="14" stdDeviation="10" floodColor="var(--color-ink)" floodOpacity="0.16" />
        </filter>
      </defs>
    </svg>
  )
}
