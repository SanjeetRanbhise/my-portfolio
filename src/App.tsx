import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { X } from 'lucide-react'
import { AtmosphericBackdrop } from './components/motifs/AtmosphericBackdrop'
import { SharinganEmblem } from './components/motifs/SharinganEmblem'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { Events } from './components/sections/Events'
import { Cybersecurity } from './components/sections/Cybersecurity'
import { Certificates } from './components/sections/Certificates'
import { Contact } from './components/sections/Contact'
import { useMangekyoEasterEgg } from './hooks/useMangekyoEasterEgg'
import { useActiveSection } from './hooks/useActiveSection'
import { NAV_ITEMS } from './data/profile'
import { cn } from './utils/cn'

const READY_SECTION_IDS = NAV_ITEMS.filter((i) => i.ready).map((i) => i.id)

export function App() {
  const activeSection = useActiveSection(READY_SECTION_IDS)
  const {
    unlocked,
    tapCount,
    pulseKey,
    raijinKey,
    toast,
    dismissToast,
    registerLeafTap,
    toggleMangekyo,
    triggerRaijinFlash,
    triggerKakashiEgg,
  } = useMangekyoEasterEgg()

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#F8FAFC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#D9142B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <AtmosphericBackdrop
          mangekyo={unlocked}
          pulseKey={pulseKey}
          raijinKey={raijinKey}
        />

        <Navbar
          activeSection={activeSection}
          mangekyo={unlocked}
          tapCount={tapCount}
          onLeafTap={registerLeafTap}
          onToggleMangekyo={toggleMangekyo}
        />

        <main id="main-content">
          <Hero
            mangekyo={unlocked}
            onToggleMangekyo={toggleMangekyo}
            onRaijinFlash={triggerRaijinFlash}
            onKakashiEgg={triggerKakashiEgg}
          />
          <About />
          <Skills />
          <Projects onRaijinFlash={triggerRaijinFlash} />
          <Events />
          <Cybersecurity />
          <Certificates />
          <Contact />
        </main>

        {/* Rewarding Shippuden easter-egg notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3.5 rounded-lg border bg-[#12080E]/96 px-4 py-3 text-xs text-[#F8FAFC] shadow-[0_16px_50px_-10px_rgba(0,0,0,0.92)] backdrop-blur-md',
                toast.tone === 'crimson' && 'border-[#FF1F3D]/70',
                toast.tone === 'gold' && 'border-[#F0B429]/65',
                toast.tone === 'blue' && 'border-[#38BDF8]/65',
              )}
            >
              <SharinganEmblem size={30} mangekyo={unlocked} animateOrbit />
              <div className="leading-relaxed">
                <p
                  className={cn(
                    'font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em]',
                    toast.tone === 'crimson' && 'text-[#FF4D6D]',
                    toast.tone === 'gold' && 'text-[#FDE047]',
                    toast.tone === 'blue' && 'text-[#7DD3FC]',
                  )}
                >
                  {toast.eyebrow}
                </p>
                <p className="mt-0.5 text-[#F1F5F9]">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={dismissToast}
                aria-label="Dismiss notification"
                className="ml-auto rounded p-1 text-[#94A3B8] transition-colors hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
