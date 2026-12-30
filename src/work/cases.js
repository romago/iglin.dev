// The project pages /work/<id>/ and the cases of /work/ with links to them.
// portfolio.iglin.dev does not use this file, so links to the rest of the site are fine here.
import { showcase } from './projectList'
import { caseArticles, caseServices } from './caseServices'

// `did` gives each bullet of the case a heading; an entry with a second item replaces the bullet's text.
// A case that is not listed here has too little to tell for a page of its own.
const pages = {
  signifyd: {
    metaTitle: 'Signifyd: WordPress Development Case Study | Roman Iglin',
    metaDescription: 'Freelance WordPress development for Signifyd since 2021: custom plugins, API integrations, WP Engine hosting, and a Lighthouse score up from 30 to 96.',
    h1: ['WordPress development', 'for Signifyd'],
    lead: 'Signifyd sells fraud protection to online stores. I have worked on its WordPress marketing site as a freelancer since April 2021: plugins, integrations, hosting, analytics and speed.',
    facts: { Client: 'E-commerce fraud protection company', 'My role': 'WordPress development', 'Built with': 'WordPress, Beaver Builder, React' },
    did: ['Plugins and pages', 'Integrations', 'Speed', 'Hosting', 'Analytics', 'Localization and email'],
    cta: 'Need a developer for a site like this?',
  },
  araks: {
    metaTitle: 'Araks: B2B Ordering Platform and CRM on Drupal | Roman Iglin',
    metaDescription: 'A B2B ordering platform with a CRM for a food distributor: Drupal 7 to Drupal 11 with 19,000 orders, hourly QuickBooks sync and a fast mobile homepage.',
    h1: ['B2B ordering and CRM', 'for a food distributor'],
    lead: 'A wholesale ordering site with a built-in CRM for a Los Angeles food distributor. In November 2026 I moved it from Drupal 7 to Drupal 11 and redesigned it.',
    facts: { Client: 'Wholesale food distributor, Los Angeles', 'My role': 'Development, CRM, integration, DevOps', 'Built with': 'Drupal 11, Drupal Commerce' },
    captions: ['Public site, redesigned in November 2026', 'Catalog on a phone'],
    about: 'Stores order from a catalog of about 1,700 products at their own prices. Sales reps order for their stores, and staff run leads, customers, products and sales in one system.',
    did: [
      ['Migration to Drupal 11', 'Products, customers and about 19,000 orders moved from Commerce 1 to Commerce 3 with the Migrate API. An incremental sync with automated reconciliation allowed a staged cutover, and every custom module was rewritten.'],
      ['Redesign', 'New homepage, catalog and contact page, plus an order sheet that works on phones, iPads and older browsers.'],
      ['QuickBooks integration', 'A hand-written Web Connector endpoint syncs prices and stock for about 7,500 items every hour, plus customers and web orders. No more CSV files.'],
      ['CRM for the sales team', 'Customer accounts with their own price levels, leads, branded emails and a live view of open carts. Each rep sees only their own customers’ orders.'],
      ['Staff dashboard', 'Shows who is online, the QuickBooks sync status and a sales overview: which customers owe money, left an order unsent or are due for a call.'],
      ['Catalog admin', 'One screen for product photos, deals and the weekly special, plus a Gemini AI module that turned raw item names into clean titles and descriptions.'],
      ['Speed and technical SEO', 'WebP photos in three sizes, self-hosted fonts, deferred analytics, thousands of automatic 301 redirects, an XML sitemap and structured data.'],
      ['Production server', 'A DigitalOcean droplet with Nginx, Apache, PHP 8.5 and MariaDB, tuned end to end, with encrypted off-site backups and a tested restore.'],
    ],
    galleryTitle: 'Staff screens',
    galleryNote: 'Shown with sample data.',
    cta: 'Need an ordering system like this?',
  },
  'people-movers': {
    metaTitle: 'People Movers: Moving Company Website Redesign | Roman Iglin',
    metaDescription: 'A WordPress redesign for a California moving company, with an ad landing page that went from 33 to 98 in Lighthouse on phones and from 17.7 to 0.9 MB.',
    h1: ['Moving company website', 'that loads fast on phones'],
    lead: 'A full redesign for a mover serving Sacramento, the Bay Area and Los Angeles. The ad landing page now opens almost instantly on phones, with all lead tracking still in place.',
    facts: { Client: 'Moving company, California', 'My role': 'Redesign, performance, accessibility', 'Built with': 'WordPress, Elementor Pro' },
    captions: ['White glove moving page', 'Homepage on a phone'],
    did: ['Redesign', 'Page speed', 'Video', 'Accessibility', 'Safe deployments'],
    cta: 'Need a faster website?',
  },
  fls: {
    metaTitle: 'FLS Transportation: WordPress Rebuild | Roman Iglin',
    metaDescription: 'A freight broker’s WordPress site moved to a custom server, rebuilt from WPBakery in Beaver Builder and translated into French with a custom plugin.',
    h1: ['Freight broker website', 'rebuilt in two languages'],
    lead: 'FLS Transportation is a North American freight brokerage. I moved its WordPress site to a custom server, rebuilt it in Beaver Builder and added a French version for Canada.',
    facts: { Client: 'Freight brokerage, North America', 'My role': 'Migration, localization, SEO', 'Built with': 'WordPress, Beaver Builder, ACF' },
    did: ['Server move', 'New page builder', 'Custom modules', 'French version', 'SEO in two languages'],
    cta: 'Need to move or rebuild a site?',
  },
  fourcornerswork: {
    metaTitle: '4CornersWork: Custom WordPress Job Board | Roman Iglin',
    metaDescription: 'A local job board rebuilt on WP Job Manager: search with filters, applying without an account, an employer dashboard and paid job posts with Stripe.',
    h1: ['Local job board', 'for trades and oilfield work'],
    lead: '4CornersWork lists local jobs in the Four Corners area of New Mexico, Colorado, Arizona and Utah. I turned a stock job board theme into a custom site with search, applications and paid job posts.',
    facts: { Client: 'Job board for the Four Corners region', 'My role': 'Design, development, payments', 'Built with': 'WordPress, WP Job Manager, WooCommerce' },
    did: ['Brand and homepage', 'Job search', 'Job pages and Quick Apply', 'Employer dashboard', 'Paid job posts'],
    cta: 'Need a job board like this?',
  },
  'arthur-ray': {
    metaTitle: 'Arthur Ray Law Offices: Law Firm Websites | Roman Iglin',
    metaDescription: 'A custom WordPress theme for a Memphis law firm, plus technical SEO, speed and security for both of its websites. Desktop PageSpeed score: up to 100.',
    h1: ['Law firm websites', 'redesigned and tuned for search'],
    lead: 'Arthur Ray Law Offices is a Memphis law firm with two websites. I redesigned memphislaw.com on a new custom theme and handled technical SEO, speed and security for both.',
    facts: { Client: 'Law firm, Memphis', 'My role': 'Redesign, technical SEO, performance', 'Built with': 'WordPress, custom theme, ACF Pro' },
    did: ['New theme', 'Click-to-call header', 'Google reviews', 'SEO audit and fixes', 'Page speed'],
    cta: 'Need a law firm website?',
  },
  usacs: {
    metaTitle: 'The Shift and Cullman EM Fellows: Figma to WordPress | Roman Iglin',
    metaDescription: 'Two healthcare WordPress sites built from an agency’s Figma designs: a block theme with custom ACF blocks and a redesigned company blog.',
    h1: ['Two healthcare sites', 'rebuilt on a new brand'],
    lead: 'USACS is an emergency medicine physician group. Its web agency supplied the Figma designs, and I built two WordPress sites from them: the company blog and the site of its fellowship in Cullman, Alabama.',
    facts: { Client: 'White-label work for a web agency', 'My role': 'Figma to WordPress, theme development', 'Built with': 'WordPress, block theme, ACF blocks' },
    captions: ['Cullman EM Fellows homepage', 'The same page on a phone'],
    did: ['New block theme', 'Custom ACF blocks', 'Pages and forms', 'Blog redesign', 'Shared header and footer', 'Lighter icons'],
    cta: 'Have a Figma design to build?',
  },
  'signifyd-latam': {
    metaTitle: 'Signifyd Mexico and Brazil: Localized Sites | Roman Iglin',
    metaDescription: 'Spanish and Portuguese WordPress sites for Signifyd, built from scratch and moved to the new brand design with a scripted go-live and rollback.',
    h1: ['Spanish and Portuguese sites', 'for Signifyd'],
    lead: 'I built the Signifyd sites for Mexico and Brazil from scratch. In 2026 I moved both to the new brand design with a scripted go-live that can be rolled back.',
    facts: { Client: 'E-commerce fraud protection company', 'My role': 'Migration, localization, automation', Period: 'Redesign in 2026', 'Built with': 'WordPress, Beaver Builder, Node.js' },
    captions: ['Mexico homepage', 'Brazil homepage on a phone'],
    did: ['Two sites from scratch', 'Move to the new design', 'Import tooling', 'CSS cleanup', 'Go-live script', 'Translations'],
    cta: 'Need a site in another language?',
  },
  tickdown: {
    metaTitle: 'Tickdown: Full-Stack Notes App | Roman Iglin',
    metaDescription: 'A self-hosted notes app built with React, Node.js and MongoDB. Checked tasks drop below the open ones. Try the live demo.',
    h1: ['Notes app with checklists', 'that sort themselves'],
    lead: 'My own self-hosted alternative to Apple Notes, built for daily use. When you check off a task, it drops below the open ones, so whatever’s left to do stays on top.',
    facts: { Client: 'My own product', 'My role': 'Product, full-stack development, DevOps', 'Built with': 'React, Node.js, MongoDB' },
    did: ['Front end', 'Self-sorting checklists', 'API and database', 'Accounts and demo mode', 'Phone layout', 'Deployment'],
    cta: 'Need a web app built?',
  },
  subscribeasy: {
    metaTitle: 'SubscribEasy: CRM and Billing Interface Redesign | Roman Iglin',
    metaDescription: 'A full interface redesign of the CRM and billing platform behind a TV subscription service: customers, orders, support tickets, reports and a phone version.',
    h1: ['Subscription CRM', 'with a new interface'],
    lead: 'SubscribEasy is the CRM and billing platform behind Polish TV Company’s subscription services. Staff and dealers use it for customers, orders, payments and support. I redesigned the whole interface.',
    facts: { Client: 'Polish TV Company, in-house platform', 'My role': 'UI redesign, front-end', 'Built with': 'Bootstrap, JavaScript, jQuery' },
    captions: ['Support tickets', 'Action history on a phone'],
    did: ['Layout and navigation', 'Support desk', 'Messages and actions', 'Reports hub', 'Phone version'],
    cta: 'Need a better CRM interface?',
  },
}

export const workCases = showcase.map((c) => ({
  ...c,
  page: pages[c.id],
  services: caseServices[c.id],
  articles: caseArticles[c.id],
  href: pages[c.id] && `/work/${c.id}/`,
}))

export const casePages = workCases.filter((c) => c.page)
export const findCase = (id) => casePages.find((c) => c.id === id)

// What a project page suggests next: the two cases after it.
export const nextCases = (id) => {
  const i = casePages.findIndex((c) => c.id === id)
  return [1, 2].map((n) => casePages[(i + n) % casePages.length])
}
