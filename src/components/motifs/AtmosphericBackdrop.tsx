import { AkatsukiCloud } from './AkatsukiCloud'

interface AtmosphericBackdropProps {
  mangekyo?: boolean
  pulseKey?: number
  raijinKey?: number
}

const PARTICLES = [
  { left: '6%', top: '78%', size: 4, color: '#FF1F3D', duration: '9s', delay: '0s' },
  { left: '12%', top: '86%', size: 3, color: '#38BDF8', duration: '11s', delay: '1.2s' },
  { left: '18%', top: '72%', size: 3.5, color: '#F0B429', duration: '10s', delay: '2.5s' },
  { left: '26%', top: '90%', size: 4, color: '#D9142B', duration: '12s', delay: '0.6s' },
  { left: '34%', top: '82%', size: 3, color: '#38BDF8', duration: '13s', delay: '2.1s' },
  { left: '42%', top: '88%', size: 3.5, color: '#FF1F3D', duration: '8.5s', delay: '1.4s' },
  { left: '51%', top: '76%', size: 3, color: '#F0B429', duration: '11.5s', delay: '3.2s' },
  { left: '58%', top: '92%', size: 4.5, color: '#FF1F3D', duration: '9.5s', delay: '0.3s' },
  { left: '64%', top: '80%', size: 3, color: '#38BDF8', duration: '12.5s', delay: '2.8s' },
  { left: '72%', top: '88%', size: 4, color: '#D9142B', duration: '10.5s', delay: '1.8s' },
  { left: '79%', top: '70%', size: 3.5, color: '#F0B429', duration: '11s', delay: '3.6s' },
  { left: '86%', top: '84%', size: 4, color: '#FF1F3D', duration: '9s', delay: '0.9s' },
  { left: '92%', top: '68%', size: 3.5, color: '#38BDF8', duration: '12s', delay: '2.2s' },
  { left: '46%', top: '34%', size: 2.5, color: '#F0B429', duration: '14s', delay: '4.1s' },
  { left: '69%', top: '28%', size: 3, color: '#FF1F3D', duration: '10.5s', delay: '1.7s' },
  { left: '22%', top: '38%', size: 2.5, color: '#38BDF8', duration: '13.5s', delay: '3.8s' },
] as const

export function AtmosphericBackdrop({
  mangekyo = false,
  pulseKey = 0,
  raijinKey = 0,
}: AtmosphericBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="shippuden-sky pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-all duration-700"
    >
      {/* Layered drifting red chakra smoke plumes */}
      <div
        className="animate-smoke-drift absolute -right-24 top-10 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{
          background: mangekyo
            ? 'radial-gradient(circle, rgba(255,31,61,0.34) 0%, rgba(168,12,32,0.18) 45%, transparent 74%)'
            : 'radial-gradient(circle, rgba(217,20,43,0.28) 0%, rgba(130,10,24,0.14) 48%, transparent 74%)',
        }}
      />
      <div
        className="animate-smoke-drift absolute -bottom-28 left-[-100px] h-[480px] w-[480px] rounded-full blur-3xl"
        style={{
          animationDelay: '-5s',
          background:
            'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(2,132,199,0.09) 48%, transparent 75%)',
        }}
      />
      <div
        className="animate-smoke-drift absolute left-[35%] top-[-140px] h-[400px] w-[560px] rounded-full blur-3xl"
        style={{
          animationDelay: '-9s',
          background:
            'radial-gradient(circle, rgba(217,20,43,0.18) 0%, rgba(240,180,41,0.08) 48%, transparent 74%)',
        }}
      />

      {/* Recognizable Akatsuki-inspired drifting red clouds */}
      <div
        className="animate-cloud-drift-right absolute left-[3%] top-[14%] hidden sm:block"
        style={{ '--cloud-duration': '22s' } as React.CSSProperties}
      >
        <AkatsukiCloud width={190} opacity={mangekyo ? 0.34 : 0.24} />
      </div>

      <div
        className="animate-cloud-drift-left absolute -right-12 bottom-[14%]"
        style={{ '--cloud-duration': '19s' } as React.CSSProperties}
      >
        <AkatsukiCloud width={260} flip opacity={mangekyo ? 0.42 : 0.32} />
      </div>

      <div
        className="animate-cloud-drift-right absolute -left-14 bottom-[10%]"
        style={{ '--cloud-duration': '25s' } as React.CSSProperties}
      >
        <AkatsukiCloud width={215} opacity={mangekyo ? 0.36 : 0.26} />
      </div>

      <div
        className="animate-cloud-drift-left absolute right-[8%] top-[11%] hidden lg:block"
        style={{ '--cloud-duration': '28s' } as React.CSSProperties}
      >
        <AkatsukiCloud width={135} flip opacity={mangekyo ? 0.28 : 0.2} />
      </div>

      {/* Left readability scrim so text remains razor-sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(8,4,8,0.68) 0%, rgba(8,4,8,0.34) 48%, transparent 78%)',
        }}
      />

      {/* Ambient Flying Raijin gold-blue top energy streak */}
      <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-[#2C242E]/50">
        <div
          className="animate-raijin-streak h-full w-1/4"
          style={{
            background:
              'linear-gradient(90deg, transparent, #38BDF8, #FDE047, #FF1F3D, transparent)',
          }}
        />
      </div>

      {/* Floating crimson, gold & chakra-blue particles */}
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="animate-chakra-rise absolute rounded-full"
          style={
            {
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 3.5}px ${p.color}`,
              '--float-duration': p.duration,
              '--float-delay': p.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Flying Raijin instant blue-gold flash slash on key interactions */}
      {raijinKey > 0 && (
        <div
          key={`raijin-${raijinKey}`}
          className="animate-raijin-flash-slash fixed inset-y-0 left-0 z-40 w-[45vw]"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(56,189,248,0.22), rgba(253,224,71,0.38), rgba(255,31,61,0.18), transparent)',
          }}
        />
      )}

      {/* Genjutsu crimson shockwave ripple on Mangekyo toggle */}
      {pulseKey > 0 && (
        <div
          key={`pulse-${pulseKey}`}
          className="animate-genjutsu-ripple fixed left-1/2 top-1/2 z-40 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#FF1F3D]"
          style={{
            boxShadow:
              '0 0 110px rgba(255,31,61,0.75), inset 0 0 110px rgba(217,20,43,0.45)',
          }}
        />
      )}

      {/* Subtle film grain */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  )
}
