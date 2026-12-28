import { cn } from '../../utils/cn'

interface ShinobiInsigniaProps {
  size?: number
  className?: string
}

/**
 * Small original brushed-metal ninja plate insignia inspired by
 * shinobi forehead protectors & geometric wind/spiral motifs.
 */
export function ShinobiInsignia({ size = 20, className }: ShinobiInsigniaProps) {
  return (
    <svg
      width={size * 1.9}
      height={size}
      viewBox="0 0 76 40"
      fill="none"
      aria-hidden="true"
      className={cn('select-none', className)}
    >
      {/* Brushed steel plate */}
      <rect
        x="1"
        y="3"
        width="74"
        height="34"
        rx="4"
        fill="#1A1A22"
        stroke="#4B4B5A"
        strokeWidth="1.5"
      />
      {/* Plate rivets */}
      <circle cx="7" cy="9" r="1.5" fill="#71717A" />
      <circle cx="69" cy="9" r="1.5" fill="#71717A" />
      <circle cx="7" cy="31" r="1.5" fill="#71717A" />
      <circle cx="69" cy="31" r="1.5" fill="#71717A" />

      {/* Subtle crimson slash nod + original spiral-leaf geometric crest */}
      <path
        d="M38 29 C30 29 25 24 25 19 C25 13 31 10 38 11 C45 12 49 16 48 21 C47 25 43 27 39 26 C35 25 33 22 35 19 C36 17 39 17 41 19"
        stroke="#F4F4F5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.88"
      />
      <path
        d="M45 14 L54 11"
        stroke="#F4F4F5"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
      {/* Tiny crimson accent notch */}
      <line x1="22" y1="29" x2="54" y2="11" stroke="#C81E2B" strokeWidth="1.1" strokeOpacity="0.65" />
    </svg>
  )
}
