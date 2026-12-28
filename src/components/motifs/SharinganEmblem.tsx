import { useId } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { cn } from '../../utils/cn'

interface SharinganEmblemProps {
  size?: number
  className?: string
  mangekyo?: boolean
  animateOrbit?: boolean
  glow?: boolean
  strokeOpacity?: number
}

/**
 * Prominent, highly detailed original SVG Sharingan & Mangekyo-inspired iris.
 * Built with radial blood-crimson gradients, organic radial iris striations,
 * three iconic curved black tomoe, specular anime highlights, and a dramatic
 * 3-blade pinwheel Mangekyo mode. Zero copyrighted artwork.
 */
export function SharinganEmblem({
  size = 44,
  className,
  mangekyo = false,
  animateOrbit = false,
  glow = true,
  strokeOpacity = 1,
}: SharinganEmblemProps) {
  const uid = useId().replace(/:/g, '')
  const irisId = `iris-${uid}`
  const glintId = `glint-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={cn(
        'select-none',
        glow && 'animate-sharingan-breathe',
        animateOrbit &&
          (mangekyo ? 'animate-sharingan-spin-fast' : 'animate-sharingan-spin'),
        className,
      )}
    >
      <defs>
        <radialGradient id={irisId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1A0205" stopOpacity={strokeOpacity} />
          <stop offset="22%" stopColor="#7C0614" stopOpacity={strokeOpacity} />
          <stop offset="58%" stopColor="#D9142B" stopOpacity={strokeOpacity} />
          <stop offset="82%" stopColor="#FF1F3D" stopOpacity={0.96 * strokeOpacity} />
          <stop offset="93%" stopColor="#690512" stopOpacity={strokeOpacity} />
          <stop offset="100%" stopColor="#110104" stopOpacity={strokeOpacity} />
        </radialGradient>
        <radialGradient id={glintId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.78 * strokeOpacity} />
          <stop offset="50%" stopColor="#FECDD3" stopOpacity={0.22 * strokeOpacity} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer atmospheric crimson halo ring */}
      <circle
        cx="100"
        cy="100"
        r="96"
        stroke="#FF1F3D"
        strokeOpacity={0.32 * strokeOpacity}
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />

      {/* Main glowing crimson iris */}
      <circle cx="100" cy="100" r="88" fill={`url(#${irisId})`} />

      {/* Thick iconic black limbal ring */}
      <circle
        cx="100"
        cy="100"
        r="87"
        stroke="#0A0406"
        strokeWidth="7"
        strokeOpacity={0.96 * strokeOpacity}
      />

      {/* Dense subtle fibrous iris striations */}
      {Array.from({ length: 36 }).map((_, i) => (
        <line
          key={i}
          x1="100"
          y1="18"
          x2="100"
          y2={i % 3 === 0 ? 48 : i % 2 === 0 ? 38 : 30}
          stroke="#2A0208"
          strokeOpacity={0.38 * strokeOpacity}
          strokeWidth={i % 3 === 0 ? 2.4 : 1.2}
          transform={`rotate(${i * 10} 100 100)`}
        />
      ))}

      {/* Inner thin track ring connecting the tomoe */}
      <circle
        cx="100"
        cy="100"
        r="54"
        stroke="#0B0406"
        strokeOpacity={0.86 * strokeOpacity}
        strokeWidth="3.6"
      />

      <AnimatePresence mode="wait" initial={false}>
        {!mangekyo ? (
          <motion.g
            key="classic-tomoe"
            initial={{ opacity: 0, scale: 0.85, rotate: -40 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.15, rotate: 40 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '100px 100px' }}
          >
            {/* Three sleek, unmistakable curved black Sharingan tomoe */}
            {[0, 120, 240].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 100 100)`}>
                {/* Crisp circular tomoe head positioned precisely on inner track ring (r=54) */}
                <circle cx="100" cy="46" r="10.5" fill="#090305" />
                {/* Sweeping tapered comma tail hugging the inner ring */}
                <path
                  d="M 103 36 C 117 37 125 46 123 58 C 120 49 112 45 103 45 Z"
                  fill="#090305"
                />
                <circle cx="103" cy="44" r="1.8" fill="#FF4D6D" fillOpacity={0.28 * strokeOpacity} />
              </g>
            ))}

            {/* Deep sharp obsidian pupil */}
            <circle cx="100" cy="100" r="18" fill="#090305" />
            <circle
              cx="100"
              cy="100"
              r="18"
              stroke="#FF1F3D"
              strokeOpacity={0.28 * strokeOpacity}
              strokeWidth="1.5"
            />
          </motion.g>
        ) : (
          <motion.g
            key="mangekyo-pinwheel"
            initial={{ opacity: 0, scale: 0.72, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.18, rotate: 90 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '100px 100px' }}
          >
            {/* Bold original 3-blade curved Mangekyo-inspired seal */}
            {[0, 120, 240].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 100 100)`}>
                <path
                  d="M 100 100 C 66 84 48 48 80 18 C 90 44 114 58 128 78 C 118 90 110 96 100 100 Z"
                  fill="#0A0406"
                  fillOpacity={0.98 * strokeOpacity}
                  stroke="#FF1F3D"
                  strokeOpacity={0.55 * strokeOpacity}
                  strokeWidth="2"
                />
                {/* Dramatic crimson inner cutout */}
                <path
                  d="M 92 75 C 78 58 76 42 84 29 C 92 42 102 54 106 67 Z"
                  fill="#D9142B"
                  fillOpacity={0.9 * strokeOpacity}
                />
              </g>
            ))}

            {/* Central crimson-rimmed eye core */}
            <circle cx="100" cy="100" r="20" fill="#D9142B" stroke="#090305" strokeWidth="5" />
            <circle cx="100" cy="100" r="9" fill="#090305" />
            <circle cx="100" cy="100" r="3.5" fill="#FF4D6D" />
          </motion.g>
        )}
      </AnimatePresence>

      {/* Glossy anime ocular reflection */}
      <ellipse
        cx="72"
        cy="62"
        rx="18"
        ry="9"
        fill={`url(#${glintId})`}
        transform="rotate(-32 72 62)"
      />
      <circle cx="128" cy="134" r="5" fill="#FECDD3" fillOpacity={0.28 * strokeOpacity} />
    </svg>
  )
}
