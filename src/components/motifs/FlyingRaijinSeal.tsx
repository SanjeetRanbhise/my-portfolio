import { cn } from '../../utils/cn'

interface FlyingRaijinSealProps {
  size?: number
  className?: string
  accent?: 'gold' | 'blue' | 'crimson'
}

/**
 * Original Minato / Flying Raijin-inspired geometric three-prong kunai &
 * sealing-circle emblem. Zero copyrighted assets.
 */
export function FlyingRaijinSeal({
  size = 24,
  className,
  accent = 'gold',
}: FlyingRaijinSealProps) {
  const stroke =
    accent === 'blue' ? '#38BDF8' : accent === 'crimson' ? '#EF4444' : '#D4A14B'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('select-none', className)}
    >
      {/* Subtle circular seal frame */}
      <circle
        cx="32"
        cy="32"
        r="27"
        stroke={stroke}
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <circle
        cx="32"
        cy="32"
        r="21"
        stroke={stroke}
        strokeOpacity="0.55"
        strokeWidth="1"
      />

      {/* Three-prong geometric blade silhouette (Flying Raijin homage) */}
      <path
        d="M32 6 L37 25 L48 19 L40 31 L36 46 L32 51 L28 46 L24 31 L16 19 L27 25 Z"
        fill={stroke}
        fillOpacity="0.18"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Central ridge & handle ring */}
      <line x1="32" y1="11" x2="32" y2="47" stroke={stroke} strokeWidth="1.3" strokeOpacity="0.85" />
      <circle cx="32" cy="54" r="3.4" stroke={stroke} strokeWidth="1.5" fill="#08080B" />
    </svg>
  )
}
