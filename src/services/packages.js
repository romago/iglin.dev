// Fixed-price packages. Each service is sold on its own page, /services/<page>/; /services/ is the catalog.
// Speed, Figma, migration and VPS match Roman's Upwork Project Catalog, except the speed audit, which is
// free here (price 0 shows as "Free"). The estimate worker imports this file too, so the price in the order
// email always comes from here, not from the browser.

// A package price for display: 0 is a free package.
export const formatPrice = (v) => (v === 0 ? 'Free' : `$${v.toLocaleString('en-US')}`)

export const googleAds = {
  id: 'google-ads',
  page: 'google-ads-setup',
  title: 'Google Ads setup',
  short: 'Google Ads setup',
  pitch:
    'Want customers from Google without a monthly contract? I set up the account, the Search campaign and the conversion tracking for a one-time fee, and you approve everything before launch.',
  packages: [
    {
      id: 'starter', tier: 'Starter', name: 'Conversion tracking setup', price: 250, days: 2, revisions: 1,
      summary: 'See which clicks lead to calls, form submissions and orders, so you know what your ad money brings in.',
      features: ['Review of your current tracking', 'Form, call or purchase conversions', 'Google tag or Tag Manager', 'GA4 linked to Google Ads', 'Test conversion before I finish'],
    },
    {
      id: 'standard', tier: 'Standard', name: 'Search campaign setup', price: 450, days: 5, revisions: 1,
      summary: 'A new Search campaign with conversion tracking, reviewed by you before it goes live.',
      features: ['Everything in Starter', 'Up to 4 ad groups', 'Up to 40 researched keywords', 'Negative keyword list', 'Ad copy, sitelinks and callouts', 'Follow-up check 7 days after launch'],
    },
    {
      id: 'advanced', tier: 'Advanced', name: 'Campaign + landing page', price: 900, days: 10, revisions: 2,
      summary: 'The campaign plus a fast page built for it, with one clear action for the visitor.',
      features: ['Everything in Standard', '1 landing page for your ads', 'Quote form or click-to-call', 'Loads fast on phones', 'Works with your current site'],
    },
  ],
}

