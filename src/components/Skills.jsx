import './Skills.css'

const skillGroups = [
  {
    category: 'Languages',
    items: ['PHP', 'JavaScript', 'React', 'HTML5', 'CSS3 / Sass / Less', 'SQL'],
  },
  {
    category: 'CMS & Platforms',
    items: ['WordPress', 'Drupal', 'Magento', 'AEM', 'Shopify'],
  },
  {
    category: 'Tools & DevOps',
    items: ['Git', 'Docker', 'Webpack', 'Node.js', 'SSH', 'Linux / Apache / Nginx'],
  },
  {
    category: 'APIs and integrations',
    items: ['REST API', 'JSON / XML', 'Marketo', 'GTM / GA4', 'Smartling', 'Drush'],
  },
  {
    category: 'Design',
    items: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'UI/UX Mockups'],
  },
  {
    category: 'Cloud & Workflow',
    items: ['AWS', 'DigitalOcean', 'Cloudflare', 'WP Engine', 'Jira', 'Mailchimp'],
  },
]

export default function Skills() {
  return (
    <section id="skills" style={{ background: 'var(--bg-secondary)' }}>
      <div className="section">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills__grid">
          {skillGroups.map(({ category, items }) => (
            <div key={category} className="skills__card">
              <h3 className="skills__category">{category}</h3>
              <ul className="skills__list">
                {items.map((item) => (
                  <li key={item} className="skills__item">
                    <span className="skills__dot" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
