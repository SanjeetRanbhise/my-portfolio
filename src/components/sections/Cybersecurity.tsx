
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Award,
  BookOpen,
  CalendarDays,
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'

import { SectionHeader } from '../layout/SectionHeader'
import { SealDivider } from '../motifs/SealDivider'

interface MediaItem {
  src: string
  alt: string
  title: string
}

interface ViewerState {
  title: string
  items: MediaItem[]
  activeIndex: number
}

const AWARENESS_PHOTOS: MediaItem[] = [
  {
    src: '/images/cybersecurity/awareness-school-session.jpg',
    alt: 'Students gathered during a cybersecurity awareness programme at a school',
    title: 'Student Awareness Programme',
  },
  {
    src: '/images/cybersecurity/awareness-factory-session.jpg',
    alt: 'Community members attending a cybersecurity awareness session at a factory',
    title: 'Community Awareness Activity',
  },
]

const APPRECIATION_LETTER: MediaItem = {
  src: '/images/cybersecurity/appreciation-letter.jpg',
  alt: 'Official Letter of Appreciation from Quick Heal Foundation addressed to Sanjit Sanjay Ranbhise',
  title: 'Letter of Appreciation',
}
type MetricColor = 'crimson' | 'blue' | 'gold'

const METRIC_COLOR_CLASSES: Record<
  MetricColor,
  {
    border: string
    value: string
    glow: string
  }
> = {
  crimson: {
    border: 'border-[#FF1F3D]/30',
    value: 'text-[#FF7185]',
    glow: 'bg-[#D9142B]/[0.06]',
  },
  blue: {
    border: 'border-[#38BDF8]/30',
    value: 'text-[#7DD3FC]',
    glow: 'bg-[#0EA5E9]/[0.06]',
  },
  gold: {
    border: 'border-[#F0B429]/30',
    value: 'text-[#FDE047]',
    glow: 'bg-[#F0B429]/[0.06]',
  },
}

const PERSONAL_METRICS = [
  {
    value: '10',
    label: 'Presentations',
    detail: 'Personal contribution',
    color: 'crimson',
  },
  {
    value: '~10,000',
    label: 'Students reached',
    detail: 'Approximate personal reach',
    color: 'blue',
  },
  {
    value: '60',
    label: 'Voluntary hours',
    detail: 'Verified by appreciation letter',
    color: 'gold',
  },
]

const LEARNING_AREAS = [
  'Cybercrime awareness',
  'Phishing and suspicious messages',
  'Online fraud prevention',
  'Safe internet and social media usage',
  'Password and account security',
  'Recognising digital scams',
  'Steps to take after a cyber incident',
]

const EASE = [0.22, 1, 0.36, 1] as const

