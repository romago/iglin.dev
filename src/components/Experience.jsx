import ContactCta from './ContactCta'
import './Experience.css'

const jobs = [
  {
    title: 'Web Developer',
    type: 'Freelance',
    company: 'Signifyd',
    location: 'San Jose, CA',
    period: 'Apr 2021 — Present',
    bullets: [
      'Build new site features and custom WordPress plugins.',
      'Pull in data through REST API integrations with G2, Greenhouse and Marketo.',
      'Build WordPress pages in Beaver Builder with custom HTML, CSS and JavaScript.',
      'Optimize site performance: raised the Lighthouse performance score from 30 to 90.',
      'Manage Google Tag Manager and GA4, including new tags, triggers and Consent Mode v2.',
      'Localize websites with Smartling (GDN and connector).',
      'Develop Marketo forms and HTML marketing emails.',
      'Track down and fix complex website issues.',
      'Document processes and write technical articles.',
    ],
  },
  {
    title: 'Web Developer',
    company: 'Western Digital',
    location: 'Irvine, CA',
    period: 'May 2020 — Apr 2021',
    bullets: [
      'Built new cross-browser pages in Adobe Experience Manager (AEM).',
      'Tracked down and fixed front-end bugs.',
      'Updated content in SAP Hybris.',
    ],
  },
  {
    title: 'Web & Application Developer',
    company: 'Polish TV Company',
    location: 'New York, NY',
    period: 'Jun 2012 — Apr 2020',
    bullets: [
      'Redesigned the entire front end of SubscribEasy, the in-house CRM and billing platform for TV subscriptions: customers, subscriptions, set-top boxes, payments, support tickets and reports.',
      'Redesigned and maintained web applications using HTML, CSS, JavaScript (jQuery and React) and PHP.',
      'Developed responsive pages and templates for WordPress, Magento and Drupal.',
      'Integrated a React app with Redux Form into an existing website and set up Webpack.',
      'Handled a Magento migration to MySQL, including content changes.',
      'Designed UI/UX mockups and turned them into HTML/CSS interfaces.',
      'Tested across browsers and devices and fixed HTML, CSS, JavaScript and PHP bugs.',
      'Designed logos, business cards, booklets and banners.',
      'Set up and optimized Linux servers (LAMP stack).',
      'Hand-coded email templates for promotional campaigns.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <div className="section">
        <h2 className="section-title">Experience</h2>
        <div className="exp__timeline">
          {jobs.map((job, i) => (
            <div key={i} className="exp__item">
              <div className="exp__marker" aria-hidden="true" />
              <div className="exp__content">
                <div className="exp__header">
                  <div>
                    <div className="exp__title">
                      <h3>{job.title}</h3>
                      {job.type && <span className="exp__badge">{job.type}</span>}
                    </div>
                    <p className="exp__company">
                      {job.company} <span>·</span> {job.location}
                    </p>
                  </div>
                  <span className="exp__period">{job.period}</span>
                </div>
                <ul className="exp__bullets">
                  {job.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <ContactCta text="Hiring for a full-time or contract role?" label="Send me a message →" />
      </div>
    </section>
  )
}
