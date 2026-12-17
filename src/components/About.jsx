import './About.css'

export default function About() {
  const startYear = 2010
  const yearsExperience = Math.max(0, new Date().getFullYear() - startYear)

  return (
    <section id="about">
      <div className="section">
        <h2 className="section-title">About Me</h2>
        <div className="about__grid">
          <div className="about__text">
            <p>
              I’m a web developer with <strong>{yearsExperience}+ years of hands-on experience</strong> building
              websites and web apps, both from scratch and on CMS platforms.
              My core strengths are PHP, JavaScript, React, HTML, CSS and SQL.
            </p>
            <p>
              Over the years I’ve worn a lot of hats: front-end developer, back-end engineer, DevOps,
              performance specialist and tech lead. I like working on the whole thing, from setting up
              servers to fine-tuning animations and Core Web Vitals.
            </p>
            <p>
              I currently <strong>freelance</strong> for <strong>Signifyd</strong> (San Jose, CA) and take on
              other projects too. Send me a link to your site and tell me what you’d like to change.
            </p>
            <ul className="about__highlights">
              <li>
                <span>→</span> WordPress, Drupal, Magento, AEM, Shopify
              </li>
              <li>
                <span>→</span> REST API integrations (G2, Greenhouse, Marketo)
              </li>
              <li>
                <span>→</span> DevOps: Linux / Apache / Nginx / MySQL server setup
              </li>
              <li>
                <span>→</span> Performance: raised a Lighthouse score from 30 to 90
              </li>
              <li>
                <span>→</span> GTM, GA4 and localization with Smartling
              </li>
              <li>
                <span>→</span>
                <a className="about__partner" href="https://partnernetwork.ionos.com/partner/roman.iglin?origin=PartnerBadge" rel="nofollow noopener" target="_blank">
                  Official IONOS Agency Partner
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