export function Cybersecurity() {
  const [viewer, setViewer] = useState<ViewerState | null>(null)

  useEffect(() => {
    if (!viewer) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setViewer(null)
      }

      if (event.key === 'ArrowRight') {
        setViewer((current) => {
          if (!current || current.items.length < 2) return current

          return {
            ...current,
            activeIndex:
              (current.activeIndex + 1) % current.items.length,
          }
        })
      }

      if (event.key === 'ArrowLeft') {
        setViewer((current) => {
          if (!current || current.items.length < 2) return current

          return {
            ...current,
            activeIndex:
              (current.activeIndex - 1 + current.items.length) %
              current.items.length,
          }
        })
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [viewer !== null])

  const showPrevious = () => {
    setViewer((current) => {
      if (!current || current.items.length < 2) return current

      return {
        ...current,
        activeIndex:
          (current.activeIndex - 1 + current.items.length) %
          current.items.length,
      }
    })
  }

  const showNext = () => {
    setViewer((current) => {
      if (!current || current.items.length < 2) return current

      return {
        ...current,
        activeIndex:
          (current.activeIndex + 1) % current.items.length,
      }
    })
  }

  return (
    <section
      id="cybersecurity"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28"
    >
      {/* Subtle crimson and blue atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-[#D9142B]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-32 h-80 w-80 rounded-full bg-[#0EA5E9]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <SectionHeader
          index="06"
          eyebrow="Cyber Shiksha / Cyber Suraksha"
          title="Cyber Warrior's Club"
          subtitle="Contributing to digital safety awareness through student education, community outreach, and responsible internet practices."
          accent="blue"
        />

        {/* Programme identity */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="relative overflow-hidden rounded-xl border border-[#D9142B]/35 bg-gradient-to-br from-[#190A12] via-[#100A14] to-[#09131D] p-6 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-12 opacity-[0.12]"
          >
            <ShieldCheck className="h-56 w-56 text-[#FF1F3D]" strokeWidth={0.6} />
          </div>

          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-[#FF1F3D]/40 bg-[#D9142B]/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8A9A]">
                Quick Heal Foundation
              </span>
              <span className="rounded-md border border-[#F0B429]/35 bg-[#F0B429]/[0.06] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FDE047]">
                Cyber Shiksha for Cyber Suraksha 2026–27
              </span>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7DD3FC]">
                  My Role
                </p>

                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Cyber Warrior
                </h3>

                <p className="mt-1 text-sm font-medium text-[#F0B429]">
                  President Committee · DYP-ATU
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#CBD5E1]">
                  I contributed to cybersecurity education by helping identify
                  schools, coordinating with educational institutions, and
                  delivering age-appropriate digital safety awareness
                  presentations. My involvement also extended to community-level
                  engagement beyond educational institutions.
                </p>
              </div>

              <div className="rounded-lg border border-white/10 bg-black/25 p-4">
                <div className="flex items-center gap-2 text-[#F0B429]">
                  <CalendarDays className="h-4 w-4" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                    Service Period
                  </span>
                </div>

                <p className="mt-2 text-lg font-semibold text-white">
                  1 July – 30 November 2026
                </p>

                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                  60 hours of voluntary service, as stated in the Letter of
                  Appreciation dated 3 December 2026.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Individual contribution metrics */}
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-4 w-4 text-[#FF7185]" />
            <h3 className="font-mono text-xs uppercase tracking-[0.17em] text-[#E2E8F0]">
              My Contribution
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {PERSONAL_METRICS.map((metric, index) => {
              const colorClasses =
                METRIC_COLOR_CLASSES[metric.color as MetricColor]
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                    ease: EASE,
                  }}
                  className={`relative overflow-hidden rounded-xl border ${colorClasses.border} ${colorClasses.glow} p-5`}
                >
                  <p className={`font-[var(--font-display)] text-3xl font-bold ${colorClasses.value} sm:text-4xl`}>
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-[11px] text-[#94A3B8]">
                    {metric.detail}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Educational and community activities */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#100A14]/85 p-6">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-[#7DD3FC]" />
              <h3 className="text-lg font-semibold text-white">
                Student Awareness Programme
              </h3>
            </div>

            <p className="mt-4 text-sm leading-7 text-[#CBD5E1]">
              Awareness activities covered students from 5th standard through
              degree college, introducing practical ways to recognise cyber
              threats, protect personal accounts, and respond to suspicious
              online activity.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {['5th Standard', 'Secondary School', 'Higher Secondary', 'Degree College'].map(
                (audience) => (
                  <span
                    key={audience}
                    className="rounded-md border border-[#38BDF8]/25 bg-[#0EA5E9]/[0.06] px-2.5 py-1.5 text-[11px] text-[#BAE6FD]"
                  >
                    {audience}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#100A14]/85 p-6">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#F0B429]" />
              <h3 className="text-lg font-semibold text-white">
                Community Awareness
              </h3>
            </div>

            <p className="mt-4 text-sm leading-7 text-[#CBD5E1]">
              The initiative also extended beyond educational institutions to
              community engagement, including awareness activities involving
              factory workers, women workers, and other community members.
            </p>

            <p className="mt-4 text-xs leading-relaxed text-[#94A3B8]">
              Activities included group awareness sessions and encouraging
              participants to adopt essential digital security practices.
            </p>
          </div>
        </div>

        {/* Topics covered */}
        <div className="mt-6 rounded-xl border border-[#D9142B]/25 bg-[#140A11]/75 p-6">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#FF7185]" />
            <h3 className="text-lg font-semibold text-white">
              Cybersecurity Awareness Topics
            </h3>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {LEARNING_AREAS.map((area) => (
              <span
                key={area}
                className="rounded-md border border-white/10 bg-black/20 px-3 py-2 text-xs text-[#CBD5E1] transition-colors hover:border-[#FF1F3D]/40 hover:text-white"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Collective programme impact - explicitly separate */}
        <div className="mt-12 rounded-xl border border-[#F0B429]/30 bg-gradient-to-r from-[#211609]/75 via-[#130D12] to-[#0A111A] p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FDE047]">
                Broader Initiative Impact
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">
                Collective Programme Reach
              </h3>
            </div>
            <span className="rounded-md border border-[#F0B429]/30 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#FDE68A]">
              Not individual totals
            </span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-3xl font-bold text-[#FDE047]">20,000+</p>
              <p className="mt-1 text-sm text-[#CBD5E1]">
                Students educated across the broader initiative
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-[#7DD3FC]">250+</p>
              <p className="mt-1 text-sm text-[#CBD5E1]">
                Cybersecurity workshops conducted across the broader initiative
              </p>
            </div>
          </div>

          <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#94A3B8]">
            These figures describe the collective impact of the broader
            initiative. They are separate from my personal contribution of
            10 presentations reaching approximately 10,000 students.
          </p>
        </div>

        {/* Actual photographs */}
        <div className="mt-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Camera className="h-4 w-4 text-[#F0B429]" />
              <h3 className="font-mono text-xs uppercase tracking-[0.17em] text-[#E2E8F0]">
                Awareness Activities Gallery
              </h3>
            </div>

            <span className="font-mono text-[10px] text-[#94A3B8]">
              {AWARENESS_PHOTOS.length} photographs
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {AWARENESS_PHOTOS.map((photo, index) => (
              <motion.button
                key={photo.src}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: EASE }}
                onClick={() =>
                  setViewer({
                    title: 'Cybersecurity Awareness Activities',
                    items: AWARENESS_PHOTOS,
                    activeIndex: index,
                  })
                }
                aria-label={`View ${photo.title}`}
                aria-haspopup="dialog"
                className="group overflow-hidden rounded-xl border border-white/10 bg-[#100A14] text-left transition-colors hover:border-[#D9142B]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1F3D]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
                    {photo.title}
                  </span>
                </div>

                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-xs text-[#CBD5E1]">
                    Open photograph
                  </span>
                  <Camera className="h-4 w-4 text-[#F0B429]" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Official recognition */}
        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-[#F0B429]" />
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F0B429]">
                Official Recognition
              </p>
            </div>

            <h3 className="mt-3 text-2xl font-semibold text-white">
              Letter of Appreciation
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#CBD5E1]">
              Quick Heal Foundation issued a Letter of Appreciation recognising
              my contribution as a Cyber Warrior Volunteer under the Cyber
              Shiksha for Cyber Suraksha initiative.
            </p>

            <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
              Dated 3 December 2026 · Signed by Ajay Shirke, Associate Director,
              Quick Heal Foundation.
            </p>

            <button
              type="button"
              onClick={() =>
                setViewer({
                  title: APPRECIATION_LETTER.title,
                  items: [APPRECIATION_LETTER],
                  activeIndex: 0,
                })
              }
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#F0B429]/45 bg-[#F0B429]/[0.08] px-4 py-3 text-sm font-medium text-[#FDE68A] transition-colors hover:border-[#F0B429] hover:bg-[#F0B429]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0B429]"
            >
              <Award className="h-4 w-4" />
              View Letter of Appreciation
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              setViewer({
                title: APPRECIATION_LETTER.title,
                items: [APPRECIATION_LETTER],
                activeIndex: 0,
              })
            }
            aria-label="Preview official Letter of Appreciation"
            aria-haspopup="dialog"
            className="group relative overflow-hidden rounded-xl border border-[#F0B429]/35 bg-[#100A14] p-3 transition-colors hover:border-[#F0B429]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0B429]"
          >
            <img
              src={APPRECIATION_LETTER.src}
              alt={APPRECIATION_LETTER.alt}
              loading="lazy"
              className="mx-auto max-h-[460px] w-full rounded-md object-contain transition-opacity group-hover:opacity-90"
            />
            <span className="mt-3 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FDE68A]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Official Quick Heal Foundation Recognition
            </span>
          </button>
        </div>

        {/* Social profile */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#100A14]/70 p-5">
          <div>
            <p className="text-sm font-semibold text-white">
              Quick Heal Cyber Warrior's Club
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Awareness initiatives and community updates
            </p>
          </div>

          <a
            href="https://www.instagram.com/qhf_cyberguard07_dypatu/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-[#D9142B]/35 px-4 py-2.5 text-xs font-medium text-[#FF8A9A] transition-colors hover:border-[#FF1F3D] hover:bg-[#D9142B]/10"
          >
            Club Instagram
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <SealDivider
          label="06 / Cyber Warrior Mission"
          className="mt-16 sm:mt-20"
        />
      </div>

      {/* Accessible image viewer */}
      <AnimatePresence>
        {viewer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={viewer.title}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#050307]/95 p-4 backdrop-blur-md"
            onClick={() => setViewer(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="relative w-full max-w-5xl rounded-xl border border-[#D9142B]/40 bg-[#100A14] p-3 shadow-2xl sm:p-5"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#F0B429]">
                    Cyber Shiksha / Documentation
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-white">
                    {viewer.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setViewer(null)}
                  aria-label="Close image viewer"
                  className="rounded-lg border border-white/10 p-2 text-[#CBD5E1] hover:border-[#FF1F3D]/60 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex min-h-[220px] items-center justify-center rounded-lg bg-black/35 p-1 sm:p-3">
                <img
                  src={viewer.items[viewer.activeIndex].src}
                  alt={viewer.items[viewer.activeIndex].alt}
                  className="max-h-[72vh] max-w-full rounded-md object-contain"
                />

                {viewer.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Previous image"
                      className="absolute left-2 rounded-full border border-white/20 bg-black/70 p-2 text-white hover:border-[#F0B429] hover:text-[#FDE047]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-2 rounded-full border border-white/20 bg-black/70 p-2 text-white hover:border-[#F0B429] hover:text-[#FDE047]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-3 flex justify-between font-mono text-[10px] text-[#94A3B8]">
                <span>
                  {viewer.activeIndex + 1} / {viewer.items.length}
                </span>
                <span>ESC to close · ← → to navigate</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
