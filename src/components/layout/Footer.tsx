import { ArrowUp, ArrowUpRight, Glasses } from 'lucide-react'
import { booking, footer, locationInfo } from '../../content/site'
import { scrollToId } from '../../lib/scroll'

const BOOK_LINK = booking.waLink(booking.buildEyeTestMessage())

const EXPLORE = [
  { label: 'Eye care', id: 'care' },
  { label: 'Lenses', id: 'lenses' },
  { label: 'Showroom', id: 'showroom' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Visit', id: 'visit' },
]

export function Footer() {
  return (
    <footer className="site-footer" data-nav-theme="dark" data-snap>
      <div className="wrap">
        <div className="foot-grid" data-reveal="up">
          <div className="foot-brand-col">
            <button
              type="button"
              className="foot-brand"
              onClick={() => scrollToId('home')}
              aria-label="Gaze Optics — back to top"
            >
              <Glasses strokeWidth={1.8} aria-hidden="true" />
              Gaze Optics
            </button>
            <p className="foot-tag">{footer.tagline}</p>
            <p className="foot-offer">
              Free eye test with every complete pair made in-store.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="foot-h">Explore</h2>
            <ul className="foot-list">
              {EXPLORE.map((link) => (
                <li key={link.id}>
                  <button type="button" onClick={() => scrollToId(link.id)}>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="foot-h">Visit</h2>
            <ul className="foot-list">
              <li>
                {locationInfo.address.line1}
                <br />
                {locationInfo.address.line2}
              </li>
              <li>Monday to Saturday · 10:00 AM – 5:00 PM</li>
              <li>
                <a href={locationInfo.phoneHref}>{locationInfo.phoneDisplay}</a>
              </li>
              <li>
                <a href={locationInfo.whatsappHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={locationInfo.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram · {locationInfo.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  className="btn btn-light"
                  href={BOOK_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book an eye test{' '}
                  <span className="arr">
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <span>{footer.copyright}</span>
          <span>{footer.madeWith}</span>
          <button
            type="button"
            className="foot-top"
            onClick={() => scrollToId('home')}
            aria-label="Back to top"
          >
            Top <ArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
