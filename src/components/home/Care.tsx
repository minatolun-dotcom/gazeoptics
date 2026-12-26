import type { CSSProperties } from 'react'
import {
  Aperture,
  ArrowUpRight,
  Focus,
  Frame,
  Glasses,
  ScanEye,
  Sun,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { booking, offer, services } from '../../content/site'

const BOOK_LINK = booking.waLink(booking.buildEyeTestMessage())

const SERVICE_ICONS: Record<string, LucideIcon> = {
  'scan-eye': ScanEye,
  glasses: Glasses,
  sun: Sun,
  focus: Focus,
  frame: Frame,
  aperture: Aperture,
  wrench: Wrench,
}

/** Eye care — the seven services, with the free eye test offer beside them. */
export function Care() {
  return (
    <section id="care" className="care section" data-nav-theme="ink" data-snap>
      <div className="wrap">
        <header className="sec-head">
          <div data-reveal="up">
            <span className="eyebrow">Eye care</span>
            <h2 className="sec-title">
              Eye care, <em>in the open.</em>
            </h2>
          </div>
          <p
            className="sec-lead"
            data-reveal="up"
            style={{ '--d': '0.1s' } as CSSProperties}
          >
            Eye tests, precision lenses and honest advice — all under one roof.
          </p>
        </header>

        <div className="care-grid">
          <aside className="care-aside" data-reveal="left">
            <div className="offer-card">
              <span className="offer-kicker">{offer.eyebrow}</span>
              <h3 className="offer-title">
                Complimentary <em>eye test</em>
              </h3>
              <p className="offer-text">{offer.text}</p>
              <a
                className="btn btn-light"
                href={BOOK_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                {offer.cta}{' '}
                <span className="arr">
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </a>
              <p className="offer-fine">{offer.finePrint}</p>
            </div>
          </aside>

          <ol className="svc-list">
            {services.map((service, i) => {
              const Icon = SERVICE_ICONS[service.icon] ?? Glasses
              return (
                <li
                  key={service.title}
                  className="svc-row"
                  data-reveal="up"
                  style={{ '--d': `${0.04 + i * 0.055}s` } as CSSProperties}
                >
                  <span className="svc-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="svc-main">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <span className="svc-ico" aria-hidden="true">
                    <Icon />
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
