// Short labels for the published niche pages, used by the site-wide footer, in the order they appear there.
// `fixed` marks services with set prices; the rest is custom development.
// Kept apart from pages.js so the home page bundle does not carry every page's copy.
// The build (scripts/prerender.mjs) fails if this list and the published pages in pages.js differ.
export const nicheNav = [
  { slug: 'landing-page-speed-optimization', label: 'Website speed optimization', fixed: true },
  { slug: 'figma-to-wordpress', label: 'Figma to WordPress', fixed: true },
  { slug: 'wordpress-migration-service', label: 'Migration and hosting', fixed: true },
  { slug: 'google-ads-setup', label: 'Google Ads setup', fixed: true },
  { slug: 'law-firm-website-developer', label: 'Law firm websites' },
  { slug: 'multilingual-wordpress-sites', label: 'Multilingual WordPress' },
  { slug: 'wordpress-job-board-developer', label: 'Job board websites' },
  { slug: 'white-label-wordpress-developer', label: 'White-label WordPress' },
  { slug: 'quickbooks-website-integration', label: 'QuickBooks integration' },
  { slug: 'greenhouse-wordpress-integration', label: 'Greenhouse job board' },
  { slug: 'b2b-wholesale-ordering-portal', label: 'B2B ordering portal' },
  { slug: 'custom-crm-development', label: 'Custom CRM' },
  { slug: 'ai-automation', label: 'AI automation and integration' },
  { slug: 'drupal-7-migration', label: 'Drupal migration' },
  { slug: 'drupal-10-to-11-upgrade', label: 'Drupal 11 upgrade' },
  { slug: 'drupal-support-maintenance', label: 'Drupal support' },
  { slug: 'wpbakery-to-beaver-builder-migration', label: 'WPBakery migration' },
  { slug: 'legacy-php-upgrade', label: 'PHP 8 upgrade' },
]
