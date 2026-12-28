import { cn } from '../../utils/cn'

interface FlyingRaijinKunaiProps {
  className?: string
  size?: number
}

/**
 * Recognizable original Minato / Flying Raijin-inspired three-pronged kunai
 * with crimson-white handle wrap and glowing blue-gold chakra energy trail.
 */
export function FlyingRaijinKunai({
  className,
  size = 180,
}: FlyingRaijinKunaiProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.42)}
      viewBox="0 0 340 140"
      fill="none"
      aria-hidden="true"
      className={cn('select-none', className)}
    >
      <defs>
        <linearGradient id="kunai-blade" x1="120" y1="30" x2="320" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="48%" stopColor="#64748B" />
          <stop offset="72%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="raijin-trail" x1="0" y1="70" x2="290" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
          <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.65" />
          <stop offset="78%" stopColor="#F0B429" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Blue-gold Flying Raijin teleportation streak behind kunai */}
      <path d="M8 70 L285 70" stroke="url(#raijin-trail)" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 58 L250 66" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M55 83 L242 75" stroke="#F0B429" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />

      {/* Handle ring pommel */}
      <circle cx="96" cy="70" r="12" stroke="#F0B429" strokeWidth="3.5" fill="#0B060A" />
      <circle cx="96" cy="70" r="16" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 4" />

      {/* Wrapped shinobi handle with subtle gold bands */}
      <rect x="108" y="62" width="66" height="16" rx="4" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" />
      {[118, 130, 142, 154, 166].map((x) => (
        <line key={x} x1={x} y1="62" x2={x - 6} y2="78" stroke="#1E293B" strokeWidth="2.5" />
      ))}
      <rect x="171" y="59" width="12" height="22" rx="2" fill="#F0B429" stroke="#0F172A" strokeWidth="1.5" />

      {/* Iconic three-pronged Flying Raijin blade silhouette */}
      <path
        d="M183 62 L212 34 L228 54 L268 48 L322 70 L268 92 L228 86 L212 106 L183 78 Z"
        fill="url(#kunai-blade)"
        stroke="#0F172A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Crisp center bevel + glowing golden edge highlight */}
      <line x1="184" y1="70" x2="318" y2="70" stroke="#F8FAFC" strokeOpacity="0.7" strokeWidth="1.6" />
      <path
        d="M214 38 L226 54 M214 102 L226 86 M270 50 L318 70 L270 90"
        stroke="#FDE047"
        strokeOpacity="0.75"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}
