// Service pages that match each case study, shown on its page at iglin.dev/work/<id>/ only.
// portfolio.iglin.dev must not link to the rest of the site, so this list stays out of projects.js.
const services = {
  speed: ['landing-page-speed-optimization', 'Website speed optimization'],
  figma: ['figma-to-wordpress', 'Figma to WordPress'],
  migration: ['wordpress-migration-service', 'WordPress migration'],
  lawFirm: ['law-firm-website-developer', 'Law firm websites'],
  multilingual: ['multilingual-wordpress-sites', 'Multilingual WordPress sites'],
  jobBoard: ['wordpress-job-board-developer', 'WordPress job boards'],
  whiteLabel: ['white-label-wordpress-developer', 'White-label WordPress development'],
  quickbooks: ['quickbooks-website-integration', 'QuickBooks integration'],
  greenhouse: ['greenhouse-wordpress-integration', 'Greenhouse integration'],
  portal: ['b2b-wholesale-ordering-portal', 'B2B ordering portals'],
  crm: ['custom-crm-development', 'Custom CRM development'],
  drupal7: ['drupal-7-migration', 'Drupal migration services'],
  drupal11: ['drupal-10-to-11-upgrade', 'Drupal 11 upgrades'],
  drupal: ['drupal-support-maintenance', 'Drupal support and maintenance'],
  beaver: ['wpbakery-to-beaver-builder-migration', 'WPBakery to Beaver Builder'],
}

const byCase = {
  signifyd: ['greenhouse', 'speed'],
  'people-movers': ['speed'],
  araks: ['drupal7', 'drupal11', 'drupal', 'quickbooks', 'portal', 'crm'],
  fls: ['beaver', 'migration'],
  'arthur-ray': ['lawFirm'],
  fourcornerswork: ['jobBoard'],
  usacs: ['figma', 'whiteLabel'],
  'signifyd-latam': ['multilingual'],
}

// Articles about a case study, also shown on its page only.
export const caseArticles = {
  araks: [
    { href: '/articles/drupal-commerce-order-migration/', label: 'How I migrated 19,000 Drupal Commerce orders' },
    { href: '/articles/quickbooks-web-connector-drupal/', label: 'How the QuickBooks Web Connector works with Drupal' },
  ],
}

export const caseServices = Object.fromEntries(
  Object.entries(byCase).map(([id, keys]) => [
    id,
    keys.map((key) => ({ href: `/services/${services[key][0]}/`, label: services[key][1] })),
  ]),
)
