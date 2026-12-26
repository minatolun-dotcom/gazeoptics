import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { booking, lensGuide, lensSlides } from '../../content/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { LensChipIconGlyph } from '../ui/LensChipIcon'

const LENS_IMG = 'img/gallery/lens-craft.jpg'
const BOOK_LINK = booking.waLink(booking.buildEyeTestMessage())

/** Slide entries joined with their names from the lens guide. */
const ITEMS = lensSlides.map((slide) => ({
  ...slide,
  name: lensGuide.types.find((t) => t.id === slide.id)?.name ?? slide.id,
}))
const N = ITEMS.length

/** Chip rest positions inside the 1440×900 slider frame: x, y, rotation. */
const CHIP_POS: [number, number, number][] = [
  [300, 144, -6],
  [946, 166, 6],
  [196, 436, -4],
  [1030, 418, 5],
  [322, 620, 4],
]

/** Layer travel factors: word, shadow, lens, chips, corners. */
const LAYER_F = [0.4, 0.3, 0.15, 0.55, 0.75]

/** Measured coverage curve: slow start, rush through the middle, soft settle. */
const COV: [number, number][] = [
  [0, 0],
  [0.031, 0.006],
  [0.134, 0.012],
  [0.206, 0.023],
  [0.278, 0.047],
  [0.34, 0.07],
  [0.412, 0.105],
  [0.485, 0.158],
  [0.546, 0.246],
  [0.583, 0.55],
  [0.62, 0.825],
  [0.69, 0.9],
  [0.79, 0.94],
  [0.85, 0.956],
  [0.93, 0.975],
  [1, 1],
]

const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x))
const wrap = (x: number, n: number) => ((x % n) + n) % n

function cover(t: number) {
  for (let i = 1; i < COV.length; i++) {
    if (t <= COV[i][0]) {
      const [t0, c0] = COV[i - 1]
      const [t1, c1] = COV[i]
      let k = (t - t0) / (t1 - t0)
      k = k * k * (3 - 2 * k)
      return c0 + (c1 - c0) * k
    }
  }
  return 1
}

const layersOf = (slide: HTMLElement) =>
  Array.from(slide.querySelectorAll<HTMLElement>('.ss-layer'))

let measureCtx: CanvasRenderingContext2D | null = null

/** Fit a lens name to the frame width (same rule as the preview). */
function fitWord(text: string, isMobile: boolean, u: number, winW: number) {
  if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d')
  if (!measureCtx) return { size: 445, track: 0.005 }
  const visibleW = isMobile ? Math.min(1440, winW / u) : 1440
  const maxW = isMobile ? visibleW * 0.92 : 1400
  measureCtx.font = '800 100px "Manrope Variable", "Manrope", sans-serif'
  const m = measureCtx.measureText(text)
  const ink = ((m.actualBoundingBoxLeft || 0) + (m.actualBoundingBoxRight || 0)) / 100
  let track = 0.005
  let size = 445
  const predicted = ink * size + track * size * (text.length - 1)
  if (predicted > 1330) {
    track = -0.035
    size = Math.min(445, maxW / (ink + track * (text.length - 1)))
  }
  return { size, track }
}

/**
 * The Lens Slider — the full site's colour-flood lens explorer.
 * Tabs, arrows, swipe and keyboard flip between seven real lens types;
 * each slide wipes the last one away while its layers travel at
 * different speeds. Autoplay pauses after any interaction and while the
 * section is off screen. Reduced motion swaps slides instantly.
 */
