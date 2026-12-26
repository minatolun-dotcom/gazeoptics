import { useLayoutEffect } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Adds `.rv` (hidden pre-state) to every [data-reveal] element, then
 * `.is-in` when it scrolls into view. Each section uses its own
 * data-reveal variant (up / left / right / tilt / wipe / clip).
 * Skipped when the visitor prefers reduced motion — content stays visible.
 */
export function useSectionReveal() {
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced || typeof IntersectionObserver === 'undefined') return
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!els.length) return
    els.forEach((el) => el.classList.add('rv'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in')
            io.unobserve(en.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      els.forEach((el) => el.classList.remove('rv', 'is-in'))
    }
  }, [reduced])
}
