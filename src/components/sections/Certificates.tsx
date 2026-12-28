
import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Award,
  CalendarDays,
  Download,
  ExternalLink,
  FileBadge,
  Search,
  X,
} from 'lucide-react'

import { CERTIFICATES } from '../../data/certificates'
import { SectionHeader } from '../layout/SectionHeader'
import { SealDivider } from '../motifs/SealDivider'

const EASE = [0.22, 1, 0.36, 1] as const

export function Certificates() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedCertificate, setSelectedCertificate] =
    useState<(typeof CERTIFICATES)[number] | null>(null)

  const categories = useMemo(
    () => [
      'All',
      ...Array.from(
        new Set(CERTIFICATES.map((certificate) => certificate.category)),
      ),
    ],
    [],
  )

  const filteredCertificates = useMemo(() => {
    const query = search.trim().toLowerCase()

    return CERTIFICATES.filter((certificate) => {
      const matchesCategory =
        activeCategory === 'All' ||
        certificate.category === activeCategory

      const searchableText = [
        certificate.title,
        certificate.issuer,
        certificate.credentialId ?? '',
        certificate.category,
      ]
        .join(' ')
        .toLowerCase()

      return matchesCategory && searchableText.includes(query)
    })
  }, [search, activeCategory])

  useEffect(() => {
    if (!selectedCertificate) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCertificate(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedCertificate])

  return (
    <section
      id="certificates"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-32 h-80 w-80 rounded-full bg-[#D9142B]/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <SectionHeader
          index="07"
          eyebrow="Credentials / Achievements"
          title="Certificates & Achievements"
          subtitle="A collection of professional certifications, technical workshops, hackathon participation, and learning milestones."
          accent="gold"
        />

        {/* Gallery summary */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-[#F0B429]" />
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#CBD5E1]">
              Verified Certificate Archive
            </span>
          </div>

          <span className="rounded-md border border-[#F0B429]/30 bg-[#F0B429]/[0.06] px-3 py-1.5 font-mono text-[10px] text-[#FDE68A]">
            {filteredCertificates.length} / {CERTIFICATES.length} certificates
          </span>
        </div>

        {/* Search */}
        <div className="relative mb-5">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search certificates, issuers, or credential IDs..."
            aria-label="Search certificates"
            className="w-full rounded-lg border border-white/10 bg-[#100A14]/90 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition-colors placeholder:text-[#64748B] focus:border-[#F0B429]/60"
          />
        </div>

        {/* Dynamic category filters */}
        <div className="mb-9 flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category

            const count =
              category === 'All'
                ? CERTIFICATES.length
                : CERTIFICATES.filter(
                    (certificate) => certificate.category === category,
                  ).length

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`rounded-md border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-all ${
                  isActive
                    ? 'border-[#F0B429]/60 bg-[#F0B429]/10 text-[#FDE68A]'
                    : 'border-white/10 bg-[#100A14] text-[#A1A1AA] hover:border-[#D9142B]/45 hover:text-white'
                }`}
              >
                {category} <span className="ml-1 opacity-70">{count}</span>
              </button>
            )
          })}
        </div>

        {/* Certificate cards */}
        {filteredCertificates.length > 0 ? (
          <motion.div
            layout
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredCertificates.map((certificate, index) => (
                <motion.article
                  key={certificate.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(index * 0.035, 0.18),
                    ease: EASE,
                  }}
                  className="group overflow-hidden rounded-xl border border-white/10 bg-[#100A14]/90 transition-colors duration-300 hover:border-[#F0B429]/45"
                >
                  {/* Certificate thumbnail */}
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(certificate)}
                    aria-label={`Preview ${certificate.title}`}
                    aria-haspopup="dialog"
                    className="relative block aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#09090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F0B429]"
                  >
                    <img
                      src={certificate.thumbnail}
                      alt={`${certificate.title} certificate preview`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.025]"
                    />

                    <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/45 group-hover:opacity-100">
                      <span className="rounded-md border border-white/30 bg-black/70 px-4 py-2 text-xs font-medium text-white">
                        Preview Certificate
                      </span>
                    </span>
                  </button>

                  <div className="p-5">
                    <span className="inline-block rounded-md border border-[#D9142B]/30 bg-[#D9142B]/[0.08] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#FF8A9A]">
                      {certificate.category}
                    </span>

                    <h3 className="mt-3 line-clamp-2 text-base font-semibold leading-snug text-white">
                      {certificate.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                      {certificate.issuer}
                    </p>

                    <div className="mt-3 flex items-center gap-2 text-[11px] text-[#F0B429]">
                      <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                      {certificate.date}
                    </div>

                    {certificate.credentialId && (
                      <div className="mt-3 rounded-md border border-white/[0.08] bg-black/20 p-2.5">
                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#64748B]">
                          Credential ID
                        </p>
                        <p className="mt-1 break-all font-mono text-[11px] text-[#CBD5E1]">
                          {certificate.credentialId}
                        </p>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate(certificate)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#F0B429]/40 bg-[#F0B429]/[0.07] px-3 py-2.5 text-xs font-medium text-[#FDE68A] transition-colors hover:border-[#F0B429] hover:bg-[#F0B429]/15"
                      >
                        <FileBadge className="h-3.5 w-3.5" />
                        Preview
                      </button>

                      <a
                        href={certificate.pdf}
                        download
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#38BDF8]/50 hover:text-white"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-xl border border-dashed border-white/15 bg-[#100A14]/60 px-6 py-16 text-center">
            <Search className="mx-auto h-8 w-8 text-[#64748B]" />
            <h3 className="mt-4 font-semibold text-white">
              No certificates found
            </h3>
            <p className="mt-2 text-sm text-[#94A3B8]">
              Try another search term or select a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setActiveCategory('All')
              }}
              className="mt-5 rounded-md border border-[#F0B429]/40 px-4 py-2 text-xs text-[#FDE68A] hover:bg-[#F0B429]/10"
            >
              Clear filters
            </button>
          </div>
        )}

        <SealDivider
          label="07 / Credentials Archive"
          className="mt-16 sm:mt-20"
        />
      </div>

      {/* PDF preview modal */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate preview: ${selectedCertificate.title}`}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#050307]/95 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setSelectedCertificate(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#F0B429]/35 bg-[#100A14] shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 p-4 sm:p-5">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#F0B429]">
                    Certificate Archive
                  </p>
                  <h3 className="mt-1 truncate text-sm font-semibold text-white sm:text-base">
                    {selectedCertificate.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    {selectedCertificate.issuer}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCertificate(null)}
                  aria-label="Close certificate preview"
                  className="shrink-0 rounded-lg border border-white/10 p-2 text-[#CBD5E1] hover:border-[#FF1F3D]/50 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="min-h-[280px] flex-1 bg-[#09090B] sm:min-h-[400px]">
                <iframe
                  key={selectedCertificate.id}
                  src={`${selectedCertificate.pdf}#toolbar=1&navpanes=0`}
                  title={`${selectedCertificate.title} PDF`}
                  className="h-[65vh] min-h-[350px] w-full border-0 sm:h-[70vh]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-4">
                <span className="font-mono text-[10px] text-[#94A3B8]">
                  {selectedCertificate.date}
                </span>

                <div className="flex gap-2">
                  <a
                    href={selectedCertificate.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-white/15 px-3 py-2.5 text-xs text-[#CBD5E1] hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open PDF
                  </a>

                  <a
                    href={selectedCertificate.pdf}
                    download
                    className="inline-flex items-center gap-2 rounded-md border border-[#F0B429]/45 bg-[#F0B429]/10 px-3 py-2.5 text-xs text-[#FDE68A] hover:bg-[#F0B429]/20"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
