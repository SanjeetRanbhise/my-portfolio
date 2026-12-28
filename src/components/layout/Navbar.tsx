import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Download, Github, Linkedin, Menu, X } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '../../data/profile'
import { SOCIAL_LINKS } from '../../data/social'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { KonohaLeafCrest } from '../motifs/KonohaLeafCrest'
import { SharinganEmblem } from '../motifs/SharinganEmblem'
import { cn } from '../../utils/cn'

interface NavbarProps {
  activeSection: string
  mangekyo: boolean
  tapCount: number
  onLeafTap: () => void
  onToggleMangekyo: () => void
  onRaijinFlash: () => void
}

const githubLink = SOCIAL_LINKS.find((l) => l.id === 'github')!
const linkedinLink = SOCIAL_LINKS.find((l) => l.id === 'linkedin')!

export function Navbar({
  activeSection,
  mangekyo,
  tapCount,
  onLeafTap,
  onToggleMangekyo,
  onRaijinFlash,
}: NavbarProps) {
  const scrollProgress = useScrollProgress()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const readyItems = NAV_ITEMS.filter((item) => item.ready)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-[#D9142B]/35 bg-[#0B060A]/90 backdrop-blur-md'
          : 'border-b border-white/[0.06] bg-[#0B060A]/55 backdrop-blur-sm',
      )}
    >
      {/* Flying Raijin scroll progress indicator */}
      <div aria-hidden="true" className="h-[2.5px] w-full bg-transparent">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#D9142B] via-[#F0B429] to-[#38BDF8] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[70px] max-w-6xl items-center justify-between px-4 sm:px-8"
      >
        {/* Hidden Leaf Village-inspired crest + brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onLeafTap}
            title="Hidden Leaf crest — tap 3× to awaken Mangekyō"
            aria-label="Hidden Leaf Village-inspired emblem. Tap three times to toggle Mangekyō mode."
            className="group relative flex cursor-pointer items-center justify-center rounded-lg transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <KonohaLeafCrest size={34} />
            {tapCount > 0 && !mangekyo && (
              <span className="absolute -bottom-1.5 flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className={cn(
                      'h-1 w-2.5 rounded-full transition-colors',
                      i < tapCount ? 'bg-[#F0B429]' : 'bg-white/20',
                    )}
                  />
                ))}
              </span>
            )}
          </button>

          <a href="#home" className="flex flex-col leading-none focus-visible:rounded">
            <span className="font-[var(--font-display)] text-sm font-bold tracking-tight text-[#F8FAFC] sm:text-[15px]">
              Sanjit Ranbhise<span className="text-[#FF1F3D]">.</span>
            </span>
            <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#F0B429]/90">
              Shinobi Dev · 07
            </span>
          </a>
        </div>

        {/* Desktop navigation + interactive Sharingan / Mangekyo switcher */}
        <div className="hidden items-center gap-1.5 md:flex">
          {readyItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative px-3 py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-[#F8FAFC]' : 'text-[#CBD5E1]/80 hover:text-[#F8FAFC]',
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#FF1F3D] via-[#F0B429] to-[#38BDF8]"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </a>
            )
          })}

          {/* Direct interactive Sharingan / Mangekyo toggle button */}
          <button
            type="button"
            onClick={onToggleMangekyo}
            aria-pressed={mangekyo}
            className={cn(
              'ml-2 inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] transition-all duration-200',
              mangekyo
                ? 'border-[#FF1F3D] bg-[#D9142B]/30 text-white shadow-[0_0_20px_rgba(255,31,61,0.45)]'
                : 'border-[#D9142B]/55 bg-[#1A080C]/85 text-[#FECDD3] hover:border-[#FF1F3D] hover:bg-[#D9142B]/25',
            )}
          >
            <SharinganEmblem size={20} mangekyo={mangekyo} glow={false} animateOrbit />
            <span>{mangekyo ? 'Mangekyō' : 'Sharingan'}</span>
          </button>

          <span className="mx-1.5 h-4 w-px bg-white/15" aria-hidden="true" />

          <a
            href={githubLink.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onRaijinFlash}
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-md text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-[#38BDF8]"
          >
            <Github className="h-[18px] w-[18px]" />
          </a>
          <a
            href={linkedinLink.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onRaijinFlash}
            aria-label="LinkedIn profile"
            className="flex h-9 w-9 items-center justify-center rounded-md text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-[#F0B429]"
          >
            <Linkedin className="h-[18px] w-[18px]" />
          </a>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeDownloadName}
            onClick={onRaijinFlash}
            className="raijin-btn ml-1.5 inline-flex items-center gap-2 rounded-md border border-[#F0B429]/65 bg-gradient-to-r from-[#B91C28] to-[#D9142B] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_24px_-6px_rgba(217,20,43,0.75)] transition-all duration-200 hover:border-[#FDE047]"
          >
            <Download className="h-3.5 w-3.5 text-[#FDE047]" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile controls: quick Sharingan toggle + menu */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleMangekyo}
            aria-label={mangekyo ? 'Switch to 3-tomoe Sharingan' : 'Activate Mangekyō mode'}
            aria-pressed={mangekyo}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D9142B]/65 bg-[#1A080C]"
          >
            <SharinganEmblem size={26} mangekyo={mangekyo} glow={false} animateOrbit />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-[#120C12] text-[#F8FAFC]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-[#D9142B]/40 bg-[#0B060A]/96 px-5 pb-5 pt-2 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {readyItems.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center justify-between rounded-md border px-3.5 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'border-[#D9142B]/55 bg-[#20080E] text-[#F8FAFC]'
                        : 'border-white/10 bg-[#140B12] text-[#CBD5E1]',
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      className={cn(
                        'h-2 w-2 rounded-full',
                        isActive ? 'bg-[#FF1F3D] shadow-[0_0_8px_#FF1F3D]' : 'bg-white/25',
                      )}
                    />
                  </a>
                )
              })}

              <button
                type="button"
                onClick={() => {
                  onToggleMangekyo()
                  setMobileOpen(false)
                }}
                className="flex cursor-pointer items-center justify-between rounded-md border border-[#D9142B]/55 bg-[#20080E] px-3.5 py-2.5 text-sm font-medium text-[#FECDD3]"
              >
                <span>{mangekyo ? 'Switch to 3-Tomoe Sharingan' : 'Awaken Mangekyō Mode'}</span>
                <SharinganEmblem size={22} mangekyo={mangekyo} glow={false} />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeDownloadName}
                onClick={() => {
                  onRaijinFlash()
                  setMobileOpen(false)
                }}
                className="raijin-btn inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#F0B429]/60 bg-[#D9142B] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4 text-[#FDE047]" />
                <span>Download Resume</span>
              </a>
              <a
                href={githubLink.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onRaijinFlash}
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#120C12] text-[#F8FAFC]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={linkedinLink.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onRaijinFlash}
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#120C12] text-[#F8FAFC]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
