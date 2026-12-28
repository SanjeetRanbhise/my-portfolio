import { cn } from '../../utils/cn'

interface AkatsukiCloudProps {
  className?: string
  width?: number
  flip?: boolean
  opacity?: number
}

/**
 * Original SVG cloud graphic inspired by the iconic Akatsuki red cloud motif:
 * bold crimson silhouette with crisp white inner edge & dark outer outline.
 */
export function AkatsukiCloud({
  className,
  width = 240,
  flip = false,
  opacity = 0.85,
}: AkatsukiCloudProps) {
  return (
    <svg
      width={width}
      height={Math.round(width * 0.48)}
      viewBox="0 0 280 134"
      fill="none"
      aria-hidden="true"
      className={cn('select-none', className)}
      style={{
        opacity,
        transform: flip ? 'scaleX(-1)' : undefined,
      }}
    >
      {/* Thick outer dark silhouette — sleek sweeping Akatsuki proportions */}
      <path
        d="M36 96 C12 96 6 70 28 58 C32 36 58 26 78 36 C94 12 142 10 162 34 C188 22 222 34 224 58 C252 58 268 76 254 96 C244 108 224 108 206 102 C188 112 152 110 132 102 C108 112 64 114 36 96 Z"
        fill="#0B060A"
        stroke="#0B060A"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      {/* Crimson fill with crisp white inner contour */}
      <path
        d="M39 93 C18 93 13 71 33 60 C36 40 60 31 79 40 C95 18 140 16 159 38 C184 27 217 38 219 61 C245 61 259 77 248 93 C239 104 221 104 205 98 C187 107 152 106 132 98 C108 107 65 109 39 93 Z"
        fill="#D9142B"
        stroke="#F8FAFC"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Sleek classic inner swirls */}
      <path
        d="M66 72 C74 56 96 54 102 68 C106 76 96 86 84 82"
        stroke="#F8FAFC"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M162 62 C174 48 198 52 200 68 C202 78 190 86 178 82"
        stroke="#F8FAFC"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M118 84 C126 92 144 92 154 84"
        stroke="#F8FAFC"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}
