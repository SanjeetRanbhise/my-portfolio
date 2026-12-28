import { motion } from 'motion/react'
import {
  ArrowUpRight,
  BookOpen,
  Download,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../../data/profile'
import { SOCIAL_LINKS } from '../../data/social'
import { SharinganEmblem } from '../motifs/SharinganEmblem'
import { FlyingRaijinKunai } from '../motifs/FlyingRaijinKunai'
import { AkatsukiCloud } from '../motifs/AkatsukiCloud'
import { SealDivider } from '../motifs/SealDivider'
import { cn } from '../../utils/cn'

interface HeroProps {
  mangekyo: boolean
  onToggleMangekyo: () => void
  onRaijinFlash: () => void
  onKakashiEgg: () => void
}

const EASE = [0.22, 1, 0.36, 1] as const
const githubLink = SOCIAL_LINKS.find((l) => l.id === 'github')!
const linkedinLink = SOCIAL_LINKS.find((l) => l.id === 'linkedin')!

const ELEMENT_COLORS = ['#FF1F3D', '#38BDF8', '#F0B429', '#FB7185']

export function Hero({
  mangekyo,
  onToggleMangekyo,
  onRaijinFlash,
  onKakashiEgg,
}: HeroProps) {
  const upcomingSections = NAV_ITEMS.filter((item) => !item.ready)

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col justify-between pt-[70px]"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-10 sm:px-8 lg:py-12">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Left Column — Name, Introduction & Verified CTAs */}
          <div className="relative z-10 order-2 lg:order-1 lg:col-span-6">
            {/* Recognizable team-inspired eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: EASE }}
              className="mb-5 flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D9142B]/65 bg-[#D9142B]/20 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.15em] text-[#FECDD3] shadow-[0_0_20px_-6px_rgba(217,20,43,0.7)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF1F3D] shadow-[0_0_8px_#FF1F3D]" />
                {PROFILE.roleLine}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#072033]/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#BAE6FD]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-75 motion-reduce:hidden" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                </span>
                Open to internships
              </span>
            </motion.div>

            {/* Main Display Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
              className="font-[var(--font-display)] text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-[#F8FAFC] drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl xl:text-[66px]"
            >
              Sanjit Sanjay
              <span className="mt-1 block bg-gradient-to-r from-[#FFFFFF] via-[#FFE4E6] to-[#FF4D6D] bg-clip-text text-transparent">
                Ranbhise
              </span>
            </motion.h1>

            {/* Flying Raijin gold-blue-crimson streak line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.52, delay: 0.16, ease: EASE }}
              className="mt-5 h-[3px] w-56 origin-left rounded-full bg-gradient-to-r from-[#FF1F3D] via-[#F0B429] to-[#38BDF8] shadow-[0_0_16px_rgba(240,180,41,0.55)]"
            />

            {/* Intro bio */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
              className="mt-5 max-w-lg text-base leading-relaxed text-[#E2E8F0] sm:text-[17px]"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeDownloadName}
                onClick={onRaijinFlash}
                className="raijin-btn inline-flex items-center gap-2.5 rounded-md border border-[#F0B429]/70 bg-gradient-to-r from-[#B91C28] via-[#D9142B] to-[#E11D48] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_32px_-6px_rgba(255,31,61,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FDE047]"
              >
                <Download className="h-4 w-4 text-[#FDE047]" />
                <span>Download Resume</span>
              </a>

              <a
                href={githubLink.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onRaijinFlash}
                className="raijin-btn group inline-flex items-center gap-2 rounded-md border border-[#38BDF8]/45 bg-[#0C192A]/85 px-4 py-3 text-sm font-medium text-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:bg-[#102642]"
              >
                <Github className="h-4 w-4 text-[#38BDF8]" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#7DD3FC] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href={linkedinLink.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onRaijinFlash}
                className="raijin-btn group inline-flex items-center gap-2 rounded-md border border-[#F0B429]/45 bg-[#1C140A]/85 px-4 py-3 text-sm font-medium text-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FDE047] hover:bg-[#2B1F0F]"
              >
                <Linkedin className="h-4 w-4 text-[#F0B429]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#FDE047] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            {/* Technical focus chips */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-2"
              aria-label="Areas of interest"
            >
              {PROFILE.focusAreas.map((area, idx) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#120A10]/85 px-3 py-1.5 font-mono text-[11px] font-medium text-[#F1F5F9] backdrop-blur-sm"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: ELEMENT_COLORS[idx % ELEMENT_COLORS.length],
                      boxShadow: `0 0 8px ${ELEMENT_COLORS[idx % ELEMENT_COLORS.length]}`,
                    }}
                  />
                  {area}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Column — HERO FOCAL POINT: MASSIVE VISIBLE SHARINGAN + PORTRAIT + FLYING RAIJIN KUNAI */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end"
          >
            <div className="relative flex h-[390px] w-full max-w-[360px] items-center justify-center sm:h-[470px] sm:max-w-[500px] lg:h-[510px] lg:max-w-[540px]">
              {/* MASSIVE, CLEARLY VISIBLE SHARINGAN / MANGEKYO (emerging behind & beside portrait!) */}
              <button
                type="button"
                onClick={onToggleMangekyo}
                title={
                  mangekyo
                    ? 'Click to return to 3-tomoe Sharingan'
                    : 'Click to awaken Mangekyō Sharingan'
                }
                aria-label={
                  mangekyo
                    ? 'Mangekyō Sharingan visual. Click to revert to three-tomoe Sharingan.'
                    : 'Three-tomoe Sharingan visual. Click to awaken Mangekyō mode.'
                }
                className="group absolute right-[-14px] top-[-6px] z-0 cursor-pointer rounded-full transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-offset-4 sm:right-[-6px] sm:top-[2px]"
              >
                {/* Intense red lunar aura behind Sharingan */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-8 rounded-full blur-3xl transition-opacity duration-500"
                  style={{
                    background: mangekyo
                      ? 'radial-gradient(circle, rgba(255,31,61,0.58) 0%, rgba(168,12,32,0.28) 45%, transparent 72%)'
                      : 'radial-gradient(circle, rgba(217,20,43,0.46) 0%, rgba(120,6,20,0.22) 48%, transparent 74%)',
                  }}
                />
                <div className="relative h-[250px] w-[250px] sm:h-[360px] sm:w-[360px] lg:h-[390px] lg:w-[390px]">
                  <SharinganEmblem
                    size={390}
                    mangekyo={mangekyo}
                    animateOrbit
                    className="h-full w-full"
                  />
                </div>
              </button>

              {/* Recognizable Akatsuki cloud anchoring lower-right edge of composition */}
              <div
                aria-hidden="true"
                className="animate-cloud-drift-left pointer-events-none absolute -bottom-2 -right-3 z-20 sm:bottom-2 sm:right-0"
                style={{ '--cloud-duration': '16s' } as React.CSSProperties}
              >
                <AkatsukiCloud width={136} flip opacity={0.95} className="drop-shadow-[0_10px_24px_rgba(0,0,0,0.85)] sm:w-[162px]" />
              </div>

              {/* Real profile photograph — circular shinobi-framed with Kakashi/ANBU collar accent */}
              <div className="relative z-10 -translate-x-9 translate-y-6 sm:-translate-x-16 sm:translate-y-8 lg:-translate-x-20 lg:translate-y-10">
                {/* Rotating golden/blue chakra rim around portrait */}
                <div
                  aria-hidden="true"
                  className="animate-sharingan-spin-reverse absolute -inset-3 rounded-full border-2 border-dashed border-[#F0B429]/55"
                />
                <div
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-[#38BDF8] via-[#F0B429] to-[#FF1F3D] opacity-90 shadow-[0_0_40px_rgba(217,20,43,0.55)]"
                />

                {/* Circular portrait container */}
                <div className="relative h-[228px] w-[228px] overflow-hidden rounded-full border-[4px] border-[#0B060A] bg-[#16121A] shadow-[0_24px_70px_rgba(0,0,0,0.92)] sm:h-[280px] sm:w-[280px] lg:h-[296px] lg:w-[296px]">
                  <img
                    src={PROFILE.photo.src}
                    alt={PROFILE.photo.alt}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-105"
                  />

                  {/* Subtle Kakashi / ANBU mask-inspired dark collar gradient along lower edge */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[#0C1220] via-[#0C1220]/70 to-transparent"
                  />
                  {/* Curved shinobi collar accent line */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 100"
                    className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-90"
                  >
                    <path
                      d="M0 58 Q150 22 300 58 L300 100 L0 100 Z"
                      fill="#111827"
                      fillOpacity="0.82"
                    />
                    <path
                      d="M0 58 Q150 22 300 58"
                      stroke="#D9142B"
                      strokeWidth="2.5"
                      fill="none"
                    />
                  </svg>

                  {/* Clean compact identity badge sitting inside bottom collar */}
                  <div className="absolute inset-x-0 bottom-3.5 flex flex-col items-center text-center">
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-[#FDE047]">
                      {PROFILE.academicYear} · CSE
                    </span>
                    <span className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-[#F8FAFC]">
                      <MapPin className="h-3 w-3 text-[#38BDF8]" />
                      Kolhapur, India
                    </span>
                  </div>
                </div>

                {/* Subtle clickable Kakashi Easter Egg badge (orange book homage!) */}
                <button
                  type="button"
                  onClick={onKakashiEgg}
                  title="Hidden Kakashi Hatake quote"
                  aria-label="Open hidden Kakashi Hatake quote"
                  className={cn(
                    'group absolute -bottom-2 -left-3 flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F97316]/75 bg-[#1B0D06]/92 px-2.5 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#FDBA74] shadow-[0_6px_20px_rgba(0,0,0,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FDE047] hover:text-white sm:-left-2 sm:bottom-5',
                  )}
                >
                  <BookOpen className="h-3 w-3 text-[#FB923C]" />
                  <span>No. 07</span>
                </button>
              </div>

              {/* Recognizable Minato / Flying Raijin three-pronged Kunai + blue-gold trail */}
              <div
                aria-hidden="true"
                className="animate-kunai-hover pointer-events-none absolute -top-2 left-0 z-20 sm:-left-6 sm:top-2"
              >
                <FlyingRaijinKunai
                  size={155}
                  className="drop-shadow-[0_0_18px_rgba(56,189,248,0.55)] sm:w-[215px]"
                />
              </div>

              {/* Tiny helper caption under Sharingan (desktop) */}
              <p className="pointer-events-none absolute right-2 top-[76%] z-0 hidden rounded-full border border-[#D9142B]/40 bg-[#0B060A]/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#FECDD3] backdrop-blur-sm sm:block">
                {mangekyo ? 'Mangekyō · Active' : 'Click Eye · Mangekyō'}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Home section bottom seal divider */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-7 sm:px-8">
        <SealDivider label="01 / Home" />
        <div className="mt-3.5 flex flex-col items-center justify-between gap-2 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8] sm:flex-row sm:text-left">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F0B429]" />
            {PROFILE.tagline}
          </span>
          <span>
            Try: Click Sharingan · Leaf Crest 3× · No. 07 · Next:{' '}
            {upcomingSections.slice(0, 3).map((s) => s.label).join(' · ')}…
          </span>
        </div>
      </div>
    </section>
  )
}
