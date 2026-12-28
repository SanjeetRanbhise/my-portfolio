import { cn } from '../../utils/cn'

interface KonohaLeafCrestProps {
  size?: number
  className?: string
}

/**
 * Original SVG emblem inspired by the Hidden Leaf Village spiral-leaf crest
 * set inside a metallic shinobi headband-style plate.
 */
export function KonohaLeafCrest({ size = 40, className }: KonohaLeafCrestProps) {
  return (
    <svg
      width={size * 1.48}
      height={size}
      viewBox="0 0 96 64"
      fill="none"
      aria-hidden="true"
      className={cn('select-none', className)}
    >
      <defs>
        <linearGradient id="plate-steel" x1="0" y1="0" x2="96" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B3E4B" />
          <stop offset="45%" stopColor="#1E2028" />
          <stop offset="100%" stopColor="#111218" />
        </linearGradient>
      </defs>

      {/* Metallic shinobi forehead-protector plate */}
      <rect
        x="2"
        y="4"
        width="92"
        height="56"
        rx="10"
        fill="url(#plate-steel)"
        stroke="#64748B"
        strokeOpacity="0.65"
        strokeWidth="2"
      />
      <rect
        x="6"
        y="8"
        width="84"
        height="48"
        rx="7"
        stroke="#F8FAFC"
        strokeOpacity="0.09"
        strokeWidth="1"
      />

      {/* Classic 6 corner rivets */}
      {[
        [12, 16],
        [12, 32],
        [12, 48],
        [84, 16],
        [84, 32],
        [84, 48],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="2.1" fill="#94A3B8" stroke="#0F172A" strokeWidth="0.8" />
      ))}

      {/* Recognizable original leaf-spiral crest */}
      <g transform="translate(48 33)">
        {/* Spiral body */}
        <path
          d="M -2 -1 C -2 -4 2 -5 4 -2 C 6 2 2 7 -3 6 C -9 5 -12 -1 -9 -7 C -6 -13 3 -15 10 -10 C 17 -5 18 6 12 13 C 6 19 -5 20 -13 15"
          stroke="#F8FAFC"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Iconic pointed leaf tail extending upper-right */}
        <path
          d="M 10 -10 L 20 -17 L 16 -4"
          stroke="#F8FAFC"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bottom-left leaf base triangle */}
        <path
          d="M -13 15 L -21 15 L -16 6"
          stroke="#F8FAFC"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}
