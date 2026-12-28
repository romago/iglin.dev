// Case study presentation shared by portfolio.iglin.dev and the main site's Projects section.
import { useEffect, useRef } from 'react'
import './CaseStudy.css'

// A screenshot, in AVIF where there is one.
function Shot({ shot, ...rest }) {
  const img = <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} {...rest} />
  if (!shot.avif) return img
  return (
    <picture className="pf-shot">
      <source srcSet={shot.avif} type="image/avif" />
      {img}
    </picture>
  )
}

function Browser({ shot, onOpen }) {
  return (
    <figure className={`pf-browser${shot.scroll ? ' pf-browser--scroll' : ''}`}>
      <div className="pf-browser__bar" aria-hidden="true">
        <span className="pf-browser__dots"><i /><i /><i /></span>
        <span className="pf-browser__url">{shot.domain}</span>
      </div>
      {shot.video ? (
        <div className="pf-browser__screen pf-browser__screen--video">
          <video
            src={shot.video}
            poster={shot.src}
            muted
            loop
            playsInline
            controls
            preload="none"
            aria-label={shot.alt}
          />
        </div>
      ) : (
        <button type="button" className="pf-browser__screen" onClick={() => onOpen(shot)} aria-label={`Open screenshot: ${shot.alt}`}>
          <Shot shot={shot} loading="lazy" decoding="async" />
        </button>
      )}
    </figure>
  )
}

function Phone({ shot, onOpen, className = '' }) {
  return (
    <button type="button" className={`pf-phone ${className}`} onClick={() => onOpen(shot)} aria-label={`Open screenshot: ${shot.alt}`}>
      <span className="pf-phone__notch" aria-hidden="true" />
      <span className="pf-phone__screen">
        <Shot shot={shot} loading="lazy" decoding="async" />
      </span>
    </button>
  )
}

function Visual({ visual, onOpen }) {
  if (visual.layout === 'phones') {
    return (
      <div className="pf-visual pf-visual--phones">
        {visual.phones.map((p, i) => (
          <Phone key={p.src} shot={p} onOpen={onOpen} className={i === 1 ? 'pf-phone--offset' : ''} />
        ))}
        <p className="pf-visual__hint">Hover to scroll · click to enlarge</p>
      </div>
    )
  }

  return (
    <div className="pf-visual pf-visual--browser">
      <Browser shot={visual.browser} onOpen={onOpen} />
      {visual.phone && <Phone shot={visual.phone} onOpen={onOpen} className="pf-phone--overlap" />}
      {visual.browser.scroll && <p className="pf-visual__hint">Hover to scroll · click to enlarge</p>}
    </div>
  )
}

// The extra screenshots (project.gallery) show only with showGallery.
// `services` and `articles` are links to pages of the main site; only /work/ passes them.
export function CaseStudy({ project, index, onOpen, showGallery = false, services, articles }) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <article id={project.id} className="pf-project">
      <div className="pf-project__head">
        <span className="pf-project__number">{number}</span>
        <div>
          <p className="pf-project__meta">
            {project.client} <span>·</span> {project.period}
          </p>
          <h3 className="pf-project__title">{project.title}</h3>
          <p className="pf-project__tagline">{project.tagline}</p>
        </div>
      </div>

      <Visual visual={project.visual} onOpen={onOpen} />

      {project.metrics.length > 0 && (
        <ul className="pf-metrics">
          {project.metrics.map((m) => (
            <li key={m.label} className="pf-metric">
              <span className="pf-metric__value">{m.value}</span>
              <span className="pf-metric__label">{m.label}</span>
            </li>
          ))}
        </ul>
      )}

      {showGallery && project.gallery && (
        <div className="pf-gallery">
          <ul className="pf-gallery__list">
            {project.gallery.map((shot) => (
              <li key={shot.src} className="pf-gallery__item">
                <button
                  type="button"
                  onClick={() => onOpen(shot)}
                  aria-label={`Open screenshot: ${shot.alt}`}
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <p>{shot.caption}</p>
              </li>
            ))}
          </ul>
          <p className="pf-gallery__note">{project.galleryNote}</p>
        </div>
      )}

      <div className="pf-project__body">
        <div className="pf-project__text">
          <p className="pf-project__role">{project.role}</p>
          <p className="pf-project__summary">{project.summary}</p>
          {project.links
            ? (
                <div className="pf-project__links">
                  {project.links.map((l) => (
                    <a key={l.url} href={l.url} className="pf-project__link" target="_blank" rel="noopener noreferrer">
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )
            : project.url && (
                <a href={project.url} className="pf-project__link" target="_blank" rel="noopener noreferrer">
                  Visit live site ↗
                </a>
              )}
          {articles && (
            <div className="pf-project__services">
              <p>More about this project</p>
              <ul>
                {articles.map((a) => (
                  <li key={a.href}><a href={a.href}>{a.label}</a></li>
                ))}
              </ul>
            </div>
          )}
          {services && (
            <div className="pf-project__services">
              <p>Need something similar?</p>
              <ul>
                {services.map((s) => (
                  <li key={s.href}><a href={s.href}>{s.label}</a></li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div>
          <h4 className="pf-project__subtitle">What I did</h4>
          <ul className="pf-project__bullets">
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <ul className="pf-tags" aria-label="Tech stack">
            {project.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export function Lightbox({ shot, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (shot && !dialog.open) {
      dialog.showModal()
      dialog.scrollTop = 0
    }
    if (!shot && dialog.open) dialog.close()
  }, [shot])

  return (
    <dialog
      ref={dialogRef}
      className="pf-lightbox"
      aria-label={shot ? shot.alt : 'Project screenshot'}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      {shot && (
        <>
          <button type="button" className="pf-lightbox__close" onClick={onClose} aria-label="Close">✕</button>
          <Shot shot={shot} />
        </>
      )}
    </dialog>
  )
}
