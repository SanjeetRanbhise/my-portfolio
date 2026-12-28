import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, ArrowRight, CheckCircle2, Layers, UserCheck, X } from 'lucide-react'
import type { ProjectItem } from '../../types/portfolio'
import { FlyingRaijinSeal } from '../motifs/FlyingRaijinSeal'
import { cn } from '../../utils/cn'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

const EASE = [0.22, 1, 0.36, 1] as const

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#060307]/86 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              'relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border bg-[#0F0910] shadow-[0_32px_100px_rgba(0,0,0,0.95)]',
              project.accent === 'crimson'
                ? 'border-[#D9142B]/55'
                : 'border-[#38BDF8]/50',
            )}
          >
            {/* Sticky modal header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0F0910]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <FlyingRaijinSeal
                  size={24}
                  accent={project.accent === 'crimson' ? 'crimson' : 'blue'}
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0B429]">
                    Case Study {project.index} · {project.projectType}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="font-[var(--font-display)] text-lg font-bold text-[#F8FAFC] sm:text-xl"
                  >
                    {project.title} — {project.subtitle}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#CBD5E1] transition-colors hover:border-[#FF1F3D] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-7 p-6 sm:p-8">
              {/* Screenshot */}
              <div className="overflow-hidden rounded-xl border border-white/12 bg-[#16121A]">
                <img
                  src={project.image.src}
                  alt={project.image.alt}
                  className="aspect-[16/9.2] w-full object-cover object-top"
                />
              </div>

              {/* Overview + Problem / Objective */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#150D15]/80 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0B429]">
                    Overview
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
                    {project.overview}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#150D15]/80 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#38BDF8]">
                    {project.problemStatement ? 'Problem Statement' : 'Project Objective'}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
                    {project.problemStatement ?? project.objective}
                  </p>
                </div>
              </div>

              {project.disclaimer && (
                <div className="flex items-start gap-3 rounded-lg border border-[#F0B429]/40 bg-[#F0B429]/10 px-4 py-3 text-xs leading-relaxed text-[#FDE68A]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B429]" />
                  <span>{project.disclaimer}</span>
                </div>
              )}

              {/* Lifecycle / Architecture flow */}
              {project.lifecycleSteps && (
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[#F0B429]" />
                    <h4 className="font-[var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                      {project.id === 'swachhdoot'
                        ? 'Complaint Resolution Lifecycle'
                        : 'AI/ML Prediction Flow'}
                    </h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.lifecycleSteps.map((step, i) => (
                      <div key={step.label} className="flex items-center gap-2">
                        <div className="rounded-lg border border-white/12 bg-[#180F18] px-3.5 py-2">
                          <p className="font-mono text-[11px] font-semibold text-[#F8FAFC]">
                            {step.label}
                          </p>
                          <p className="text-[11px] text-[#94A3B8]">{step.caption}</p>
                        </div>
                        {i < project.lifecycleSteps!.length - 1 && (
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#F0B429]" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contributions & Key Features */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div
                  className={cn(
                    'rounded-xl border p-5',
                    project.accent === 'crimson'
                      ? 'border-[#D9142B]/40 bg-[#1B090F]/75'
                      : 'border-[#38BDF8]/40 bg-[#0A1828]/75',
                  )}
                >
                  <div className="mb-3 flex items-center gap-2">
                    <UserCheck
                      className={cn(
                        'h-4 w-4',
                        project.accent === 'crimson' ? 'text-[#FF4D6D]' : 'text-[#38BDF8]',
                      )}
                    />
                    <h4 className="font-[var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                      My Contribution — {project.roleTitle}
                    </h4>
                  </div>
                  <ul className="space-y-2 text-sm text-[#E2E8F0]">
                    {project.contributions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={cn(
                            'mt-0.5 h-3.5 w-3.5 shrink-0',
                            project.accent === 'crimson'
                              ? 'text-[#FF4D6D]'
                              : 'text-[#38BDF8]',
                          )}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#150D15]/80 p-5">
                  <h4 className="mb-3 font-[var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                    Key Features
                  </h4>
                  <ul className="space-y-2 text-sm text-[#CBD5E1]">
                    {project.keyFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F0B429]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technology stack breakdown */}
              <div className="border-t border-white/10 pt-5">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                  Technology Stack
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.stackGroups.map((group) => (
                    <div
                      key={group.label}
                      className="rounded-lg border border-white/10 bg-[#140C14] p-3.5"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F0B429]">
                        {group.label}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/12 bg-white/5 px-2 py-0.5 text-xs text-[#F1F5F9]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
