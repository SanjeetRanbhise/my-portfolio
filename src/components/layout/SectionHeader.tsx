import { motion } from 'motion/react'
import { FlyingRaijinSeal } from '../motifs/FlyingRaijinSeal'

interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  subtitle?: string
  accent?: 'crimson' | 'blue' | 'gold'
}

const EASE = [0.22, 1, 0.36, 1] as const

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  accent = 'crimson',
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.48, ease: EASE }}
      className="mb-12 max-w-2xl"
    >
      <div className="mb-3 flex items-center gap-2.5">
        <FlyingRaijinSeal size={22} accent={accent} />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#F0B429]">
          {index}
        </span>
        <span className="h-px w-6 bg-white/20" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#CBD5E1]">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-[var(--font-display)] text-3xl font-bold tracking-[-0.025em] text-[#F8FAFC] sm:text-4xl lg:text-[42px]">
        {title}
      </h2>

      <div className="mt-4 h-[2.5px] w-32 rounded-full bg-gradient-to-r from-[#FF1F3D] via-[#F0B429] to-[#38BDF8]" />

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
