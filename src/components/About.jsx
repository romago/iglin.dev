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
              Tell me what you’re trying to do and what’s getting in the way. If you already have a site or
              app, I’ll look at what’s worth keeping and what needs to change, then explain the scope and
              cost in writing. I take on a <strong>limited number of projects</strong> at a time, so each
              one gets my full attention.
            </p>
            <p>
              Projects I take on include{' '}
              <a href="/services/figma-to-wordpress/">Figma to WordPress builds</a>,{' '}
              <a href="/services/landing-page-speed-optimization/">website speed optimization</a>,{' '}
              <a href="/services/drupal-support-maintenance/">Drupal support</a>,{' '}
              <a href="/services/legacy-php-upgrade/">PHP upgrades</a>,{' '}
              <a href="/services/custom-crm-development/">custom CRM development</a>,{' '}
              <a href="/services/ai-automation/">AI automation</a> and{' '}
              <a href="/services/google-ads-setup/">Google Ads setup</a>.
              See <a href="/services/">all services and prices</a>.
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
                <span>→</span> Page speed and Core Web Vitals tuning
              </li>
              <li>
                <span>→</span> GTM, GA4 and localization with Smartling
              </li>
              <li>
                <span>→</span>{' '}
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