export function LensSlider() {
  const reduced = usePrefersReducedMotion()
  const reducedRef = useRef(reduced)
  const [active, setActive] = useState(0)

  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<(HTMLElement | null)[]>([])
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const activeRef = useRef(0)
  const busyRef = useRef(false)
  const rafRef = useRef(0)
  const inViewRef = useRef(false)
  const lastInteractRef = useRef(Date.now())
  const pointerRef = useRef<{ x: number; y: number } | null>(null)

  /* ---------- frame scale + word fitting ---------- */
  const layout = useCallback(() => {
    const sec = sectionRef.current
    if (!sec) return
    const w = sec.clientWidth
    const h = sec.clientHeight
    const mobile = w <= 820 || h > w
    const u = mobile ? Math.min(w / 640, (h - 200) / 620) : Math.min(w / 1440, h / 900)
    sec.style.setProperty('--u', Math.max(0.2, u).toFixed(4))
    sec.style.setProperty('--fy', mobile ? '8px' : '0px')

    slideRefs.current.forEach((slide, i) => {
      if (!slide) return
      const wordEl = slide.querySelector<HTMLElement>('.ss-word')
      if (!wordEl) return
      const { size, track } = fitWord(ITEMS[i].name, mobile, u, w)
      const capH = 0.71
      const baseline = 403.5 + (capH * size) / 2
      const top = baseline - 0.86 * size
      wordEl.style.fontSize = `${size.toFixed(1)}px`
      wordEl.style.letterSpacing = `${track}em`
      wordEl.style.top = `${top.toFixed(1)}px`
    })
  }, [])

  /* ---------- slide switching ---------- */
  const setActiveInstant = useCallback((i: number) => {
    slideRefs.current.forEach((s, k) => {
      if (!s) return
      s.classList.toggle('is-show', k === i)
      s.style.zIndex = k === i ? '2' : ''
      s.style.clipPath = ''
      s.style.pointerEvents = ''
      layersOf(s).forEach((l) => {
        l.style.transform = ''
      })
    })
    activeRef.current = i
    setActive(i)
  }, [])

  const goTo = useCallback(
    (raw: number, dir: 1 | -1) => {
      const i = wrap(raw, N)
      if (busyRef.current || i === activeRef.current) return
      if (reducedRef.current) {
        setActiveInstant(i)
        return
      }
      const A = slideRefs.current[activeRef.current]
      const B = slideRefs.current[i]
      if (!A || !B) return
      busyRef.current = true

      const la = layersOf(A)
      const lb = layersOf(B)
      B.classList.add('is-show')
      B.style.zIndex = '1'
      A.classList.add('is-show')
      A.style.zIndex = '2'

      const start = performance.now()
      const D = 970
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / D)
        const c = cover(t)
        A.style.clipPath =
          dir > 0
            ? `inset(0 ${(c * 100).toFixed(2)}% 0 0)`
            : `inset(0 0 0 ${(c * 100).toFixed(2)}%)`
        la.forEach((l, idx) => {
          l.style.transform = `translate3d(${(-dir * c * 0.14 * LAYER_F[idx] * 1440).toFixed(1)}px,0,0)`
        })
        const kk = clamp((t - 0.5) / 0.42, 0, 1)
        const k = 1 - (1 - kk) * (1 - kk)
        lb.forEach((l, idx) => {
          l.style.transform = `translate3d(${(dir * (1 - k) * LAYER_F[idx] * 1440).toFixed(1)}px,0,0)`
        })
        if (t < 1) {
          rafRef.current = requestAnimationFrame(step)
        } else {
          A.classList.remove('is-show')
          A.style.zIndex = ''
          A.style.clipPath = ''
          la.forEach((l) => {
            l.style.transform = ''
          })
          B.style.zIndex = '2'
          lb.forEach((l) => {
            l.style.transform = ''
          })
          activeRef.current = i
          busyRef.current = false
          setActive(i)
        }
      }
      rafRef.current = requestAnimationFrame(step)
    },
    [setActiveInstant],
  )

  const userGo = useCallback(
    (i: number, dir: 1 | -1) => {
      lastInteractRef.current = Date.now()
      goTo(i, dir)
    },
    [goTo],
  )

  /* ---------- mount: classes, layout, fonts, observers ---------- */
  useLayoutEffect(() => {
    activeRef.current = 0
    slideRefs.current.forEach((s, i) => {
      if (!s) return
      s.classList.toggle('is-show', i === 0)
      s.style.zIndex = i === 0 ? '2' : ''
    })
    layout()
  }, [layout])

  useEffect(() => {
    reducedRef.current = reduced
  }, [reduced])

  useEffect(() => {
    const fonts =
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()
    let cancelled = false
    Promise.race([fonts, new Promise((r) => window.setTimeout(r, 1200))]).then(() => {
      if (cancelled) return
      requestAnimationFrame(() => layout())
    })
    return () => {
      cancelled = true
    }
  }, [layout])

  useEffect(() => {
    let rz = 0
    const schedule = () => {
      window.clearTimeout(rz)
      rz = window.setTimeout(() => layout(), 110)
    }
    window.addEventListener('resize', schedule)
    let ro: ResizeObserver | undefined
    if (typeof ResizeObserver !== 'undefined' && sectionRef.current) {
      ro = new ResizeObserver(schedule)
      ro.observe(sectionRef.current)
    }
    return () => {
      window.clearTimeout(rz)
      window.removeEventListener('resize', schedule)
      ro?.disconnect()
    }
  }, [layout])

  /* is the slider the main thing on screen? */
  useEffect(() => {
    const sec = sectionRef.current
    if (!sec) return
    if (typeof IntersectionObserver === 'undefined') {
      inViewRef.current = true
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          inViewRef.current = en.isIntersecting && en.intersectionRatio >= 0.55
        }
      },
      { threshold: [0, 0.35, 0.55, 0.75, 1] },
    )
    io.observe(sec)
    return () => io.disconnect()
  }, [])

  /* autoplay: advance every 3.8s, rest 6s after any interaction */
  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => {
      if (
        document.hidden ||
        busyRef.current ||
        !inViewRef.current ||
        Date.now() - lastInteractRef.current < 6000
      ) {
        return
      }
      goTo(wrap(activeRef.current + 1, N), 1)
    }, 3800)
    return () => window.clearInterval(id)
  }, [reduced, goTo])

  /* keyboard: arrows flip lenses while the slider is on screen */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!inViewRef.current) return
      const t = e.target as HTMLElement | null
      if (
        t &&
        (t.tagName === 'INPUT' ||
          t.tagName === 'TEXTAREA' ||
          t.tagName === 'SELECT' ||
          t.isContentEditable)
      ) {
        return
      }
      if (t && t.closest && t.closest('[role="tab"]')) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        userGo(wrap(activeRef.current + 1, N), 1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        userGo(wrap(activeRef.current - 1, N), -1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [userGo])

  useEffect(
    () => () => {
      cancelAnimationFrame(rafRef.current)
    },
    [],
  )

  /* ---------- handlers ---------- */
  const onTabKey = (e: ReactKeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = -1
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = wrap(i + 1, N)
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = wrap(i - 1, N)
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = N - 1
    if (next < 0) return
    e.preventDefault()
    e.stopPropagation()
    tabRefs.current[next]?.focus()
    userGo(next, next > i ? 1 : -1)
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    pointerRef.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = pointerRef.current
    pointerRef.current = null
    if (!d) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      const dir: 1 | -1 = dx < 0 ? 1 : -1
      userGo(wrap(activeRef.current + dir, N), dir)
    }
  }

  return (
    <section
      id="lenses"
      ref={sectionRef}
      className="ss"
      data-nav-theme="light"
      data-snap
      aria-label="Lens explorer"
      style={{ '--ss-bg': ITEMS[active].color } as CSSProperties}
    >
      <h2 className="sr-only">Find your lens</h2>

      <div
        className="ss-stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointerRef.current = null
        }}
      >
        {ITEMS.map((L, i) => (
          <section
            key={L.id}
            id={`ss-panel-${L.id}`}
            ref={(el) => {
              slideRefs.current[i] = el
            }}
            className={i === 0 ? 'ss-slide is-show' : 'ss-slide'}
            role="tabpanel"
            aria-labelledby={`ss-tab-${L.id}`}
            style={
              {
                '--ss-bg': L.color,
                '--ss-tint': L.tint,
                '--ss-filt': L.filt,
              } as CSSProperties
            }
          >
            <div className="ss-frame">
              <div className="ss-layer l-word">
                <p className="ss-word">{L.name}</p>
                <p className="ss-tagline">{L.tagline}</p>
              </div>
              <div className="ss-layer l-shadow" aria-hidden="true">
                <span className="ss-sh s1" />
                <span className="ss-sh s2" />
                <span className="ss-sh s3" />
                <span className="ss-sh s4" />
              </div>
              <div className="ss-layer l-lens" aria-hidden="true">
                <div className="ss-disc">
                  <div className="ss-glass">
                    <img src={LENS_IMG} alt="" loading="lazy" />
                    <span className="tint" />
                    <span className="gloss" />
                  </div>
                </div>
              </div>
              <div className="ss-layer l-chips">
                {L.chips.map(([icon, label], ci) => {
                  const [x, y, rot] = CHIP_POS[ci] ?? CHIP_POS[CHIP_POS.length - 1]
                  const dur = (3.3 + ((ci * 7 + i * 3) % 17) / 10).toFixed(1)
                  const del = -(0.4 + ((ci * 5 + i * 2) % 9) / 2).toFixed(1)
                  return (
                    <div
                      key={label}
                      className="ss-chip"
                      style={{ '--x': `${x}px`, '--y': `${y}px` } as CSSProperties}
                    >
                      <div
                        className="ss-ci"
                        style={
                          {
                            '--rot': `${rot}deg`,
                            '--dur': `${dur}s`,
                            '--del': `${del}s`,
                          } as CSSProperties
                        }
                      >
                        <span className="ico" aria-hidden="true">
                          <LensChipIconGlyph name={icon} />
                        </span>
                        <span>{label}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="ss-layer l-corner" aria-hidden="true">
                <span className="ss-corner c1" />
                <span className="ss-corner c2" />
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="ss-ui">
        <div className="ss-index" role="tablist" aria-label="Lens types">
          {ITEMS.map((L, i) => (
            <button
              key={L.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              id={`ss-tab-${L.id}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`ss-panel-${L.id}`}
              aria-label={L.name}
              tabIndex={i === active ? 0 : -1}
              className="ss-idx"
              onClick={() => userGo(i, i > activeRef.current ? 1 : -1)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              <span className="ss-idx-dot" aria-hidden="true" />
              <span className="ss-idx-name">{L.name}</span>
            </button>
          ))}
        </div>

        <div className="ss-dock">
          <a className="ss-book" href={BOOK_LINK} target="_blank" rel="noopener noreferrer">
            Book an eye test
          </a>
        </div>
        <button
          type="button"
          className="ss-arrow is-prev"
          onClick={() => userGo(wrap(activeRef.current - 1, N), -1)}
          aria-label="Previous lens"
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className="ss-arrow is-next"
          onClick={() => userGo(wrap(activeRef.current + 1, N), 1)}
          aria-label="Next lens"
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
