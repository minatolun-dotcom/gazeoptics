import type Lenis from 'lenis'

/**
 * Holds the active Lenis instance so any component can request
 * smooth-scroll animations to a section by id.
 */
let lenis: Lenis | null = null
let locked = false

export function setLenis(instance: Lenis | null) {
  lenis = instance
}

/** True while scrolling is paused (menu / lightbox open). */
export function isScrollLocked() {
  return locked
}

/** Pause smooth scrolling (e.g. while a modal menu is open). */
export function stopScroll() {
  locked = true
  lenis?.stop()
}

/** Resume smooth scrolling. */
export function startScroll() {
  locked = false
  lenis?.start()
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (id === 'home') {
    if (lenis) lenis.scrollTo(0, { duration: reduce ? 0 : 1.4 })
    else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    return
  }
  // Land on each section's top edge. Every section carries its own top
  // padding, so the fixed header never covers content — and full-viewport
  // bands (the lens slider) fill the screen, with the header theme matching
  // the moment the scroll settles.
  if (lenis) {
    lenis.scrollTo(el, { offset: 0, duration: reduce ? 0 : 1.4 })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' })
  }
}
