import { useState, type CSSProperties } from 'react'
import { AnimatePresence } from 'framer-motion'
import { about, experience, gallery } from '../../content/site'
import { Lightbox } from '../ui/Lightbox'

/** Tilt each gallery tile lands with — alternating for a scattered feel. */
const TILT = ['-2.6deg', '2.2deg', '-1.8deg', '2.4deg', '-2.1deg', '1.1deg']

/**
 * The showroom — Sharon's quote, the four showroom pillars and the
 * gallery of six store photos with a keyboard-friendly lightbox.
 */
export function Showroom() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <section id="showroom" className="show section" data-nav-theme="ink" data-snap>
      <div className="wrap">
        <header className="sec-head">
          <div data-reveal="up">
            <span className="eyebrow">The showroom</span>
            <h2 className="sec-title">
              Eyewear, <em>in person.</em>
            </h2>
          </div>
          <p
            className="sec-lead"
            data-reveal="up"
            style={{ '--d': '0.1s' } as CSSProperties}
          >
            {experience.text}
          </p>
        </header>

        <div className="show-top">
          <figure className="show-quote" data-reveal="left">
            <blockquote>&ldquo;{about.quote.text}&rdquo;</blockquote>
            <figcaption>
              Sharon
              <span>Optician, Gaze Optics</span>
            </figcaption>
          </figure>

          <ul className="show-pillars">
            {experience.pillars.map((pillar, i) => (
              <li
                key={pillar.title}
                data-reveal="right"
                style={{ '--d': `${0.08 + i * 0.07}s` } as CSSProperties}
              >
                <span className="pillar-n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="gal">
          {gallery.map((item, i) => (
            <button
              key={item.src}
              type="button"
              className={`gal-item gal-i${i + 1}`}
              onClick={() => setLightbox(i)}
              aria-label={`Open photo: ${item.title} — ${item.tag}`}
              data-reveal="tilt"
              style={
                { '--rot': TILT[i] ?? '-2deg', '--d': `${i * 0.07}s` } as CSSProperties
              }
            >
              <span className="gal-img">
                <img src={item.src} alt={item.alt} loading="lazy" />
              </span>
              <span className="gal-cap">
                {item.title}
                <em>{item.tag}</em>
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox
            index={lightbox}
            onClose={() => setLightbox(null)}
            onNavigate={(next) => setLightbox(next)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
