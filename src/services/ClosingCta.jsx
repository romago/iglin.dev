import './ClosingCta.css'

// The last section of /services and every service page: one button and one proof line,
// so a visitor who read to the bottom does not have to scroll back up to act.
export default function ClosingCta({ title = 'Have a project in mind?', text, label, href, onClick }) {
  return (
    <section className="cta-close" aria-labelledby="cta-close-title">
      <div className="cta-close__inner">
        <h2 id="cta-close-title" className="cta-close__title">{title}</h2>
        {text && <p className="cta-close__text">{text}</p>}
        {onClick ? (
          <button type="button" className="est-btn" onClick={onClick} aria-haspopup="dialog">{label}</button>
        ) : (
          <a className="est-btn" href={href}>{label}</a>
        )}
        <p className="cta-close__proof">5.0 ★ on every rated Upwork job · 100% Job Success</p>
      </div>
    </section>
  )
}
