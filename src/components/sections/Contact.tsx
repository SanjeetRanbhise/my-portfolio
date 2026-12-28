
import { useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  ShieldCheck,
} from 'lucide-react'

import { SOCIAL_LINKS } from '../../data/social'
import type { SocialLink } from '../../types/portfolio'
import { SectionHeader } from '../layout/SectionHeader'
import { SealDivider } from '../motifs/SealDivider'
import { SharinganEmblem } from '../motifs/SharinganEmblem'

const EASE = [0.22, 1, 0.36, 1] as const

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  const iconClass = 'h-5 w-5'

  switch (id) {
    case 'github':
      return <Github className={iconClass} />
    case 'linkedin':
      return <Linkedin className={iconClass} />
    case 'instagram':
      return <Instagram className={iconClass} />
    case 'cyberguard':
      return <ShieldCheck className={iconClass} />
    case 'email':
      return <Mail className={iconClass} />
  }
}

export function Contact() {
  const [copyStatus, setCopyStatus] = useState<
    'idle' | 'copied' | 'error'
  >('idle')

  const email = SOCIAL_LINKS.find((link) => link.id === 'email')

  const socialProfiles = SOCIAL_LINKS.filter(
    (link) => link.id !== 'email',
  )

  const copyEmail = async () => {
    if (!email) return

    try {
      await navigator.clipboard.writeText(email.handle)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28"
    >
      {/* Naruto-inspired background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#D9142B]/[0.08] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-16 h-80 w-80 rounded-full bg-[#0EA5E9]/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <SectionHeader
          index="08"
          eyebrow="Open Channel / Let's Connect"
          title="Let's Connect"
          subtitle="Have an opportunity, a project idea, or simply want to discuss technology? I'd be happy to connect."
          accent="gold"
        />

        {/* Main contact introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="relative overflow-hidden rounded-2xl border border-[#D9142B]/35 bg-gradient-to-br from-[#1B0810] via-[#100A14] to-[#09131D] p-6 sm:p-9"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 -top-8 opacity-[0.12]"
          >
            <SharinganEmblem
              size={220}
              mangekyo
              glow={false}
              animateOrbit
            />
          </div>

          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/[0.07] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#86EFAC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]" />
              Open to Opportunities & Collaborations
            </span>

            <h3 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let's build something
              <span className="text-[#FF7185]"> meaningful.</span>
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#CBD5E1] sm:text-base">
              I'm interested in software development opportunities,
              collaborative projects, developer communities, and
              conversations around Full-Stack Development, AI/ML,
              Cloud Computing, and Cybersecurity.
            </p>

            {email && (
              <a
                href={email.href}
                className="mt-7 inline-flex items-center gap-2 rounded-lg border border-[#F0B429]/60 bg-gradient-to-r from-[#B91C28] to-[#D9142B] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-8px_rgba(217,20,43,0.7)] transition-all hover:border-[#FDE047] hover:shadow-[0_0_28px_-5px_rgba(217,20,43,0.8)]"
              >
                <Mail className="h-4 w-4 text-[#FDE047]" />
                Send Me an Email
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </motion.div>

        {/* Social profile cards */}
        <div className="mt-12">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F0B429]">
                Communication Channels
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">
                Find Me Online
              </h3>
            </div>

            <SharinganEmblem
              size={34}
              mangekyo={false}
              glow={false}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {socialProfiles.map((profile, index) => (
              <motion.a
                key={profile.id}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.07,
                  ease: EASE,
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex min-h-[170px] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#100A14]/85 p-5 transition-colors duration-300 hover:border-[#D9142B]/45 hover:bg-[#170C15]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D9142B]/25 bg-[#D9142B]/[0.08] text-[#FF7185] transition-colors group-hover:border-[#FF1F3D]/50 group-hover:bg-[#D9142B]/15">
                    <SocialIcon id={profile.id} />
                  </span>

                  <ExternalLink className="h-4 w-4 text-[#64748B] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F0B429]" />
                </div>

                <h4 className="mt-5 text-base font-semibold text-white">
                  {profile.label}
                </h4>

                <p className="mt-1 break-all font-mono text-[10px] text-[#F0B429]">
                  {profile.handle}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                  {profile.description}
                </p>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Email and copy interaction */}
        {email && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mt-10 rounded-xl border border-[#38BDF8]/25 bg-gradient-to-r from-[#0C1720] via-[#100A14] to-[#160910] p-5 sm:p-7"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#7DD3FC]" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-[#7DD3FC]">
                    Direct Contact
                  </p>
                </div>

                <p className="mt-3 break-all text-lg font-semibold text-white sm:text-xl">
                  {email.handle}
                </p>

                <p className="mt-1 text-xs text-[#94A3B8]">
                  Available for professional communication and collaborations.
                </p>
              </div>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#38BDF8]/35 bg-[#0EA5E9]/[0.08] px-4 py-3 text-sm font-medium text-[#BAE6FD] transition-all hover:border-[#38BDF8]/70 hover:bg-[#0EA5E9]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                {copyStatus === 'copied' ? (
                  <>
                    <Check className="h-4 w-4 text-[#86EFAC]" />
                    Email Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Email
                  </>
                )}
              </button>
            </div>

            <p
              role="status"
              aria-live="polite"
              className="mt-3 min-h-4 text-xs text-[#86EFAC]"
            >
              {copyStatus === 'copied' &&
                'Email address copied to clipboard.'}

              {copyStatus === 'error' &&
                'Clipboard access was unavailable. You can select and copy the email address above.'}
            </p>
          </motion.div>
        )}

        {/* Closing identity */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-[var(--font-display)] text-lg font-bold text-white">
                Sanjit Ranbhise
                <span className="text-[#FF1F3D]">.</span>
              </p>

              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#F0B429]">
                Shinobi Dev · 07
              </p>
            </div>

            <p className="max-w-md text-xs leading-relaxed text-[#94A3B8]">
              Building practical software with curiosity, continuous
              learning, and calm precision.
            </p>

            <a
              href="#home"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 px-4 py-2.5 text-xs text-[#CBD5E1] transition-colors hover:border-[#D9142B]/50 hover:text-white"
            >
              Back to Top
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-8 text-center font-mono text-[9px] uppercase tracking-[0.15em] text-[#64748B]">
            © {new Date().getFullYear()} Sanjit Sanjay Ranbhise · Crafted with purpose.
          </p>
        </div>

        <SealDivider
          label="08 / Connection Established"
          className="mt-12"
        />
      </div>
    </section>
  )
}
