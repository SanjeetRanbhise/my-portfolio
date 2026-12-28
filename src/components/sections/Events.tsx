
import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
} from 'motion/react'
import {
  CalendarDays,
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  X,
} from 'lucide-react'
import { EVENTS } from '../../data/events'
import { SectionHeader } from '../layout/SectionHeader'
import { SealDivider } from '../motifs/SealDivider'

interface LightboxState {
  eventTitle: string
  images: (typeof EVENTS)[number]['photos']
  activeIndex: number
}

const EASE = [0.22, 1, 0.36, 1] as const

export function Events() {
  const [lightbox, setLightbox] =
    useState<LightboxState | null>(null)

  const isLightboxOpen = lightbox !== null

  useEffect(() => {
    if (!isLightboxOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightbox(null)
      }

      if (event.key === 'ArrowRight') {
        setLightbox((current) => {
          if (!current) return current

          return {
            ...current,
            activeIndex:
              (current.activeIndex + 1) % current.images.length,
          }
        })
      }

      if (event.key === 'ArrowLeft') {
        setLightbox((current) => {
          if (!current) return current

          return {
            ...current,
            activeIndex:
              (current.activeIndex - 1 + current.images.length) %
              current.images.length,
          }
        })
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isLightboxOpen])

  const showPrevious = () => {
    setLightbox((current) => {
      if (!current) return current

      return {
        ...current,
        activeIndex:
          (current.activeIndex - 1 + current.images.length) %
          current.images.length,
      }
    })
  }

  const showNext = () => {
    setLightbox((current) => {
      if (!current) return current

      return {
        ...current,
        activeIndex:
          (current.activeIndex + 1) % current.images.length,
      }
    })
  }

  return (
    <section
      id="events"
      className="relative scroll-mt-24 py-24 sm:py-28"
    >
      {/* Subtle Shippuden atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-72 w-72 rounded-full bg-[#D9142B]/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="Field Log / Community"
          title="Events & Technical Activities"
          subtitle="A record of developer conferences, community experiences, workshops, and innovation events beyond the classroom."
          accent="gold"
        />

        <div className="mb-10 flex flex-wrap items-center gap-3">
          <span className="rounded-md border border-[#D9142B]/35 bg-[#D9142B]/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8A9A]">
            {EVENTS.length} documented events
          </span>
          <span className="rounded-md border border-[#38BDF8]/25 bg-[#38BDF8]/[0.06] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7DD3FC]">
            Developer community
          </span>
        </div>

        {/* Event timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-[#D9142B]/80 via-[#F0B429]/50 to-transparent"
          />

          <div className="space-y-7">
            {EVENTS.map((event, eventIndex) => (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min(eventIndex * 0.06, 0.24),
                  ease: EASE,
                }}
                className="relative pl-12"
              >
                {/* Timeline marker */}
                <div className="absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#FF1F3D]/55 bg-[#16080F] font-mono text-[10px] font-semibold text-[#FF7185] shadow-[0_0_22px_rgba(217,20,43,0.2)]">
                  {event.index}
                </div>

                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#100A14]/85 shadow-[0_16px_50px_-30px_rgba(0,0,0,0.95)] backdrop-blur-sm transition-colors duration-300 hover:border-[#D9142B]/35">
                  <div className="p-5 sm:p-7">
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-[#D9142B]/35 bg-[#D9142B]/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.15em] text-[#FF8A9A]">
                        {event.category}
                      </span>

                      {event.dateLabel && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#F0B429]">
                          <CalendarDays className="h-3 w-3" />
                          {event.dateLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="font-[var(--font-display)] text-xl font-semibold tracking-tight text-[#F8FAFC] sm:text-2xl">
                      {event.title}
                    </h3>

                    <p className="mt-3 max-w-3xl text-sm leading-7 text-[#CBD5E1]">
                      {event.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#94A3B8]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#FF7185]" />
                        {event.location}
                      </span>

                      {event.organizer && (
                        <span className="inline-flex items-center gap-1.5">
                          <Camera className="h-3.5 w-3.5 text-[#F0B429]" />
                          {event.organizer}
                        </span>
                      )}
                    </div>

                    {/* Event photo gallery */}
                    {event.photos.length > 0 ? (
                      <div className="mt-6">
                        <div className="mb-3 flex items-center gap-2">
                          <Camera className="h-3.5 w-3.5 text-[#F0B429]" />
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]">
                            Event Gallery · {event.photos.length} photos
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {event.photos.map((photo, photoIndex) => (
                            <button
                              key={photo.src}
                              type="button"
                              onClick={() =>
                                setLightbox({
                                  eventTitle: event.title,
                                  images: event.photos,
                                  activeIndex: photoIndex,
                                })
                              }
                              aria-label={`Open photo ${photoIndex + 1} from ${event.title}`}
                              aria-haspopup="dialog"
                              className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-[#09090B] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1F3D]"
                            >
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />

                              <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/35 group-hover:opacity-100">
                                <Camera className="h-5 w-5 text-white drop-shadow" />
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-6 flex items-center gap-3 rounded-lg border border-dashed border-white/15 bg-white/[0.02] p-4">
                        <Camera className="h-5 w-5 shrink-0 text-[#64748B]" />
                        <p className="text-xs leading-relaxed text-[#94A3B8]">
                          No event photographs are currently available in the archive.
                        </p>
                      </div>
                    )}

                    {event.linkedinUrl && (
                      <div className="mt-5 border-t border-white/[0.08] pt-4">
                        <a
                          href={event.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-medium text-[#7DD3FC] transition-colors hover:text-white"
                        >
                          View LinkedIn post
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <SealDivider
          label="05 / Field Log Complete"
          className="mt-16 sm:mt-20"
        />
      </div>

      {/* Photo lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.eventTitle} photo gallery`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050307]/95 p-4 backdrop-blur-md"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="relative w-full max-w-5xl rounded-xl border border-[#D9142B]/35 bg-[#100A14] p-3 shadow-[0_25px_100px_rgba(0,0,0,0.8)] sm:p-5"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F0B429]">
                    Field Photograph
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-white sm:text-base">
                    {lightbox.eventTitle}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close photo viewer"
                  className="rounded-lg border border-white/10 p-2 text-[#CBD5E1] transition-colors hover:border-[#FF1F3D]/60 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex min-h-[240px] items-center justify-center rounded-lg bg-black/40">
                <img
                  key={lightbox.images[lightbox.activeIndex].src}
                  src={lightbox.images[lightbox.activeIndex].src}
                  alt={lightbox.images[lightbox.activeIndex].alt}
                  className="max-h-[70vh] max-w-full rounded-md object-contain"
                />

                {lightbox.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Previous photograph"
                      className="absolute left-2 rounded-full border border-white/20 bg-black/65 p-2 text-white transition-colors hover:border-[#F0B429] hover:text-[#FDE047] sm:left-4"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>

                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photograph"
                      className="absolute right-2 rounded-full border border-white/20 bg-black/65 p-2 text-white transition-colors hover:border-[#F0B429] hover:text-[#FDE047] sm:right-4"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#94A3B8]">
                <span>
                  {lightbox.activeIndex + 1} / {lightbox.images.length}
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
