import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { booking, locationInfo } from '../../content/site'
import { useStoreStatus } from '../../hooks/useStoreStatus'

const BOOK_LINK = booking.waLink(booking.buildEyeTestMessage())

const delay = (s: number) => ({ '--d': `${s}s` }) as CSSProperties

/**
 * Visit — address, live open/closed status, hours, contact links and the
 * embedded Google Map for the verified GAZE Optics listing.
 */
export function Visit() {
  const store = useStoreStatus()

  return (
    <section id="visit" className="visit section" data-nav-theme="dark" data-snap>
      <div className="wrap">
        <div className="visit-grid">
          <div>
            <div data-reveal="up">
              <span className="eyebrow">{locationInfo.eyebrow}</span>
              <h2 className="sec-title">
                Come see us <em>in person.</em>
              </h2>
            </div>
            <p className="sec-lead" data-reveal="up" style={{ ...delay(0.08), marginTop: 22 }}>
              {locationInfo.text}
            </p>

            <div className="visit-status" role="status" data-reveal="up" style={delay(0.14)}>
              <span
                className={`visit-dot${store.isOpen ? ' is-open' : ''}`}
                aria-hidden="true"
              />
              {store.isOpen
                ? `Open now — closes at ${store.closesAt}`
                : `Closed now — opens ${store.opensAt}`}
            </div>

            <dl className="visit-rows" data-reveal="up" style={delay(0.2)}>
              <div>
                <dt>Address</dt>
                <dd>
                  {locationInfo.address.line1}
                  <span className="is-sub">{locationInfo.address.line2}</span>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>
                  {locationInfo.hours.map((h, i) => (
                    <span key={h.days} className={i === 0 ? undefined : 'is-sub'}>
                      {h.days} · {h.time}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={locationInfo.phoneHref}>{locationInfo.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={locationInfo.whatsappHref} target="_blank" rel="noopener noreferrer">
                    {locationInfo.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  <a href={locationInfo.instagram} target="_blank" rel="noopener noreferrer">
                    {locationInfo.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="visit-cta" data-reveal="up" style={delay(0.26)}>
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
              <a
                className="btn btn-line"
                href={locationInfo.map.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions{' '}
                <span className="arr">
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          <div className="visit-map" data-reveal="clip" style={delay(0.1)}>
            <iframe
              title={`Map showing Gaze Optics — ${locationInfo.address.line1}, ${locationInfo.address.line2}`}
              src={locationInfo.map.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              className="visit-map-link"
              href={locationInfo.map.shortLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${locationInfo.map.placeName} in Google Maps`}
            >
              Open in Google Maps <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