export const services = [
  {
    id: 'speed',
    page: 'landing-page-speed-optimization',
    title: 'Faster WordPress site',
    short: 'Speed & Core Web Vitals',
    pitch:
      'Is a slow WordPress site costing you visitors and ad spend? I find what’s actually slowing it down and fix it at the source, without breaking your forms or tracking.',
    packages: [
      {
        id: 'starter', tier: 'Starter', name: 'Speed audit', price: 0, days: 1, revisions: 0,
        summary: 'Free audit of the whole site, written report and a prioritized fix list. No obligation.',
        features: ['Whole site audited', 'Written report', 'Prioritized fix list', 'No obligation'],
      },
      {
        id: 'standard', tier: 'Standard', name: 'One key page fixed', price: 450, days: 3, revisions: 1,
        summary: 'Audit and fixes on your homepage or ad landing page, with before-and-after measurements.',
        features: ['Homepage or ad landing page', 'Browser caching', 'Image resizing', 'Minification', 'Before / after numbers'],
      },
      {
        id: 'advanced', tier: 'Advanced', name: 'Whole-site speed', price: 900, days: 7, revisions: 2,
        summary: 'Site-wide caching, CDN, scripts, images and video, plus 14 days of fixes.',
        features: ['Whole site', 'Caching and CDN', 'Scripts, images and video', 'Database optimization', '14 days of fixes'],
      },
    ],
  },
  {
    id: 'figma-wordpress',
    page: 'figma-to-wordpress',
    title: 'WordPress site from your Figma design',
    short: 'Figma → WordPress',
    pitch:
      'Have a Figma design and need it built as a fast WordPress site your team can actually edit? I turn designs into custom themes and blocks, so editors build pages from branded components without breaking the layout.',
    packages: [
      {
        id: 'starter', tier: 'Starter', name: 'Landing page', price: 450, days: 3, revisions: 0,
        summary: '1 responsive page from your Figma file, easy to edit, with a form and basic SEO.',
        features: ['1 page', 'Up to 3 plugins', 'Contact form', 'Responsive', 'Basic SEO'],
      },
      {
        id: 'standard', tier: 'Standard', name: 'Small site', price: 1500, days: 7, revisions: 1,
        summary: 'Up to 5 pages with reusable custom ACF blocks, forms, SEO basics and fast loading.',
        features: ['Up to 5 pages', 'Custom ACF blocks', 'Up to 5 plugins', 'Content upload', 'SEO basics, fast loading'],
      },
      {
        id: 'advanced', tier: 'Advanced', name: 'Custom block theme', price: 3000, days: 14, revisions: 2,
        summary: 'Up to 10 pages on a custom block theme with a reusable block library and motion.',
        features: ['Up to 10 pages', 'Custom block theme', 'Reusable block library', 'Motion and animations', 'Up to 8 plugins'],
      },
    ],
  },
  {
    id: 'migration',
    page: 'wordpress-migration-service',
    title: 'WordPress site moved to a new host',
    short: 'Hosting migration',
    pitch:
      'Not sure where your site should live? I help you choose a host or set up your own server, then move the site over while the old one keeps running.',
    packages: [
      {
        id: 'starter', tier: 'Starter', name: 'Basic move', price: 120, days: 1, revisions: 0,
        summary: '1 site, host to host: files, database, DNS and SSL; forms checked after the switch.',
        features: ['1 site', 'Files and database', 'DNS and SSL', 'Forms checked after the switch'],
      },
      {
        id: 'standard', tier: 'Standard', name: 'Full move', price: 220, days: 2, revisions: 1,
        summary: 'Tested on the new host first; email DNS, redirects, domain change, cache and CDN.',
        features: ['Tested on the new host first', 'Email DNS records', 'Redirects and domain change', 'Cache and CDN', 'Full backup'],
      },
      {
        id: 'advanced', tier: 'Advanced', name: 'Store or large site', price: 400, days: 3, revisions: 2,
        summary: 'WooCommerce or a large site with no lost orders, a PHP upgrade and 14 days of support.',
        features: ['WooCommerce or large site', 'No lost orders', 'PHP version upgrade', 'Full backup', '14 days of support'],
      },
    ],
  },
  {
    id: 'vps',
    page: 'wordpress-migration-service',
    title: 'Secure Linux VPS set up from scratch',
    short: 'VPS setup',
    pitch:
      'Want your own server instead of shared hosting? I set up a Linux VPS from scratch on DigitalOcean, IONOS, Hetzner or similar: Ubuntu, Nginx or Apache, PHP-FPM, MariaDB, free SSL, a firewall, automatic backups and monitoring.',
    packages: [
      {
        id: 'starter', tier: 'Starter', name: 'VPS setup', price: 350, days: 2, revisions: 0,
        summary: 'Ubuntu VPS with Nginx or Apache, PHP-FPM, MariaDB, SSL, firewall and backups.',
        features: ['Ubuntu, Nginx or Apache', 'PHP-FPM and MariaDB', 'SSL and firewall', 'Backups', 'Setup notes'],
      },
      {
        id: 'standard', tier: 'Standard', name: 'VPS + migration', price: 550, days: 2, revisions: 0,
        summary: 'Everything in VPS setup, plus 1 site moved to the new server and tested.',
        features: ['Everything in VPS setup', '1 site moved and tested', 'Setup notes'],
      },
      {
        id: 'advanced', tier: 'Advanced', name: 'VPS, upgrades and hardening', price: 950, days: 4, revisions: 0,
        summary: 'Plus PHP and WordPress upgrades, hardening, off-site backups, monitoring and 30 days of support.',
        features: ['Everything in VPS + migration', 'PHP and WordPress upgrades', 'Security hardening', 'Off-site backups and monitoring', '30 days of support'],
      },
    ],
  },
  googleAds,
]

export const findService = (id) => services.find((s) => s.id === id)

export function findPackage(serviceId, packageId) {
  const service = findService(serviceId)
  const pkg = service?.packages.find((p) => p.id === packageId)
  return service && pkg ? { service, pkg } : null
}
