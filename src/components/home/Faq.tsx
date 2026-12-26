import type { CSSProperties } from 'react'
import { Plus } from 'lucide-react'
import { faq, locationInfo } from '../../content/site'

/** Good to know — the visitor questions as a simple native accordion. */
export function Faq() {
  return (
    <section id="faq" className="faq section" data-nav-theme="ink" data-snap>
      <div className="wrap">
        <div className="faq-grid">
          <div className="faq-aside" data-reveal="left">
            <span className="eyebrow">{faq.eyebrow}</span>
            <h2 className="sec-title">
              Questions, <em>answered.</em>
            </h2>
            <p className="faq-help">
              {faq.text}{' '}
              <a href={locationInfo.whatsappHref} target="_blank" rel="noopener noreferrer">
                Message us on WhatsApp
              </a>
              .
            </p>
          </div>

          <div className="faq-list">
            {faq.items.map((item, i) => (
              <details
                key={item.q}
                className="faq-item"
                data-reveal="fold"
                style={{ '--d': `${0.05 + i * 0.06}s` } as CSSProperties}
              >
                <summary>
                  <span>{item.q}</span>
                  <span className="faq-ico" aria-hidden="true">
                    <Plus strokeWidth={2} />
                  </span>
                </summary>
                <p className="faq-a">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
