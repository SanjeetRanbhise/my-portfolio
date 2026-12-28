import { cn } from '../../utils/cn'

interface HeroBackdropSealProps {
  mangekyo?: boolean
  className?: string
}

/**
 * Large layered Mangekyo-inspired geometric mandala + fuinjutsu sealing ring
 * positioned behind the hero portrait frame. Original vector geometry only.
 */
export function HeroBackdropSeal({
  mangekyo = false,
  className,
}: HeroBackdropSealProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative flex items-center justify-center select-none',
        className,
      )}
    >
      {/* Dual-temperature chakra aura */}
      <div
        className="absolute h-[420px] w-[420px] rounded-full blur-3xl transition-all duration-700 sm:h-[470px] sm:w-[470px]"
        style={{
          background: mangekyo
            ? 'radial-gradient(circle, rgba(225,29,72,0.38) 0%, rgba(200,30,43,0.18) 42%, rgba(56,189,248,0.08) 68%, transparent 78%)'
            : 'radial-gradient(circle, rgba(200,30,43,0.28) 0%, rgba(212,161,75,0.08) 38%, rgba(56,189,248,0.12) 64%, transparent 76%)',
        }}
      />

      {/* Outer fuinjutsu sealing compass (slow reverse orbit) */}
      <svg
        viewBox="0 0 480 480"
        fill="none"
        className="animate-emblem-orbit-reverse absolute h-[430px] w-[430px] sm:h-[500px] sm:w-[500px]"
      >
        <circle
          cx="240"
          cy="240"
          r="228"
          stroke={mangekyo ? '#EF4444' : '#D4A14B'}
          strokeOpacity={mangekyo ? '0.32' : '0.24'}
          strokeWidth="1.2"
          strokeDasharray="10 8"
        />
        <circle
          cx="240"
          cy="240"
          r="214"
          stroke="#C81E2B"
          strokeOpacity="0.34"
          strokeWidth="1"
        />
        <circle
          cx="240"
          cy="240"
          r="196"
          stroke="#38BDF8"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="3 9"
        />

        {/* Repeating geometric sealing marks around ring */}
        {Array.from({ length: 36 }).map((_, i) => (
          <line
            key={i}
            x1="240"
            y1="14"
            x2="240"
            y2={i % 3 === 0 ? '30' : '22'}
            stroke={i % 9 === 0 ? '#D4A14B' : '#C81E2B'}
            strokeOpacity={i % 9 === 0 ? '0.68' : '0.32'}
            strokeWidth={i % 3 === 0 ? '2' : '1'}
            transform={`rotate(${i * 10} 240 240)`}
          />
        ))}

        {/* Eight cardinal diamond seal nodes */}
        {Array.from({ length: 8 }).map((_, i) => (
          <rect
            key={i}
            x="236"
            y="38"
            width="8"
            height="8"
            fill={i % 2 === 0 ? '#D4A14B' : '#C81E2B'}
            fillOpacity={i % 2 === 0 ? '0.55' : '0.62'}
            transform={`rotate(${i * 45} 240 240) rotate(45 240 42)`}
          />
        ))}
      </svg>

      {/* Inner large Mangekyo-inspired geometric pattern (forward orbit) */}
      <svg
        viewBox="0 0 420 420"
        fill="none"
        className={cn(
          'absolute h-[350px] w-[350px] transition-opacity duration-500 sm:h-[410px] sm:w-[410px]',
          mangekyo
            ? 'animate-emblem-orbit-fast opacity-90'
            : 'animate-emblem-orbit opacity-62',
        )}
      >
        <defs>
          <radialGradient id="halo-blade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#08080B" stopOpacity="0.2" />
            <stop offset="65%" stopColor="#C81E2B" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#EF4444" stopOpacity="0.62" />
          </radialGradient>
        </defs>

        <circle
          cx="210"
          cy="210"
          r="176"
          stroke="#C81E2B"
          strokeOpacity="0.45"
          strokeWidth="1.6"
        />

        {/* Interlocking 6-arc geometric pinwheel evoking Mangekyo energy */}
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <g key={angle} transform={`rotate(${angle} 210 210)`}>
            <path
              d="M210 210 C150 175 130 95 210 38 C236 92 260 132 280 185 Z"
              fill={angle % 120 === 0 ? 'url(#halo-blade)' : 'none'}
              stroke={angle % 120 === 0 ? '#EF4444' : '#C81E2B'}
              strokeOpacity={angle % 120 === 0 ? '0.58' : '0.28'}
              strokeWidth={angle % 120 === 0 ? '1.6' : '1'}
            />
          </g>
        ))}

        {/* Inner hexagon seal lines */}
        <polygon
          points="210,126 283,168 283,252 210,294 137,252 137,168"
          stroke="#D4A14B"
          strokeOpacity="0.25"
          strokeWidth="1"
          fill="none"
        />
        <circle
          cx="210"
          cy="210"
          r="84"
          stroke="#EF4444"
          strokeOpacity="0.4"
          strokeWidth="1.4"
          strokeDasharray="6 6"
        />
      </svg>
    </div>
  )
}
