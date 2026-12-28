import { motion } from 'motion/react'
import { Compass, GraduationCap, HeartHandshake, Sparkles } from 'lucide-react'
import { ABOUT_DATA } from '../../data/about'
import { SectionHeader } from '../layout/SectionHeader'
import { KonohaLeafCrest } from '../motifs/KonohaLeafCrest'
import { SealDivider } from '../motifs/SealDivider'

const EASE = [0.22, 1, 0.36, 1] as const

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div id="about-heading">
          <SectionHeader
            index="02"
            eyebrow="Shinobi Scroll"
            title="About Me"
            subtitle="Driven by curiosity, continuous learning, and building practical software that creates real-world impact."
            accent="gold"
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left — Narrative & My Approach tenets */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 rounded-xl border border-white/10 bg-[#120A10]/78 p-6 backdrop-blur-sm sm:p-8">
              {ABOUT_DATA.introduction.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-[15.5px] leading-relaxed text-[#E2E8F0] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* My Approach — numbered ninja tenets */}
            <div className="rounded-xl border border-white/10 bg-[#0E0912]/78 p-6 backdrop-blur-sm sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <Compass className="h-4 w-4 text-[#F0B429]" />
                <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                  My Approach
                </h3>
              </div>

              <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ABOUT_DATA.approach.map((principle, idx) => (
                  <li
                    key={principle}
                    className="group flex items-start gap-3 rounded-lg border border-white/[0.08] bg-[#160D14]/70 px-3.5 py-3 transition-colors hover:border-[#D9142B]/50"
                  >
                    <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#FF4D6D]">
                      0{idx + 1}
                    </span>
                    <span className="text-sm leading-snug text-[#F1F5F9]">
                      {principle}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>

          {/* Right — Academy Card (Education, Interests, Beyond Coding, Focus) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="space-y-6 lg:col-span-5"
          >
            {/* Education Card styled with subtle Hidden Leaf Crest */}
            <div className="relative overflow-hidden rounded-xl border border-[#D9142B]/40 bg-gradient-to-br from-[#19080E]/92 via-[#120A12]/90 to-[#0B1320]/90 p-6 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#D9142B]/18 blur-2xl"
              />
              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-[#F0B429]" />
                  <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                    Education
                  </h3>
                </div>
                <KonohaLeafCrest size={26} />
              </div>

              <div className="relative mt-5 space-y-3 border-t border-white/10 pt-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0B429]">
                    Degree &amp; Branch
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                    {ABOUT_DATA.education.degree}
                  </p>
                  <p className="text-sm text-[#CBD5E1]">
                    {ABOUT_DATA.education.branch}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#38BDF8]">
                      Academic Year
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                      {ABOUT_DATA.education.academicYear}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FB7185]">
                      Institution
                    </p>
                    <p className="mt-1 text-sm leading-snug text-[#F1F5F9]">
                      {ABOUT_DATA.education.institution}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Areas of Interest */}
            <div className="rounded-xl border border-white/10 bg-[#100A14]/82 p-6 backdrop-blur-sm">
              <div className="mb-3.5 flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-[#38BDF8]" />
                <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                  Areas of Interest
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {ABOUT_DATA.areasOfInterest.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-white/12 bg-[#1A1018]/90 px-2.5 py-1.5 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/60 hover:text-white"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Beyond Coding & Current Focus */}
            <div className="rounded-xl border border-white/10 bg-[#0D101B]/82 p-6 backdrop-blur-sm">
              <div className="mb-3 flex items-center gap-2.5">
                <HeartHandshake className="h-4 w-4 text-[#FF4D6D]" />
                <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                  Beyond Coding
                </h3>
              </div>
              <div className="space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                {ABOUT_DATA.beyondCoding.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              <div className="mt-4 border-t border-white/10 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F0B429]">
                  Current Focus
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F1F5F9]">
                  {ABOUT_DATA.currentFocus}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <SealDivider label="02 / About" className="mt-16 sm:mt-20" />
      </div>
    </section>
  )
}
