import './ContactCta.css'

// A line of text with a button that opens the contact form, or another popup through `onClick`.
export default function ContactCta({ text, label, onClick }) {
  return (
    <div className="cta">
      <p>{text}</p>
      {onClick
        ? <button type="button" className="cta__btn" onClick={onClick} aria-haspopup="dialog">{label}</button>
        : <a className="cta__btn" href="#contact">{label}</a>}
    </div>
  )
}
