import { useRef } from 'react'
import ReviewSource from './ReviewSource'
import './Reviews.css'

const UPWORK_PROFILE = 'https://www.upwork.com/freelancers/~01804b6061bf805cfd'
const LINKEDIN_RECOMMENDATIONS = 'https://www.linkedin.com/in/roman-iglin/details/recommendations/'
const IONOS_PROFILE = 'https://partnernetwork.ionos.com/partner/roman.iglin#ratings'

// The cards show one sentence of each review, word for word (text); paragraphs hold the full recommendation for the dialog.
const recommendations = [
  {
    author: 'Kevin T. Boyd',
    role: 'Web Development Manager, Signifyd',
    text: 'Roman is a highly skilled engineer with deep expertise in WordPress, PHP, HTML, CSS, and JavaScript.',
    relation: 'Managed Roman directly',
    date: 'Nov 2024',
    paragraphs: [
      'I’ve had the pleasure of working with Roman Iglin since 2021, when I hired him as a freelance web developer for Signifyd, a B2B startup in the finance space. Since then, Roman has been an integral part of our projects, working near full time as a freelancer.',
      'Roman is a highly skilled engineer with deep expertise in WordPress, PHP, HTML, CSS, and JavaScript. His technical abilities go far beyond the basics—he has consistently demonstrated an ability to tackle complex frameworks and solve challenges with creativity and precision.',
      'One of Roman’s standout qualities is his versatility. He isn’t just a coder; he’s a problem-solver who brings thoughtful solutions to technical hurdles. He excels at faithfully interpreting design concepts while remaining flexible enough to enhance them with refined interactions and animations.',
      'Roman’s communication skills are another strength. He writes clear, concise reports and explains technical concepts in a way that’s easy for anyone to understand, making him an asset in cross-functional collaboration.',
      'Above all, Roman is dependable and workmanlike. He truly lives to program and consistently delivers high-quality work on time. Projects like implementing APIs for Looker data visualizations, integrating G2 customer reviews into the website, and designing a signature tool highlight the depth and breadth of his capabilities.',
      'You get exceptional value with Roman—I couldn’t recommend him more strongly as a web developer. Anyone seeking a skilled, reliable, and innovative professional would be fortunate to have him on their team.',
    ],
  },
  {
    author: 'Grigory Timofeev',
    role: 'VP Product Manager, JPMorgan Chase',
    text: 'Roman demonstrated exceptional technical expertise, strategic vision, and a strong understanding of user experience.',
    relation: 'Managed Roman directly',
    date: 'Nov 2026',
    paragraphs: [
      'I had the pleasure of managing Roman Iglin while we worked together on the development of a web-based CRM system.',
      'Roman demonstrated exceptional technical expertise, strategic vision, and a strong understanding of user experience. He completely redesigned the system’s user interface, significantly improved its usability, and established an effective balance between frontend and backend logic and processes.',
      'What particularly impressed me was Roman’s ability to keep the user experience at the center of every technical decision while consistently aligning his work with the company’s business objectives. He understands how to transform complex technical challenges into intuitive, efficient, and business-driven solutions.',
      'Beyond his technical abilities, Roman is a great team player with natural leadership skills, a collaborative mindset, and an outstanding personality. His strategic thinking, professionalism, and ability to see the bigger picture make him a valuable asset to any development team.',
      'I highly recommend Roman to any organization looking for a talented web developer who combines technical excellence, user-centered thinking, strategic vision, and leadership potential.',
    ],
  },
]

// Verified client review on the IONOS Partner Network profile.
const ionosReview = {
  author: 'Aram Arutyunyan',
  role: 'Araks Inc, client since 2017',
  text: 'He connected the site to QuickBooks, so products, prices, stock and orders now sync automatically instead of by hand.',
}

// Upwork hides client names on the public profile, so they are shortened here.
const upworkReviews = [
  {
    author: 'Joshua M.',
    job: 'Linux admin for WordPress outages',
    text: 'Roman helped stabilize my WordPress hosting after repeated outages. … Communication was excellent, and I’d hire him again.',
  },
  {
    author: 'Arthur K.',
    job: 'Squarespace domain and Google Ads setup',
    text: 'Very professional from start to finish. Delivered the work quickly and provided clear instructions.',
  },
  {
    author: 'Christopher H.',
    job: 'WordPress theme update for design changes',
    text: 'Fantastic experience working with Roman. He is knowledgeable, articulate, and very detail oriented.',
  },
]

// The full text stays in the page, so search engines can read it.
function FullRecommendation({ rec }) {
  const dialogRef = useRef(null)
  const close = () => dialogRef.current.close()
  return (
    <>
      <button type="button" className="rev__more" aria-haspopup="dialog" onClick={() => dialogRef.current.showModal()}>
        Read the full recommendation
      </button>
      <dialog
        ref={dialogRef}
        className="rev__dialog"
        aria-label={`Recommendation from ${rec.author}`}
        onPointerDown={(e) => e.target === e.currentTarget && close()}
      >
        <div className="rev__dialog-body">
          <button type="button" className="rev__dialog-close" onClick={close} aria-label="Close">✕</button>
          <p className="rev__dialog-author">
            <strong>{rec.author}</strong>{' '}
            <span>{rec.role} · {rec.relation} · {rec.date}</span>
          </p>
          <blockquote className="rev__dialog-text">
            {rec.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </blockquote>
          <ReviewSource href={LINKEDIN_RECOMMENDATIONS} label="LinkedIn" />
        </div>
      </dialog>
    </>
  )
}

function Review({ text, author, role, source, stars, children }) {
  return (
    <figure className="rev__card">
      <div className="rev__top">
        <span className="rev__mark" aria-hidden="true">“</span>
        {stars && <Stars />}
      </div>
      <blockquote className="rev__quote"><p>{text}</p></blockquote>
      {children}
      <figcaption className="rev__meta">
        <strong>{author}</strong>{' '}
        {source}{' '}
        <span className="rev__role">{role}</span>
      </figcaption>
    </figure>
  )
}

function Stars() {
  return <span className="rev__stars" role="img" aria-label="Rated 5.0 out of 5">★★★★★</span>
}

export default function Reviews() {
  return (
    <section id="reviews" className="rev">
      <div className="section">
        <h2 className="section-title">Reviews</h2>
        <p className="rev__intro">
          What managers and clients say about working with me. Every quote is word for word, with a link to the original.
        </p>

        <ul className="rev__stats">
          <li><strong>5.0 ★</strong> <span>on every rated Upwork job</span></li>
          <li><strong>100%</strong> <span>Upwork Job Success</span></li>
          <li><strong>Top Rated</strong> <span>Upwork badge</span></li>
        </ul>

        <div className="rev__grid">
          {recommendations.map((rec) => (
            <Review
              key={rec.author}
              text={rec.text}
              author={rec.author}
              role={rec.role}
              source={<ReviewSource href={LINKEDIN_RECOMMENDATIONS} label="LinkedIn" />}
            >
              <FullRecommendation rec={rec} />
            </Review>
          ))}
          <Review
            {...ionosReview}
            stars
            source={<ReviewSource href={IONOS_PROFILE} label="IONOS" />}
          />
          {upworkReviews.map((r) => (
            <Review
              key={r.job}
              text={r.text}
              author={r.author}
              role={r.job}
              stars
              source={<ReviewSource href={UPWORK_PROFILE} label="Upwork" />}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
