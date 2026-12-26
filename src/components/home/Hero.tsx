import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Glasses, Pause, Play, RotateCcw } from 'lucide-react'
import { opening } from '../../content/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { scrollToId } from '../../lib/scroll'

const DUR = 2100

/**
 * "Open in Daylight" hero.
 * A hairline opens between GA and ZE into a pill photo window while the
 * paper, footer and controls settle in around it. Replayable, pausable,
 * and static when the visitor prefers reduced motion.
 */
export function Hero() {
  const reduced = usePrefersReducedMotion()
  const reducedRef = useRef(reduced)
  const [phase, setPhase] = useState<'run' | 'idle'>(reduced ? 'idle' : 'run')
  const phaseRef = useRef<'run' | 'idle'>(phase)
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  const paperRef = useRef<HTMLDivElement>(null)
  const wordRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLDivElement>(null)
  const haloRef = useRef<HTMLDivElement>(null)
  const iconLRef = useRef<HTMLSpanElement>(null)
  const pauseRef = useRef<HTMLButtonElement>(null)
  const hintRef = useRef<HTMLAnchorElement>(null)
  const footRef = useRef<HTMLDivElement>(null)
  const ruleRef = useRef<HTMLSpanElement>(null)

  const animsRef = useRef<Animation[]>([])
  const timerRef = useRef(0)
  const busyRef = useRef(false)

  /* ---------- build the reveal timeline ---------- */
  const buildTimeline = useCallback((): Animation[] => {
    const wordEl = wordRef.current
    const pill = pillRef.current
    const halo = haloRef.current
    const paper = paperRef.current
    const foot = footRef.current
    const rule = ruleRef.current
    if (!wordEl || !pill || !halo || !paper || !foot || !rule) return []

    const fs = parseFloat(getComputedStyle(wordEl).fontSize)
    const mobile = window.innerWidth <= 720
    const px = (v: number) => `${v.toFixed(2)}px`
    const list: Animation[] = []

    if (!mobile) {
      const hair = 0.012 * fs
      const slit = 0.16 * fs
      const circ = 1.81 * fs
      const full = 3.62 * fs
      list.push(
        pill.animate(
          [
            { width: px(hair), offset: 0 },
            { width: px(hair), offset: 0.14, easing: 'cubic-bezier(.5,0,.3,1)' },
            { width: px(slit), offset: 0.3, easing: 'cubic-bezier(.45,0,.3,1)' },
            { width: px(circ), offset: 0.58, easing: 'cubic-bezier(.4,0,.2,1)' },
            { width: px(full), offset: 1 },
          ],
          { duration: DUR, fill: 'both', easing: 'linear' },
        ),
        pill.animate(
          [
            { clipPath: 'inset(50% 0)', offset: 0, easing: 'cubic-bezier(.5,0,.3,1)' },
            { clipPath: 'inset(0)', offset: 0.14 },
            { clipPath: 'inset(0)', offset: 1 },
          ],
          { duration: DUR, fill: 'both' },
        ),
        pill.animate(
          [
            {
              marginLeft: px(0.026 * fs),
              marginRight: px(0.026 * fs),
              offset: 0,
              easing: 'cubic-bezier(.5,0,.3,1)',
            },
            {
              marginLeft: px(0.026 * fs),
              marginRight: px(0.026 * fs),
              offset: 0.14,
              easing: 'cubic-bezier(.45,0,.3,1)',
            },
            {
              marginLeft: px(0.05 * fs),
              marginRight: px(0.05 * fs),
              offset: 0.58,
              easing: 'cubic-bezier(.4,0,.2,1)',
            },
            { marginLeft: px(0.085 * fs), marginRight: px(0.085 * fs), offset: 1 },
          ],
          { duration: DUR, fill: 'both' },
        ),
        halo.animate(
          [
            { opacity: 1, offset: 0 },
            { opacity: 1, offset: 0.14, easing: 'linear' },
            { opacity: 0, offset: 0.3 },
            { opacity: 0, offset: 1 },
          ],
          { duration: DUR, fill: 'both' },
        ),
      )
    } else {
      const W = window.innerWidth - 40
      const H = W / 1.85
      list.push(
        pill.animate(
          [
            { height: '1.5px', offset: 0 },
            { height: '1.5px', offset: 0.14, easing: 'cubic-bezier(.5,0,.3,1)' },
            { height: px(H * 0.1), offset: 0.3, easing: 'cubic-bezier(.45,0,.3,1)' },
            { height: px(H * 0.55), offset: 0.58, easing: 'cubic-bezier(.4,0,.2,1)' },
            { height: px(H), offset: 1 },
          ],
          { duration: DUR, fill: 'both', easing: 'linear' },
        ),
        pill.animate(
          [
            { clipPath: 'inset(0 50%)', offset: 0, easing: 'cubic-bezier(.5,0,.3,1)' },
            { clipPath: 'inset(0 0%)', offset: 0.14 },
            { clipPath: 'inset(0 0%)', offset: 1 },
          ],
          { duration: DUR, fill: 'both' },
        ),
        pill.animate(
          [
            {
              marginTop: px(0.03 * fs),
              marginBottom: px(0.03 * fs),
              offset: 0,
              easing: 'cubic-bezier(.5,0,.3,1)',
            },
            {
              marginTop: px(0.03 * fs),
              marginBottom: px(0.03 * fs),
              offset: 0.14,
              easing: 'cubic-bezier(.45,0,.3,1)',
            },
            {
              marginTop: px(0.1 * fs),
              marginBottom: px(0.1 * fs),
              offset: 0.58,
            },
            { marginTop: px(0.1 * fs), marginBottom: px(0.1 * fs), offset: 1 },
          ],
          { duration: DUR, fill: 'both' },
        ),
        halo.animate(
          [
            { opacity: 1, offset: 0 },
            { opacity: 1, offset: 0.14, easing: 'linear' },
            { opacity: 0, offset: 0.3 },
            { opacity: 0, offset: 1 },
          ],
          { duration: DUR, fill: 'both' },
        ),
      )
    }

    list.push(
      paper.animate(
        [
          { opacity: 0, offset: 0 },
          { opacity: 0, offset: 0.45, easing: 'cubic-bezier(.4,0,.2,1)' },
          { opacity: 1, offset: 0.78 },
          { opacity: 1, offset: 1 },
        ],
        { duration: DUR, fill: 'both' },
      ),
      foot.animate(
        [
          { transform: 'translateY(160%)', offset: 0 },
          { transform: 'translateY(160%)', offset: 0.52, easing: 'cubic-bezier(.2,.8,.2,1)' },
          { transform: 'translateY(0)', offset: 0.9 },
          { transform: 'translateY(0)', offset: 1 },
        ],
        { duration: DUR, fill: 'both' },
      ),
      rule.animate(
        [
          { transform: 'scaleX(0)', offset: 0 },
          { transform: 'scaleX(0)', offset: 0.4, easing: 'cubic-bezier(.22,.8,.3,1)' },
          { transform: 'scaleX(1)', offset: 0.95 },
          { transform: 'scaleX(1)', offset: 1 },
        ],
        { duration: DUR, fill: 'both' },
      ),
    )

    if (iconLRef.current) {
      list.push(
        iconLRef.current.animate(
          [
            { opacity: 0, offset: 0 },
            { opacity: 0, offset: 0.8, easing: 'cubic-bezier(.2,.8,.2,1)' },
            { opacity: 1, offset: 1 },
          ],
          { duration: DUR, fill: 'both' },
        ),
      )
    }
    if (pauseRef.current) {
      list.push(
        pauseRef.current.animate(
          [
            { opacity: 0, offset: 0 },
            { opacity: 0, offset: 0.8, easing: 'cubic-bezier(.2,.8,.2,1)' },
            { opacity: 1, offset: 1 },
          ],
          { duration: DUR, fill: 'both' },
        ),
      )
    }
    if (hintRef.current) {
      list.push(
        hintRef.current.animate(
          [
            { opacity: 0, offset: 0 },
            { opacity: 0, offset: 0.62, easing: 'cubic-bezier(.2,.8,.2,1)' },
            { opacity: 1, offset: 0.95 },
            { opacity: 1, offset: 1 },
          ],
          { duration: DUR, fill: 'both' },
        ),
      )
    }
    return list
  }, [])

  /* ---------- play, settle, replay ---------- */
  const startReveal = useCallback(() => {
    if (reducedRef.current) return
    window.clearTimeout(timerRef.current)
    animsRef.current.forEach((a) => {
      try {
        a.cancel()
      } catch {
        /* ignore */
      }
    })
    const anims = buildTimeline()
    animsRef.current = anims
    anims.forEach((a) => a.play())
    // settle on the CSS final state once the timeline is over
    timerRef.current = window.setTimeout(() => {
      if (busyRef.current) return
      anims.forEach((a) => {
        try {
          a.cancel()
        } catch {
          /* ignore */
        }
      })
      if (animsRef.current === anims) animsRef.current = []
      phaseRef.current = 'idle'
      setPhase('idle')
    }, DUR + 90)
  }, [buildTimeline])

  const playFromPre = useCallback(() => {
    phaseRef.current = 'run'
    setPhase('run')
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        busyRef.current = false
        startReveal()
      }),
    )
  }, [startReveal])

  const replay = useCallback(() => {
    if (reducedRef.current || busyRef.current) return
    window.clearTimeout(timerRef.current)
    const anims = animsRef.current
    if (!anims.length) {
      busyRef.current = true
      playFromPre()
      return
    }
    busyRef.current = true
    anims.forEach((a) => a.reverse())
    Promise.all(anims.map((a) => a.finished.catch(() => {}))).then(() => {
      anims.forEach((a) => {
        try {
          a.cancel()
        } catch {
          /* ignore */
        }
      })
      animsRef.current = []
      playFromPre()
    })
  }, [playFromPre])

  /* reduced-motion preference → settle immediately */
  useEffect(() => {
    reducedRef.current = reduced
    if (!reduced) return
    window.clearTimeout(timerRef.current)
    animsRef.current.forEach((a) => {
      try {
        a.cancel()
      } catch {
        /* ignore */
      }
    })
    animsRef.current = []
    busyRef.current = false
    phaseRef.current = 'idle'
    setPhase('idle')
  }, [reduced])

  /* first play, once fonts are ready */
  useEffect(() => {
    if (reduced) return
    let cancelled = false
    const fonts =
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()
    Promise.race([fonts, new Promise((r) => window.setTimeout(r, 1400))]).then(() => {
      if (cancelled || phaseRef.current !== 'run' || busyRef.current) return
      startReveal()
    })
    return () => {
      cancelled = true
    }
  }, [reduced, startReveal])

  /* cleanup on unmount */
  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current)
      animsRef.current.forEach((a) => {
        try {
          a.cancel()
        } catch {
          /* ignore */
        }
      })
    },
    [],
  )

  /* width change mid-reveal → measure again and replay */
  useEffect(() => {
    let lastW = window.innerWidth
    let rz = 0
    const onResize = () => {
      window.clearTimeout(rz)
      rz = window.setTimeout(() => {
        if (window.innerWidth === lastW) return
        lastW = window.innerWidth
        if (phaseRef.current === 'run' && !busyRef.current) startReveal()
      }, 180)
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.clearTimeout(rz)
      window.removeEventListener('resize', onResize)
    }
  }, [startReveal])

  /* photo slideshow inside the pill */
  useEffect(() => {
    opening.slides.slice(1).forEach((src) => {
      const im = new window.Image()
      im.src = src
    })
  }, [])

  useEffect(() => {
    if (reduced || paused) return
    const id = window.setInterval(() => {
      if (!document.hidden) setSlide((i) => (i + 1) % opening.slides.length)
    }, 3600)
    return () => window.clearInterval(id)
  }, [reduced, paused])

  const showPause = !reduced

  return (
    <section
      id="home"
      className={`hero${phase === 'run' ? ' is-anim' : ''}`}
      data-nav-theme="ink"
    >
      <h1 className="sr-only">Gaze Optics — eye care, in the open</h1>

      <div className="hero-paper" ref={paperRef} aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <g>
            <path d="M-100 800 C 240 690 420 560 700 480 S 1160 280 1560 60" strokeWidth="2.2" opacity=".8" />
            <path d="M-100 880 C 280 770 440 660 740 570 S 1220 390 1560 180" strokeWidth="3.6" opacity=".7" />
            <path d="M-100 700 C 200 620 380 480 640 400 S 1080 210 1480 10" strokeWidth="1.4" opacity=".65" />
            <path d="M-80 640 C 240 560 420 420 680 350 S 1120 180 1500 -20" strokeWidth="3" opacity=".6" />
            <path d="M-120 930 C 300 820 520 720 820 620 S 1280 440 1620 230" strokeWidth="1.8" opacity=".75" />
            <path d="M-60 540 C 220 470 400 340 640 280 S 1040 130 1400 -40" strokeWidth="2.6" opacity=".55" />
            <path d="M-120 960 C 320 870 560 780 860 680 S 1320 520 1660 330" strokeWidth="2" opacity=".7" />
            <path d="M20 920 C 340 800 520 700 800 600 S 1200 430 1520 280" strokeWidth="1.2" opacity=".55" />
            <path d="M-100 760 C 260 650 450 520 720 450 S 1180 250 1580 40" strokeWidth="3.9" opacity=".65" />
            <path d="M-100 500 C 200 430 380 310 620 250 S 1000 120 1340 -50" strokeWidth="1.5" opacity=".6" />
            <path d="M180 930 C 420 820 600 740 880 650 S 1280 490 1600 320" strokeWidth="2.8" opacity=".6" />
            <path d="M-100 860 C 260 770 500 660 780 580 S 1240 420 1580 250" strokeWidth="1.3" opacity=".8" />
            <path d="M-90 590 C 230 510 410 380 660 310 S 1080 160 1460 -30" strokeWidth="2.4" opacity=".55" />
            <path d="M-80 680 C 250 590 440 470 690 400 S 1140 240 1520 60" strokeWidth="3.2" opacity=".6" />
            <path d="M-120 900 C 300 800 560 700 840 610 S 1290 460 1600 300" strokeWidth="1.6" opacity=".7" />
          </g>
        </svg>
      </div>

      <div className="hero-stage">
        <div className="hero-word" ref={wordRef}>
          <span className="hero-half" aria-hidden="true">
            GA
          </span>
          <div className="hero-pill" ref={pillRef}>
            <div
              className={`hero-slides${paused || reduced ? ' is-paused' : ''}`}
              aria-hidden="true"
            >
              {opening.slides.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className={i === slide ? 'is-on' : undefined}
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              ))}
            </div>
            <div className="hero-halo" ref={haloRef} aria-hidden="true" />
            <span className="hero-picon is-left" ref={iconLRef} aria-hidden="true">
              <Glasses strokeWidth={1.8} />
            </span>
            {showPause && (
              <button
                ref={pauseRef}
                type="button"
                className="hero-picon is-right"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? 'Play photo slideshow' : 'Pause photo slideshow'}
                aria-pressed={paused}
              >
                {paused ? (
                  <Play fill="currentColor" aria-hidden="true" />
                ) : (
                  <Pause fill="currentColor" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
          <span className="hero-half" aria-hidden="true">
            ZE
          </span>
        </div>
      </div>

      <a
        ref={hintRef}
        className="hero-hint"
        href="#lenses"
        onClick={(e) => {
          e.preventDefault()
          scrollToId('lenses')
        }}
      >
        {opening.hint} <ArrowDown aria-hidden="true" />
      </a>

      <div className="hero-foot" ref={footRef}>
        <p className="hero-copy">
          <span className="hero-dc" aria-hidden="true">
            A
          </span>
          {opening.copy}
        </p>
        <span className="hero-rule" ref={ruleRef} aria-hidden="true" />
        <div className="hero-actions">
          <button
            type="button"
            className="hero-replay"
            onClick={replay}
            aria-label="Replay the opening reveal"
            title="Replay reveal"
          >
            <RotateCcw strokeWidth={1.8} aria-hidden="true" />
          </button>
          <a
            className="btn btn-dark"
            href="https://wa.me/919378072478?text=Hello%20Gaze%20Optics!%20I%20would%20like%20to%20book%20an%20eye%20test."
            target="_blank"
            rel="noopener noreferrer"
          >
            Book an eye test{' '}
            <span className="arr">
              <ArrowUpRight aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
