
import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'home')

  useEffect(() => {
    if (sectionIds.length === 0) return

    let animationFrame = 0

    const updateActiveSection = () => {
      const sections = sectionIds
        .map((id) => ({
          id,
          element: document.getElementById(id),
        }))
        .filter(
          (item): item is { id: string; element: HTMLElement } =>
            item.element !== null,
        )

      if (sections.length === 0) return

      const header = document.querySelector('header')
      const headerHeight = header?.getBoundingClientRect().height ?? 70

      // Determine which section has reached the activation line.
      const activationLine =
        window.scrollY + headerHeight + 20

      let currentSection = sections[0].id

      for (const section of sections) {
        const sectionTop =
          section.element.getBoundingClientRect().top + window.scrollY

        if (sectionTop <= activationLine) {
          currentSection = section.id
        } else {
          break
        }
      }

      // Ensure the final section becomes active at the bottom of the page.
      const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5

      if (atPageBottom) {
        currentSection = sections[sections.length - 1].id
      }

      setActiveId((previous) =>
        previous === currentSection ? previous : currentSection,
      )
    }

    const scheduleUpdate = () => {
      cancelAnimationFrame(animationFrame)
      animationFrame = requestAnimationFrame(updateActiveSection)
    }

    scheduleUpdate()

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('hashchange', scheduleUpdate)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
    }
  }, [sectionIds.join(',')])

  return activeId
}
