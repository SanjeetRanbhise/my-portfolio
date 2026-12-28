import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  AlertCircle,
  ArrowRight,
  ChevronRight,
  UserCheck,
  Github,
  Globe,
  ExternalLink,
} from 'lucide-react'
import { FEATURED_PROJECTS } from '../../data/projects'
import type { ProjectItem } from '../../types/portfolio'
import { SectionHeader } from '../layout/SectionHeader'
import { ProjectModal } from '../ui/ProjectModal'
import { AkatsukiCloud } from '../motifs/AkatsukiCloud'
import { SealDivider } from '../motifs/SealDivider'
import { cn } from '../../utils/cn'

interface ProjectsProps {
  onRaijinFlash: () => void
}

const EASE = [0.22, 1, 0.36, 1] as const

export function Projects({ onRaijinFlash }: ProjectsProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const [swachhRole, setSwachhRole] = useState<string>('citizen')

  const openCaseStudy = (project: ProjectItem) => {
    onRaijinFlash()
    setActiveProject(project)
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 py-20 sm:py-28"
    >
      {/* Subtle Akatsuki cloud accent behind Projects band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-16 hidden opacity-20 lg:block"
      >
        <AkatsukiCloud width={220} flip opacity={0.85} />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div id="projects-heading">
          <SectionHeader
            index="04"
            eyebrow="Featured Builds"
            title="Projects"
            subtitle="Two real-world civic technology builds highlighting full-stack engineering and AI/ML integration—with accurate individual attribution."
            accent="crimson"
          />
        </div>

        <div className="space-y-10">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isCrimson = project.accent === 'crimson'
            const activeRolePanel = project.rolePanels?.find(
              (r) => r.id === swachhRole,
            )

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE }}
                className={cn(
                  'group relative overflow-hidden rounded-2xl border bg-[#100910]/88 backdrop-blur-sm transition-colors duration-300',
                  isCrimson
                    ? 'border-[#D9142B]/35 hover:border-[#FF1F3D]/70'
                    : 'border-[#38BDF8]/35 hover:border-[#38BDF8]/70',
                )}
              >
                {/* Top chakra accent rail */}
                <div
                  aria-hidden="true"
                  className={cn(
                    'h-[2px] w-full bg-gradient-to-r',
                    isCrimson
                      ? 'from-[#FF1F3D] via-[#F0B429] to-transparent'
                      : 'from-[#38BDF8] via-[#F0B429] to-transparent',
                  )}
                />

                <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                  {/* Screenshot side */}
                  <div
                    className={cn(
                      'lg:col-span-6',
                      idx % 2 === 1 && 'lg:order-2',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => openCaseStudy(project)}
                      aria-label={`Open full case study for ${project.title}`}
                      className="group/img relative block w-full cursor-pointer overflow-hidden rounded-xl border border-white/12 bg-[#16121A] text-left shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)]"
                    >
                      <img
                        src={project.image.src}
                        alt={project.image.alt}
                        className="aspect-[16/9.2] w-full object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#090409]/70 via-transparent to-transparent opacity-80 transition-opacity group-hover/img:opacity-60"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0B060A]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[#F8FAFC] backdrop-blur-md">
                        Inspect Case Study
                        <ChevronRight className="h-3 w-3 text-[#F0B429]" />
                      </span>
                    </button>

                    {/* Compact flow strip directly beneath screenshot */}
                    {project.lifecycleSteps && (
                      <div className="mt-4 flex flex-wrap items-center gap-1.5">
                        {project.lifecycleSteps.map((step, stepIdx) => (
                          <div
                            key={step.label}
                            className="flex items-center gap-1.5"
                          >
                            <span
                              className={cn(
                                'rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em]',
                                isCrimson
                                  ? 'border-[#D9142B]/35 bg-[#D9142B]/12 text-[#FECDD3]'
                                  : 'border-[#38BDF8]/35 bg-[#0EA5E9]/12 text-[#BAE6FD]',
                              )}
                            >
                              {step.label}
                            </span>
                            {stepIdx < project.lifecycleSteps!.length - 1 && (
                              <ArrowRight className="h-3 w-3 text-[#F0B429]/70" />
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Content side */}
                  <div
                    className={cn(
                      'flex flex-col lg:col-span-6',
                      idx % 2 === 1 && 'lg:order-1',
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#F0B429]">
                        PROJECT {project.index}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-white/30" />
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#CBD5E1]">
                        {project.projectType}
                      </span>
                    </div>

                    <h3 className="mt-2 font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#CBD5E1]">
                      {project.subtitle}
                    </p>

                    {/* Individual Contribution Badge */}
                    <div
                      className={cn(
                        'mt-4 rounded-lg border px-3.5 py-2.5',
                        isCrimson
                          ? 'border-[#D9142B]/40 bg-[#1B090F]/80'
                          : 'border-[#38BDF8]/40 bg-[#0A1828]/80',
                      )}
                    >
                      <p
                        className={cn(
                          'flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]',
                          isCrimson ? 'text-[#FF4D6D]' : 'text-[#38BDF8]',
                        )}
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        My Role: {project.roleTitle}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#E2E8F0]">
                        {project.roleSummary}
                      </p>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                      {project.overview}
                    </p>

                    {/* Interactive Role Explorer (SwachhDoot only) */}
                    {project.rolePanels && activeRolePanel && (
                      <div className="mt-5 rounded-xl border border-white/10 bg-[#150C14]/85 p-3.5">
                        <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                          {project.rolePanels.map((panel) => {
                            const selected = panel.id === swachhRole
                            return (
                              <button
                                key={panel.id}
                                type="button"
                                onClick={() => setSwachhRole(panel.id)}
                                className={cn(
                                  'cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] transition-colors',
                                  selected
                                    ? 'border-[#FF1F3D]/70 bg-[#D9142B]/25 text-white'
                                    : 'border-white/10 bg-white/[0.03] text-[#94A3B8] hover:text-white',
                                )}
                              >
                                {panel.label}
                              </button>
                            )
                          })}
                        </div>
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeRolePanel.id}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                          >
                            <p className="text-xs text-[#E2E8F0]">
                              {activeRolePanel.summary}
                            </p>
                            <ul className="mt-2 space-y-1 text-[11.5px] text-[#CBD5E1]">
                              {activeRolePanel.capabilities.map((cap) => (
                                <li key={cap} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F0B429]" />
                                  <span>{cap}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    )}

                    {/* CiviSense honest prototype note */}
                    {project.disclaimer && (
                      <div className="mt-4 flex items-start gap-2 rounded-md border border-[#F0B429]/35 bg-[#F0B429]/[0.08] px-3 py-2 text-[11.5px] leading-relaxed text-[#FDE68A]">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F0B429]" />
                        <span>{project.disclaimer}</span>
                      </div>
                    )}

                    {/* Tech stack tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-[#E2E8F0]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Primary action */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openCaseStudy(project)}
                        className={cn(
                          'raijin-btn inline-flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5',
                          isCrimson
                            ? 'border-[#F0B429]/60 bg-gradient-to-r from-[#B91C28] to-[#D9142B] hover:border-[#FDE047]'
                            : 'border-[#38BDF8]/65 bg-gradient-to-r from-[#0369A1] to-[#0284C7] hover:border-[#7DD3FC]',
                        )}
                      >
                        <span>View Case Study</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white transition-all hover:border-[#F0B429] hover:bg-white/10"
                        >
                        <Github className="h-4 w-4" />
                        GitHub
                        <ExternalLink className="h-3 w-3" />
                        </a>
                      )}

{project.liveUrl && (
  <a
    href={project.liveUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 rounded-md border border-[#22C55E]/40 bg-[#22C55E]/10 px-4 py-2.5 text-sm text-[#86EFAC] transition-all hover:border-[#22C55E]"
  >
    <Globe className="h-4 w-4" />
    Live Demo
    <ExternalLink className="h-3 w-3" />
  </a>
)}

{project.liveStatusNote && (
  <span className="font-mono text-[10px] text-[#94A3B8]">
    {project.liveStatusNote}
  </span>
)}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Clean Stage 2 boundary note */}
        <SealDivider label="04 / Projects" className="mt-16 sm:mt-20" />
        <p className="mt-5 text-center font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#94A3B8]">
          Stage 2 complete · Next sections awaiting review: Events · Cybersecurity · Certificates · Contact
        </p>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
