import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Compass } from 'lucide-react'
import {
  CURRENTLY_EXPLORING,
  SKILL_GROUPS,
  TECHNICAL_APPROACH,
} from '../../data/skills'
import type { SkillAccent } from '../../types/portfolio'
import { SectionHeader } from '../layout/SectionHeader'
import { SealDivider } from '../motifs/SealDivider'
import { cn } from '../../utils/cn'

const EASE = [0.22, 1, 0.36, 1] as const

const ACCENT_STYLES: Record<
  SkillAccent,
  {
    dot: string
    borderHover: string
    badge: string
    label: string
    glow: string
  }
> = {
  crimson: {
    dot: 'bg-[#FF1F3D] shadow-[0_0_8px_#FF1F3D]',
    borderHover: 'hover:border-[#D9142B]/65',
    badge: 'border-[#D9142B]/40 bg-[#D9142B]/14 text-[#FECDD3]',
    label: 'text-[#FB7185]',
    glow: 'from-[#D9142B]/15',
  },
  blue: {
    dot: 'bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]',
    borderHover: 'hover:border-[#38BDF8]/60',
    badge: 'border-[#38BDF8]/35 bg-[#0EA5E9]/14 text-[#BAE6FD]',
    label: 'text-[#38BDF8]',
    glow: 'from-[#38BDF8]/14',
  },
  gold: {
    dot: 'bg-[#F0B429] shadow-[0_0_8px_#F0B429]',
    borderHover: 'hover:border-[#F0B429]/60',
    badge: 'border-[#F0B429]/35 bg-[#F0B429]/12 text-[#FDE68A]',
    label: 'text-[#F0B429]',
    glow: 'from-[#F0B429]/14',
  },
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Skills' },
  ...SKILL_GROUPS.map((g) => ({ id: g.id, label: g.shortLabel })),
]

export function Skills() {
  const [selectedId, setSelectedId] = useState<string>('all')

  const visibleGroups =
    selectedId === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedId)

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div id="skills-heading">
          <SectionHeader
            index="03"
            eyebrow="Arsenal & Fundamentals"
            title="Technical Skills"
            subtitle="Practical technologies I actively use across coursework and projects—organized honestly without inflated mastery bars."
            accent="blue"
          />
        </div>

        {/* Interactive filter tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = selectedId === option.id
            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedId(option.id)}
                className={cn(
                  'relative cursor-pointer rounded-md border px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors',
                  active
                    ? 'border-[#F0B429]/65 text-[#F8FAFC]'
                    : 'border-white/10 bg-[#120A10]/70 text-[#CBD5E1] hover:border-white/25 hover:text-white',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-bg"
                    transition={{ duration: 0.28, ease: EASE }}
                    className="absolute inset-0 -z-10 rounded-md bg-gradient-to-r from-[#B91C28]/65 via-[#D9142B]/55 to-[#0284C7]/45"
                  />
                )}
                {option.label}
              </button>
            )
          })}
        </div>

        {/* Responsive skills grid */}
        <motion.div
          layout
          className={cn(
            'grid gap-5',
            selectedId === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 md:max-w-2xl',
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const style = ACCENT_STYLES[group.accent]
              return (
                <motion.article
                  key={group.id}
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, ease: EASE }}
                  className={cn(
                    'group relative overflow-hidden rounded-xl border border-white/10 bg-[#110A11]/82 p-6 backdrop-blur-sm transition-colors duration-200',
                    style.borderHover,
                    selectedId === 'all' && group.id === 'other' && 'md:col-span-2 lg:col-span-3',
                  )}
                >
                  <div
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b to-transparent opacity-65 transition-opacity group-hover:opacity-100',
                      style.glow,
                    )}
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]',
                          style.label,
                        )}
                      >
                        <span className={cn('h-1.5 w-1.5 rounded-full', style.dot)} />
                        {group.shortLabel}
                      </span>
                      <span className="font-mono text-[10px] text-[#94A3B8]">
                        {group.skills.length}{' '}
                        {group.skills.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>

                    <h3 className="mt-2 font-[var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]/90">
                      {group.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className={cn(
                            'rounded-md border px-2.5 py-1.5 text-xs font-medium transition-transform duration-150 hover:-translate-y-0.5',
                            style.badge,
                          )}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Visually distinct "Currently Exploring" strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mt-8 rounded-xl border border-dashed border-[#F0B429]/45 bg-gradient-to-r from-[#1A1008]/80 via-[#120A12]/85 to-[#0A1726]/80 p-6 backdrop-blur-sm"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-[#F0B429]" />
                <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                  Currently Exploring
                </h3>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                {TECHNICAL_APPROACH[0]}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CURRENTLY_EXPLORING.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F0B429]/40 bg-[#F0B429]/10 px-3 py-1.5 font-mono text-[11px] text-[#FDE68A]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F0B429]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-4 border-t border-white/10 pt-3.5 text-xs leading-relaxed text-[#94A3B8]">
            {TECHNICAL_APPROACH[1]}
          </p>
        </motion.div>

        <SealDivider label="03 / Skills" className="mt-16 sm:mt-20" />
      </div>
    </section>
  )
}
