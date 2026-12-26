import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Glasses, Menu, X } from 'lucide-react'
import { booking, locationInfo } from '../../content/site'
import { scrollToId, startScroll, stopScroll } from '../../lib/scroll'
import { cn } from '../../lib/utils'

const LINKS = [
  { label: 'Eye care', id: 'care' },
  { label: 'Lenses', id: 'lenses' },
  { label: 'Showroom', id: 'showroom' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Visit', id: 'visit' },
]

const BOOK_LINK = booking.waLink(booking.buildEyeTestMessage())

/**
 * Fixed site header. Text turns white over dark/coloured bands
 * ([data-nav-theme="light"]) and the bar gains a paper-glass backdrop
 * once the page is scrolled. On small screens it opens a full menu.
 */
export function Header() {
  const [theme, setTheme] = useState<'ink' | 'light' | 'dark'>('ink')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const pendingScroll = useRef<string | null>(null)

  /* which band sits under the header? */
  useEffect(() => {
    let raf = 0
    const compute = () => {
      raf = 0
      const probe = 46
      let next: 'ink' | 'light' | 'dark' = 'ink'
      const bands = document.querySelectorAll<HTMLElement>('[data-nav-theme]')
      bands.forEach((band) => {
        const r = band.getBoundingClientRect()
        if (r.top <= probe && r.bottom > probe) {
          const v = band.dataset.navTheme
          next = v === 'light' || v === 'dark' ? v : 'ink'
        }
      })
      setTheme((prev) => (prev === next ? prev : next))
      setScrolled(window.scrollY > 24)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute)
    }
    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  /* lock scroll + focus handling while the mobile menu is open */
  useEffect(() => {
    if (!open) return
    stopScroll()
    document.body.style.overflow = 'hidden'
    const previous = document.activeElement as HTMLElement | null
    menuRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      startScroll()
      previous?.focus?.()
    }
  }, [open])

  const go = useCallback((id: string) => {
    if (open) {
      pendingScroll.current = id
      setOpen(false)
    } else {
      scrollToId(id)
    }
  }, [open])

  /* after the menu closes, scroll once scroll is unlocked again */
  useEffect(() => {
    if (open || !pendingScroll.current) return
    const id = pendingScroll.current
    pendingScroll.current = null
    const t = window.setTimeout(() => scrollToId(id), 80)
    return () => window.clearTimeout(t)
  }, [open])

  const onAnchor = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    go(id)
  }

  return (
    <>
      <header
        className={cn('site-header', scrolled && !open && 'is-solid', open && 'is-menu')}
        data-theme={open ? 'ink' : theme}
      >
        <div className="site-header-inner">
          <div className="nav-left">
            <a
              className="brand"
              href="#home"
              aria-label="Gaze Optics — back to top"
              onClick={(e) => onAnchor(e, 'home')}
            >
              <Glasses strokeWidth={1.8} aria-hidden="true" />
              Gaze Optics
            </a>
            <nav aria-label="Primary" className="nav-links">
              {LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="nav-link"
                  onClick={(e) => onAnchor(e, link.id)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="nav-right">
            <a
              className="nav-social"
              href={locationInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              className="nav-social"
              href={locationInfo.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>

          <button
            ref={buttonRef}
            type="button"
            className="menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-menu"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="site-menu"
            id="site-menu"
            ref={menuRef}
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <ul className="menu-links">
              {LINKS.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.05 + i * 0.05,
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <a
                    className="menu-link"
                    href={`#${link.id}`}
                    onClick={(e) => onAnchor(e, link.id)}
                  >
                    <span className="menu-n" aria-hidden="true">
                      0{i + 1}
                    </span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              className="menu-foot"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                className="btn btn-dark"
                href={BOOK_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book an eye test{' '}
                <span className="arr">
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </a>
              <div className="menu-meta">
                <a href={locationInfo.phoneHref}>Call {locationInfo.phoneDisplay}</a>
                <a href={locationInfo.whatsappHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                <a href={locationInfo.instagram} target="_blank" rel="noopener noreferrer">
                  {locationInfo.instagramHandle}
                </a>
              </div>
              <p className="menu-addr">
                {locationInfo.address.line1} · {locationInfo.address.line2}
                <br />
                Mon–Sat 10:00 AM – 5:00 PM · Sunday closed
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
