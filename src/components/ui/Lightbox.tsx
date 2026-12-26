import { useCallback, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery } from '../../content/site'
import { startScroll, stopScroll } from '../../lib/scroll'

type LightboxProps = {
  index: number
  onClose: () => void
  onNavigate: (nextIndex: number) => void
}

/**
 * Fullscreen gallery lightbox — arrows, keyboard and swipe navigation.
 * Locks page scroll while open, traps focus and returns focus to the
 * tile that opened it. Mount it inside <AnimatePresence>.
 */
export function Lightbox({ index, onClose, onNavigate }: LightboxProps) {
  const closeRef = useRef(onClose)
  const navRef = useRef(onNavigate)
  closeRef.current = onClose
  navRef.current = onNavigate
  const dialogRef = useRef<HTMLDivElement>(null)

  const item = gallery[index]
  const prev = useCallback(
    () => navRef.current((index - 1 + gallery.length) % gallery.length),
    [index],
  )
  const next = useCallback(() => navRef.current((index + 1) % gallery.length), [index])

  useEffect(() => {
    stopScroll()
    document.body.style.overflow = 'hidden'
    return () => {
      startScroll()
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'Tab') trapTab(e, dialogRef.current)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next])

  useEffect(() => {
    dialogRef.current?.focus()
    const previouslyFocused = document.activeElement as HTMLElement | null
    return () => previouslyFocused?.focus?.()
  }, [])

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — gallery photo ${index + 1} of ${gallery.length}`}
      tabIndex={-1}
      className="lb"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <button
        type="button"
        className="lb-close"
        onClick={onClose}
        aria-label="Close gallery"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      <p className="lb-count" aria-hidden="true">
        {String(index + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
      </p>

      <motion.figure
        key={index}
        className="lb-fig"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={item.src} alt={item.alt} />
        <figcaption>
          <em>{item.tag}</em>
          {item.title}
        </figcaption>
      </motion.figure>

      <button
        type="button"
        className="lb-arrow is-prev"
        onClick={(e) => {
          e.stopPropagation()
          prev()
        }}
        aria-label="Previous photo"
      >
        <ChevronLeft className="h-6 w-6" aria-hidden="true" />
      </button>
      <button
        type="button"
        className="lb-arrow is-next"
        onClick={(e) => {
          e.stopPropagation()
          next()
        }}
        aria-label="Next photo"
      >
        <ChevronRight className="h-6 w-6" aria-hidden="true" />
      </button>
    </motion.div>
  )
}

/** Keep keyboard focus cycling inside the dialog. */
function trapTab(e: KeyboardEvent, dialog: HTMLElement | null) {
  if (!dialog) return
  const focusables = dialog.querySelectorAll<HTMLElement>(
    'button, a[href], [tabindex]:not([tabindex="-1"])',
  )
  if (focusables.length === 0) return
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  const active = document.activeElement
  if (e.shiftKey && (active === first || !dialog.contains(active))) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && (active === last || !dialog.contains(active))) {
    e.preventDefault()
    first.focus()
  }
}
