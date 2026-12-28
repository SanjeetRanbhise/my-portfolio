import { useCallback, useEffect, useRef, useState } from 'react'

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

export interface ToastNotice {
  eyebrow: string
  message: string
  tone: 'crimson' | 'gold' | 'blue'
}

export function useMangekyoEasterEgg() {
  const [unlocked, setUnlocked] = useState(false)
  const [tapCount, setTapCount] = useState(0)
  const [pulseKey, setPulseKey] = useState(0)
  const [raijinKey, setRaijinKey] = useState(0)
  const [toast, setToast] = useState<ToastNotice | null>(null)

  const tapCountRef = useRef(0)
  const unlockedRef = useRef(false)
  const tapTimerRef = useRef<number | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const konamiIndexRef = useRef(0)

  const showToast = useCallback((notice: ToastNotice) => {
    setToast(notice)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 5000)
  }, [])

  const triggerRaijinFlash = useCallback(() => {
    setRaijinKey((k) => k + 1)
  }, [])

  const setMangekyoDirect = useCallback(
    (source: 'toggle' | 'leaf' | 'konami') => {
      const next = !unlockedRef.current
      unlockedRef.current = next
      setUnlocked(next)
      setPulseKey((k) => k + 1)
      setRaijinKey((k) => k + 1)

      if (next) {
        showToast({
          eyebrow:
            source === 'konami' ? 'Flying Raijin Seal Broken' : 'Mangekyō Sharingan Awakened',
          message: 'Crimson chakra intensified. Toggle again or click Leaf Crest 3× to restore.',
          tone: 'crimson',
        })
      } else {
        showToast({
          eyebrow: 'Sharingan Restored',
          message: 'Returned to the classic 3-tomoe Sharingan.',
          tone: 'gold',
        })
      }
    },
    [showToast],
  )

  const registerLeafTap = useCallback(() => {
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)

    tapCountRef.current += 1
    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0
      setTapCount(0)
      setMangekyoDirect('leaf')
      return
    }

    setTapCount(tapCountRef.current)
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0
      setTapCount(0)
    }, 1100)
  }, [setMangekyoDirect])

  const triggerKakashiEgg = useCallback(() => {
    setRaijinKey((k) => k + 1)
    showToast({
      eyebrow: 'Kakashi Hatake · Team 07',
      message:
        '“Those who break the rules are scum, but those who abandon their friends are worse than scum.”',
      tone: 'blue',
    })
  }, [showToast])

  useEffect(() => {
    document.documentElement.dataset.mangekyo = unlocked ? 'true' : 'false'
  }, [unlocked])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return

      const expected = KONAMI[konamiIndexRef.current]
      if (e.key.toLowerCase() === expected.toLowerCase()) {
        konamiIndexRef.current += 1
        if (konamiIndexRef.current === KONAMI.length) {
          konamiIndexRef.current = 0
          setMangekyoDirect('konami')
        }
      } else {
        konamiIndexRef.current = e.key === KONAMI[0] ? 1 : 0
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    }
  }, [setMangekyoDirect])

  return {
    unlocked,
    tapCount,
    pulseKey,
    raijinKey,
    toast,
    dismissToast: () => setToast(null),
    registerLeafTap,
    toggleMangekyo: () => setMangekyoDirect('toggle'),
    triggerRaijinFlash,
    triggerKakashiEgg,
  }
}
