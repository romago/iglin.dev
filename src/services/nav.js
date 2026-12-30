// Short labels for the published niche pages, used by the site-wide footer: the groups and links in the order they appear there.
// Kept apart from pages.js so the home page bundle does not carry every page's copy.
// The build (scripts/prerender.mjs) fails if these links and the published pages in pages.js differ.
export const serviceGroups = [
  {
    label: 'Fixed-price services',
    pages: [
      { slug: 'landing-page-speed-optimization', label: 'Website speed optimization' },
      { slug: 'figma-to-wordpress', label: 'Figma to WordPress' },
      { slug: 'wordpress-migration-service', label: 'Migration and hosting' },
      { slug: 'google-ads-setup', label: 'Google Ads setup' },
    ],
  },
  {
    label: 'WordPress',
    pages: [
      { slug: 'law-firm-website-developer', label: 'Law firm websites' },
      { slug: 'wordpress-job-board-developer', label: 'Job board websites' },
      { slug: 'multilingual-wordpress-sites', label: 'Multilingual WordPress' },
      { slug: 'white-label-wordpress-developer', label: 'White-label WordPress' },
      { slug: 'wpbakery-to-beaver-builder-migration', label: 'WPBakery migration' },
    ],
  },
  {
    label: 'Business systems',
    pages: [
      { slug: 'custom-crm-development', label: 'Custom CRM' },
      { slug: 'b2b-wholesale-ordering-portal', label: 'B2B ordering portal' },
      { slug: 'quickbooks-website-integration', label: 'QuickBooks integration' },
      { slug: 'greenhouse-wordpress-integration', label: 'Greenhouse job board' },
      { slug: 'ai-automation', label: 'AI automation and integration' },
    ],
  },
  {
    label: 'Drupal and PHP',
    pages: [
      { slug: 'drupal-7-migration', label: 'Drupal migration' },
      { slug: 'drupal-10-to-11-upgrade', label: 'Drupal 11 upgrade' },
      { slug: 'drupal-support-maintenance', label: 'Drupal support' },
      { slug: 'legacy-php-upgrade', label: 'PHP 8 upgrade' },
    ],
  },
]

export const nicheNav = serviceGroups.flatMap((g) => g.pages)
