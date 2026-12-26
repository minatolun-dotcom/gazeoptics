import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import { isScrollLocked, setLenis } from '../../lib/scroll'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const SCROLL_KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '])
/** Pause after the last wheel event before the snap starts. */
const WHEEL_IDLE = 130
/** Pause after the last native scroll event (touch, keyboard, map) before the snap starts. */
const SCROLL_IDLE = 120

/**
 * Wraps the app in Lenis smooth scrolling with a magnetic section snap.
 *
 * Every scroll gesture ends on a stop: a section top, the page top or bottom,
 * and — for sections taller than the screen — the point where that section
 * ends at the bottom of the screen. A short or slow gesture glides back to the
 * stop it started from; a longer gesture glides on to the next stop. The page
 * never comes to rest halfway between stops.
 * Skipped entirely when the user prefers reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({
      lerp: 0.13,
      smoothWheel: true,
      wheelMultiplier: 1,
    })
    setLenis(lenis)

    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    /* ---------- magnetic snap ---------- */
    type Stop = { y: number; tail: boolean }

    let idle = 0
    let snapping = false
    let snapToken = 0
    let gesture = false
    let wheelDriven = false
    let anchor = 0
    let lastY = window.scrollY

    /** Gesture distance needed to move on to the next stop. */
    const step = () => Math.min(Math.max(window.innerHeight * 0.25, 140), 260)

    /** Layout top of an element in the page (ignores reveal transforms). */
    const layoutTop = (el: HTMLElement) => {
      let y = 0
      let n: HTMLElement | null = el
      while (n) {
        y += n.offsetTop
        n = n.offsetParent as HTMLElement | null
      }
      return y
    }

    /** Every place the page may come to rest, measured fresh each time. */
    const snapStops = (): number[] => {
      const vh = window.innerHeight
      const max = Math.max(0, Math.round(document.documentElement.scrollHeight - vh))
      const header = document.querySelector<HTMLElement>('header')
      const headerH = header ? header.offsetHeight : 60
      const raw: Stop[] = [
        { y: 0, tail: false },
        { y: max, tail: false },
      ]
      document.querySelectorAll<HTMLElement>('[data-snap]').forEach((el) => {
        const top = layoutTop(el)
        const h = el.offsetHeight
        const w = el.offsetWidth
        if (top > 0 && top < max) raw.push({ y: top, tail: false })
        // A section taller than the screen gets one more stop so its lower
        // content is reachable. Pick the block that starts just under the
        // header once the section end is in view, so nothing reads cut off.
        if (h > vh * 1.3) {
          const base = top + h - vh
          if (base > top && base < max) {
            let best = -1
            el.querySelectorAll<HTMLElement>('*').forEach((child) => {
              if (child.offsetHeight < 60 || child.offsetWidth < w * 0.45) return
              const stop = layoutTop(child) - headerH
              if (stop >= base && stop < max && (best < 0 || stop < best)) best = stop
            })
            raw.push({ y: best >= 0 ? best : Math.round(base), tail: true })
          }
        }
      })
      raw.sort((a, b) => a.y - b.y)
      // merge near-duplicates; a section top or page edge beats a tail stop
      const merged: Stop[] = []
      for (const s of raw) {
        const prev = merged[merged.length - 1]
        if (prev && s.y - prev.y < 2) prev.tail = prev.tail && s.tail
        else merged.push({ ...s })
      }
      // drop tail stops that sit too close to a real edge
      const minGap = step()
      const out: number[] = []
      merged.forEach((s, i) => {
        if (s.tail) {
          const prev = merged[i - 1]
          const next = merged[i + 1]
          if (prev && s.y - prev.y < minGap) return
          if (next && next.y - s.y < minGap) return
        }
        out.push(s.y)
      })
      return out
    }

    const nearest = (list: number[], target: number) => {
      let best = list[0]
      let bestD = Math.abs(best - target)
      for (const p of list) {
        const d = Math.abs(p - target)
        if (d < bestD) {
          bestD = d
          best = p
        }
      }
      return best
    }

    const schedule = (delay: number) => {
      window.clearTimeout(idle)
      idle = window.setTimeout(trySnap, delay)
    }

    const markInput = (wheel: boolean) => {
      // A new gesture takes over from a running snap: the snap's completion is
      // ignored from now on (Lenis drops the tween when wheel input arrives).
      // The anchor is kept so follow-up notches still add up.
      if (snapping) {
        snapToken++
        snapping = false
      }
      if (!gesture) {
        anchor = nearest(snapStops(), window.scrollY)
        gesture = true
        wheelDriven = wheel
      } else if (wheel) {
        wheelDriven = true
      }
      if (wheel) schedule(WHEEL_IDLE)
    }

    const trySnap = () => {
      if (snapping || !gesture) return
      if (isScrollLocked() || document.body.style.overflow === 'hidden') {
        gesture = false
        wheelDriven = false
        return
      }

      const y = window.scrollY
      const stops = snapStops()
      if (!stops.length) {
        gesture = false
        wheelDriven = false
        return
      }
      const max = stops[stops.length - 1]
      // where the gesture is heading: Lenis knows the wheel destination
      const dest = wheelDriven ? Math.min(Math.max(lenis.targetScroll, 0), max) : y
      const delta = dest - anchor
      const forwardStops = stops.filter((p) => p > anchor + 1)
      const backwardStops = stops.filter((p) => p < anchor - 1)
      // the stop directly ahead limits how far a gesture can even travel
      const adjacent = delta >= 0 ? forwardStops[0] : backwardStops[backwardStops.length - 1]
      const reach = adjacent === undefined ? Infinity : Math.abs(adjacent - anchor)
      const threshold = Math.min(step(), Math.max(60, reach * 0.5))
      let target: number

      if (Math.abs(delta) < threshold) {
        // short or slow gesture: fall back to the stop it started from
        target = anchor
      } else if (delta > 0) {
        target = forwardStops.length ? nearest(forwardStops, dest) : stops[stops.length - 1]
      } else {
        target = backwardStops.length ? nearest(backwardStops, dest) : stops[0]
      }

      gesture = false
      wheelDriven = false
      if (Math.abs(target - y) < 1) {
        anchor = target
        return
      }

      snapping = true
      const token = ++snapToken
      const dist = Math.abs(target - y)
      lenis.scrollTo(target, {
        duration: Math.min(0.75, 0.28 + dist / 2600),
        easing: (t) => 1 - Math.pow(1 - t, 5),
        onComplete: () => {
          if (token !== snapToken) return
          snapping = false
          anchor = target
        },
      })
    }

    const onLenisScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - lastY) > 0.5) {
        // a scroll that did not come through our own input listeners (for
        // example a wheel over the map, a scrollbar drag or keyboard) still
        // counts as a gesture, anchored where it started
        if (!gesture && !snapping && !isScrollLocked() && document.body.style.overflow !== 'hidden') {
          anchor = nearest(snapStops(), lastY)
          gesture = true
          wheelDriven = false
        }
        lastY = y
      }
      if (gesture && !wheelDriven) schedule(SCROLL_IDLE)
    }
    lenis.on('scroll', onLenisScroll)
    const onWheel = () => markInput(true)
    const onTouch = () => markInput(false)
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouch, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      if (!SCROLL_KEYS.has(e.key)) return
      const t = e.target as HTMLElement | null
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      if (e.key === ' ' && t && /^(BUTTON|A|SUMMARY)$/.test(t.tagName)) return
      markInput(false)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(idle)
      lenis.off('scroll', onLenisScroll)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('keydown', onKey)
      lenis.destroy()
      setLenis(null)
    }
  }, [reduced])

  return <>{children}</>
}
