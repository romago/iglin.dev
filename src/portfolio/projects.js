// Case studies for iglin.dev/work/ and portfolio.iglin.dev. Facts come from public/projects.md;
// keep them in sync and never add contact details here (the portfolio has none).
// The heaviest screenshots also have an AVIF; the WebP stays as the fallback for older browsers.
import pmHome from './shots/peoplemovers-home-mobile.webp'
import pmHomeAvif from './shots/peoplemovers-home-mobile.avif'
import pmWhiteGlove from './shots/peoplemovers-wg-full.webp'
import pmWhiteGloveAvif from './shots/peoplemovers-wg-full.avif'
import flsFull from './shots/fls-full.webp'
import flsFullAvif from './shots/fls-full.avif'
import flsMobile from './shots/fls-mobile.webp'
import araksHome from './shots/araks-home-full.webp'
import araksHomeAvif from './shots/araks-home-full.avif'
import araksCatalog from './shots/araks-catalog-mobile.webp'
import araksCatalogAvif from './shots/araks-catalog-mobile.avif'
import araksAdminSales from './shots/araks-admin-sales.webp'
import araksAdminDashboard from './shots/araks-admin-dashboard.webp'
import araksAdminCatalog from './shots/araks-admin-catalog.webp'
import memphisFull from './shots/memphislaw-full.webp'
import memphisFullAvif from './shots/memphislaw-full.avif'
import memphisMobile from './shots/memphislaw-mobile.webp'
import mxFull from './shots/signifyd-mx-full.webp'
import mxFullAvif from './shots/signifyd-mx-full.avif'
import brMobile from './shots/signifyd-br-mobile.webp'
import signifydFull from './shots/signifyd-full.webp'
import signifydFullAvif from './shots/signifyd-full.avif'
import signifydMobile from './shots/signifyd-mobile.webp'
import emeaImage from './shots/signifyd-emea.webp'
import emeaVideo from './shots/signifyd-emea.mp4'
import cullmanFull from './shots/cullman-full.webp'
import cullmanFullAvif from './shots/cullman-full.avif'
import cullmanMobile from './shots/cullman-mobile.webp'
import cullmanMobileAvif from './shots/cullman-mobile.avif'
import tickdownDesktop from './shots/tickdown-desktop.webp'
import tickdownMobile from './shots/tickdown-mobile.webp'
import subscribeasyTickets from './shots/subscribeasy-tickets.webp'
import fourCornersHome from './shots/4cornerswork-home-full.webp'
import fourCornersJobs from './shots/4cornerswork-jobs-mobile.webp'
import subscribeasyMobile from './shots/subscribeasy-mobile.webp'

export const projects = [
  {
    id: 'signifyd',
    title: 'Signifyd',
    tagline: 'Corporate marketing website: plugins, integrations and speed',
    client: 'E-commerce fraud protection company',
    role: 'WordPress development',
    period: '2021 — present',
    url: 'https://www.signifyd.com',
    summary:
      'Long-term freelance collaboration since April 2021: ongoing development of the company’s WordPress marketing site, custom plugins, third-party data integrations, hosting, analytics, performance and localization.',
    bullets: [
      'Custom WordPress plugins and features with PHP, JavaScript, React and Chart.js; pages in Beaver Builder built from Figma and Sketch designs.',
      'REST API integrations with G2, Greenhouse and Marketo.',
      'Core Web Vitals optimization across the whole site.',
      'Manage WP Engine hosting for all installs (production, development, EMEA, Mexico and Brazil): environments, SSH and WP-CLI, deployments, page and object caching.',
      'Google Tag Manager, GA4 and Consent Mode v2.',
      'Localization through Smartling; Marketo forms and HTML email templates.',
    ],
    metrics: [
      { value: '30 → 96', label: 'Lighthouse performance score, signifyd.com' },
      { value: '5+ years', label: 'Continuous engagement since April 2021' },
    ],
    stack: ['WordPress', 'PHP', 'JavaScript', 'React', 'Chart.js', 'Beaver Builder', 'WP Engine', 'WP-CLI', 'REST API', 'Marketo', 'GTM', 'GA4', 'Smartling', 'Figma'],
    visual: {
      layout: 'browser',
      browser: { src: signifydFull, avif: signifydFullAvif, width: 1200, height: 5000, alt: 'signifyd.com homepage, full page', domain: 'signifyd.com', scroll: true },
      phone: { src: signifydMobile, width: 600, height: 5231, alt: 'signifyd.com on a phone' },
    },
  },
  {
    id: 'people-movers',
    title: 'People Movers',
    tagline: 'Moving company website: full redesign and a near-instant ad landing page',
    client: 'California moving company',
    role: 'Redesign · Performance · Accessibility',
    period: '2026',
    url: 'https://peoplemoverscalifornia.com',
    summary:
      'Rebuilt the whole WordPress site of a moving company serving Sacramento, the Bay Area and Los Angeles, then made the paid-ads landing page load almost instantly on phones without losing any lead tracking.',
    bullets: [
      'Redesigned the site on WordPress with Elementor Pro and a custom child theme: homepage, city and service landing pages, header, footer and mobile layouts.',
      'Made pages cacheable at the host and CDN, delayed third-party tags until first interaction and removed unused plugins and heavy assets.',
      'Built a lazy video loader (poster images, inline autoplay in Facebook and Instagram in-app browsers) and re-encoded all site videos.',
      'Fixed accessibility issues: heading order, contrast, quote form labels and autocomplete, accessible menu controls.',
      'Set up a safe workflow: Git mirror of the live site, rsync deploy scripts and a Puppeteer smoke test for layout, video, forms and click-to-call.',
    ],
    metrics: [
      { value: '33 → 98', label: 'Lighthouse mobile performance, ad landing page' },
      { value: '17.7 → 0.9 MB', label: 'Landing page weight' },
      { value: '89 → 100', label: 'Accessibility score' },
      { value: '40 → 5.3 MB', label: 'Site video after re-encoding' },
    ],
    stack: ['WordPress', 'Elementor Pro', 'PHP', 'JavaScript', 'WP-CLI', 'Cloudflare', 'Puppeteer', 'Lighthouse', 'GA4', 'GTM'],
    visual: {
      layout: 'browser',
      browser: { src: pmWhiteGlove, avif: pmWhiteGloveAvif, width: 792, height: 3500, alt: 'White glove moving page, full page', domain: 'peoplemoverscalifornia.com', scroll: true },
      phone: { src: pmHome, avif: pmHomeAvif, width: 600, height: 5231, alt: 'People Movers homepage on a phone' },
    },
  },
  {
    id: 'araks',
    title: 'Araks Inc',
    tagline: 'B2B ordering platform and CRM with a QuickBooks integration',
    client: 'Los Angeles wholesale food distributor',
    role: 'Development · CRM · Integration · DevOps',
    period: '2017 — 2026',
    url: 'https://araks.org',
    summary:
      'A B2B ordering platform with a built-in CRM for a wholesale food distributor. In November 2026 I moved it from Drupal 7 to Drupal 11 and redesigned it. Stores order from a catalog of about 1,700 products at their own prices, sales reps order for their stores, and staff run leads, customers, vendors, products and sales in one system, synced with QuickBooks Desktop. It runs on a DigitalOcean server I set up and maintain.',
    bullets: [
      'Migration from Drupal 7 / Commerce 1 to Drupal 11 / Commerce 3: products, customers and about 19,000 orders moved with the Migrate API, an incremental sync with automated reconciliation for a staged cutover, and every custom module rewritten.',
      'Redesign of the public site and the ordering flow: new homepage, catalog and contact page, and an order sheet that works on phones, iPads and older browsers.',
      'Hand-written QuickBooks Web Connector (SOAP / qbXML) endpoint: hourly price and inventory sync for ~7,500 items, customer sync and automatic export of web orders, replacing manual CSV exchange.',
      'CRM for the sales team: customer accounts with their own price levels, leads with approval and one-time price-list links, branded emails with a send log, and a live panel of signed-in customers with open cart totals. Each rep sees only their own customers’ orders.',
      'Staff dashboard: who is online, QuickBooks sync status, and a sales overview that shows each rep who owes money, who left an order unsent and who is due for a call.',
      'Catalog admin: one screen to upload and check product photos, set product and category deals and run the weekly special, plus a Gemini AI module that rewrote raw item names into clean titles and descriptions.',
      'Speed and technical SEO: WebP photos in three sizes with lazy loading, self-hosted fonts, deferred analytics, thousands of automatic 301 redirects, XML sitemap and schema.org JSON-LD.',
      'Production server on a DigitalOcean droplet: Ubuntu, Nginx, Apache, PHP 8.5 and MariaDB, tuned end to end, with HTTP/2, TLS 1.3 and encrypted off-site backups with a tested restore.',
    ],
    gallery: [
      {
        src: araksAdminSales,
        width: 1600,
        height: 1000,
        alt: 'Araks Foods staff dashboard: sales overview by rep with balances, open orders and customers to call',
        caption: 'Sales overview: balances, unsent orders and who to call next',
      },
      {
        src: araksAdminDashboard,
        width: 1600,
        height: 1000,
        alt: 'Araks Foods staff dashboard: customers online, QuickBooks sync status and shortcuts',
        caption: 'Who is online right now and the hourly QuickBooks sync',
      },
      {
        src: araksAdminCatalog,
        width: 1600,
        height: 1000,
        alt: 'Araks Foods catalog admin: products with prices, stock and deal badges',
        caption: 'Catalog admin: stock, prices and deals edited on the product cards',
      },
    ],
    galleryNote: 'Staff screens, shown with sample data.',
    metrics: [
      { value: '60 → 95–100', label: 'Homepage mobile PageSpeed score' },
      { value: '12.2 → 1.3 s', label: 'Homepage main content on a phone (LCP, median of 3 runs)' },
      { value: '19,000', label: 'Orders moved from Drupal 7 to Drupal 11' },
      { value: '7,500', label: 'Items with prices and stock synced hourly from QuickBooks' },
    ],
    stack: ['Drupal 11', 'Drupal Commerce', 'Migrate API', 'PHP 8.5', 'MariaDB', 'QuickBooks qbXML', 'SOAP', 'Gemini API', 'DigitalOcean', 'Nginx', 'Apache', 'HestiaCP'],
    visual: {
      layout: 'browser',
      browser: { src: araksHome, avif: araksHomeAvif, width: 1200, height: 3348, alt: 'Araks homepage, full page', domain: 'araks.org', scroll: true },
      phone: { src: araksCatalog, avif: araksCatalogAvif, width: 600, height: 5231, alt: 'Araks wholesale catalog on a phone' },
    },
  },
  {
    id: 'fls',
    title: 'FLS Transportation',
    tagline: 'Logistics company website: server move, page builder rebuild and a French version',
    client: 'North American freight brokerage',
    role: 'Migration · Localization · SEO',
    period: '2025 — 2026',
    url: 'https://www.flstransport.com',
    summary:
      'Moved the WordPress site of a freight brokerage and logistics company to a custom server, moved it from WPBakery to Beaver Builder with an improved design, and added a French (Canada) version.',
    bullets: [
      'Migrated the WordPress site from its previous hosting to a custom server and set it up for production.',
      'Rebuilt the whole site in Beaver Builder instead of WPBakery Page Builder, with an improved design, a custom child theme and ACF-driven content.',
      'Developed custom Beaver Builder modules (PHP, JavaScript, CSS) as reusable, editable components.',
      'Built a custom WordPress localization plugin for the French (Canada) version: /fr/ URLs, a language switcher and hreflang links (en-US, fr-CA, x-default).',
      'SEO with Yoast: titles and meta descriptions, schema.org JSON-LD and multilingual SEO for the bilingual site.',
    ],
    metrics: [
      { value: 'EN + FR', label: 'Bilingual site on a custom localization plugin' },
      { value: '100%', label: 'Pages moved from WPBakery to Beaver Builder' },
    ],
    stack: ['WordPress', 'Beaver Builder', 'Custom BB modules', 'WPBakery', 'PHP', 'ACF', 'JavaScript', 'Yoast SEO', 'JSON-LD', 'hreflang', 'GA4', 'GTM', 'HubSpot'],
    visual: {
      layout: 'browser',
      browser: { src: flsFull, avif: flsFullAvif, width: 1200, height: 5000, alt: 'flstransport.com homepage, full page', domain: 'flstransport.com', scroll: true },
      phone: { src: flsMobile, width: 600, height: 5231, alt: 'flstransport.com on a phone' },
    },
  },
  {
    id: 'arthur-ray',
    title: 'Arthur Ray Law Offices',
    tagline: 'Law firm websites: custom theme redesign and technical SEO',
    client: 'Memphis law firm, two websites',
    role: 'Redesign · Technical SEO · Core Web Vitals',
    period: '2026',
    url: 'https://www.memphislaw.com',
    summary:
      'Redesigned memphislaw.com with a new custom WordPress theme and handled technical SEO, performance and security for both of the firm’s sites.',
    bullets: [
      'New responsive theme built on ACF flexible-content sections, now running as a focused one-page site.',
      'Sticky header with an always-visible click-to-call button on desktop and mobile.',
      'Google reviews plugin: syncs the rating from the Places API weekly and renders a crawlable reviews block instead of a third-party slider.',
      'Full SEO audit with fixes to indexing, sitemaps and caching, schema.org JSON-LD (LegalService, Person, FAQPage), and new landing pages for local searches on the bankruptcy site.',
      'Page-specific critical CSS, font loading for LCP and reserved space for late-loading forms.',
    ],
    metrics: [
      // PageSpeed Insights gave 100 on 2026-12-08; Lighthouse medians on 2026-12-18 and 2026-12-29: 99. The rest: medians, 2026-12-18
      { value: '100', label: 'Best desktop PageSpeed score, memphislaw.com homepage' },
      { value: '1.0 s', label: 'Desktop LCP, memphislaw.com homepage' },
      { value: '0.00', label: 'Layout shift (CLS) on both homepages' },
      { value: '80 → 100', label: 'Accessibility score, filingbankruptcymemphis.com homepage' },
    ],
    stack: ['WordPress', 'Custom theme', 'ACF Pro', 'PHP', 'WP-CLI', 'WP Rocket', 'JSON-LD', 'Search Console', 'Places API'],
    visual: {
      layout: 'browser',
      browser: { src: memphisFull, avif: memphisFullAvif, width: 1200, height: 4790, alt: 'memphislaw.com homepage, full page', domain: 'memphislaw.com', scroll: true },
      phone: { src: memphisMobile, width: 600, height: 5231, alt: 'memphislaw.com on a phone' },
    },
  },
  {
    id: 'fourcornerswork',
    title: '4CornersWork',
    tagline: 'Local job board for trades and oilfield work, rebuilt on WordPress',
    client: 'Job board for the Four Corners region (NM, CO, AZ, UT)',
    role: 'Design · Development · Payments',
    period: '2026',
    url: 'https://4cornerswork.com',
    summary:
      'A local job board for oilfield, electrical, construction and other trades jobs in the Four Corners area of New Mexico, Colorado, Arizona and Utah. I audited the old site and rebuilt it from a stock job board theme into a custom job site on WP Job Manager: search, job pages, applying, the employer side and paid job posting.',
    bullets: [
      'Brand and UI: a logo and a Four Corners states icon generated as SVG with Python, a steel and safety-orange palette, and a homepage with one search bar, trade cards and the latest jobs.',
      'Job search with filters by trade, town (with live counts), job type and date posted, a mobile filter panel, and job cards with pay and New tags.',
      'Job pages with labeled job facts, similar jobs, SEO titles and Google for Jobs (JobPosting) pay data, plus a Quick Apply that needs no account and emails the resume to the employer.',
      'Employer side: a card-based dashboard (status, views, edit, mark filled, duplicate, renew), a simpler posting form, and town validation with geocoding limited to the four states.',
      'Paid job posting with WooCommerce and Stripe, tested end to end with a real order, and every site email reworked into one branded template.',
    ],
    metrics: [
      { value: '32 → 12', label: 'Fields in the job posting form' },
    ],
    stack: ['WordPress', 'WP Job Manager', 'WooCommerce', 'Stripe', 'PHP', 'JavaScript', 'CSS', 'JobPosting schema', 'Google Maps API', 'WP-CLI'],
    visual: {
      layout: 'browser',
      browser: { src: fourCornersHome, width: 1200, height: 3689, alt: '4CornersWork homepage, full page', domain: '4cornerswork.com', scroll: true },
      phone: { src: fourCornersJobs, width: 600, height: 5105, alt: '4CornersWork job list on a phone, full page' },
    },
  },
  {
    id: 'tickdown',
    title: 'Tickdown',
    tagline: 'Full-stack notes app with checklists that sort themselves',
    client: 'My own product, built for daily use',
    role: 'Product · Full-stack development · DevOps',
    period: '2026',
    links: [
      { label: 'Try the live demo', url: 'https://tickdown.iglin.dev' },
      { label: 'Source on GitHub', url: 'https://github.com/romago/tickdown' },
    ],
    summary:
      'A self-hosted alternative to Apple Notes that works the same on desktop and phone. When you check off a task, it drops below the open ones, so whatever’s left to do always stays on top. I designed, built and deployed the whole stack: React front end, Node.js API, MongoDB and the Docker setup on my own server.',
    bullets: [
      'React 18 + Vite + Tailwind front end with a TipTap (ProseMirror) rich text editor, Zustand state and debounced autosave.',
      'Custom ProseMirror plugin that moves checked items below open ones, plus touch handling so checkboxes work reliably on phones.',
      'Node.js + Express REST API on MongoDB (Mongoose): notes, folders with colors, pinning and live search.',
      'Accounts with JWT and bcrypt-hashed passwords, per-user data scoping and a public demo mode with sign-ups turned off and a locked demo account.',
      'Mobile-first layout: bottom navigation, sliding panels and a scrollable toolbar.',
      'Deployed with Docker Compose behind Nginx on an Ubuntu VPS with Let’s Encrypt: isolated Docker network, localhost-only ports, memory limits and a nightly cron that resets the demo.',
    ],
    metrics: [],
    stack: ['React', 'Vite', 'Tailwind CSS', 'TipTap / ProseMirror', 'Zustand', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Docker Compose', 'Nginx'],
    visual: {
      layout: 'browser',
      browser: { src: tickdownDesktop, width: 1800, height: 1125, alt: 'Tickdown on desktop: folders, note list and a checklist', domain: 'tickdown.iglin.dev' },
      phone: { src: tickdownMobile, width: 780, height: 1688, alt: 'Tickdown note list on a phone' },
    },
  },
  {
    id: 'usacs',
    title: 'USACS: The Shift & Cullman EM Fellows',
    tagline: 'Two healthcare sites rebuilt on a client’s new brand, as a subcontractor for a web agency',
    client: 'White-label work for a web agency',
    role: 'Figma to WordPress · Theme development',
    period: '2026',
    links: [
      { label: 'Cullman EM Fellows', url: 'https://cullman.emfellows.com' },
      { label: 'The Shift blog', url: 'https://theshift.usacs.com' },
    ],
    summary:
      'For a web agency I redesigned two WordPress sites for its client USACS, an emergency medicine physician group, to match the new 2026 brand: the company blog The Shift and the site of its emergency medicine fellowship in Cullman, Alabama. The agency provided the designs in Figma; I implemented them in code.',
    bullets: [
      'Cullman EM Fellows: the previous theme’s source files had been lost, so I rebuilt the theme from scratch as a WordPress block theme (Full Site Editing, theme.json), implementing the agency’s Figma design in the new brand palette and typography.',
      'Custom ACF blocks (home hero, content and image, two-column cards, form), each with its own JavaScript and CSS built with @wordpress/scripts, so editors assemble pages from branded components.',
      'Built the fellowship pages and the application and contact forms with Gravity Forms and reCAPTCHA.',
      'The Shift: implemented the agency’s Figma design and moved the blog to the new brand (Spectral and Inter type, new palette, WebP hero, SVG logo), with new post cards, categories, signup form, search and pagination.',
      'Made the blog share the header and footer of the new Alpine.js-based usacs.com: Alpine components for the mega menu, mobile menu and search, and a MutationObserver that restores Alpine directives in the imported markup.',
      'Replaced Font Awesome (about 1,600 lines of SCSS plus font files) with inline SVG icons and Material Symbols.',
    ],
    metrics: [
      { value: '2 sites', label: 'Redesigned in the new 2026 brand' },
      { value: '4', label: 'Custom ACF blocks in a new block theme' },
      { value: '~500 lines', label: 'Alpine.js header integration for the blog' },
    ],
    stack: ['WordPress', 'Block theme (FSE)', 'ACF blocks', '@wordpress/scripts', 'PHP', 'JavaScript', 'Alpine.js', 'Sass', 'Foundation', 'Gravity Forms', 'WP Engine', 'Figma'],
    visual: {
      layout: 'browser',
      browser: { src: cullmanFull, avif: cullmanFullAvif, width: 1200, height: 5000, alt: 'cullman.emfellows.com homepage, full page', domain: 'cullman.emfellows.com', scroll: true },
      phone: { src: cullmanMobile, avif: cullmanMobileAvif, width: 600, height: 5231, alt: 'cullman.emfellows.com homepage on a phone' },
    },
  },
  {
    id: 'signifyd-latam',
    title: 'Signifyd Mexico & Brazil',
    tagline: 'Localized sites built from scratch, then moved to the new brand design',
    client: 'E-commerce fraud protection company',
    role: 'Migration · Localization · Automation',
    period: 'Signifyd engagement · redesign 2026',
    url: 'https://mx.signifyd.com',
    summary:
      'Built the Spanish (Mexico) and Portuguese (Brazil) WordPress sites from scratch and linked them to the other regional sites with hreflang. In 2026 moved both to the company’s new brand design with a scripted, reversible go-live.',
    bullets: [
      'Built both sites from scratch, localized them into Spanish and Portuguese and set up hreflang across all regional versions.',
      'Migrated 22 pages, the global header and footer, blog and customer-story templates for Mexico to the new design, then reused the work for Brazil.',
      'WP-CLI import and export tooling for Beaver Builder layouts, media and SEO meta, with a render check before every write.',
      'Node.js (PostCSS) tool that removes unused layout CSS by testing selectors against the rendered pages.',
      'Go-live script with dry run, snapshots and rollback; carried over hreflang and canonical tags.',
      'Imported Spanish translations from the localization team’s sheet with mismatch checks.',
    ],
    metrics: [
      { value: '−97%', label: 'Page layout CSS (52 KB → 1.2 KB)' },
      { value: '22', label: 'Pages migrated to the new design' },
      { value: '2', label: 'Sites built from scratch: Spanish and Portuguese' },
    ],
    stack: ['WordPress', 'Beaver Builder', 'PHP', 'WP-CLI', 'Node.js', 'PostCSS', 'Python', 'Google Sheets API', 'Yoast SEO', 'hreflang', 'WP Engine'],
    visual: {
      layout: 'browser',
      browser: { src: mxFull, avif: mxFullAvif, width: 1200, height: 4880, alt: 'mx.signifyd.com homepage, full page', domain: 'mx.signifyd.com', scroll: true },
      phone: { src: brMobile, width: 600, height: 5231, alt: 'br.signifyd.com on a phone' },
    },
  },
  {
    id: 'subscribeasy',
    title: 'SubscribEasy',
    tagline: 'CRM and billing platform for TV subscriptions: full front-end redesign',
    client: 'Polish TV Company (in-house platform)',
    role: 'UI redesign · Front-end',
    period: '2012 — 2020',
    summary:
      'SubscribEasy is the CRM and billing platform behind the company’s TV subscription services. Staff and dealers use it to sign up customers and manage their subscriptions, set-top boxes, orders, payments, calls and support tickets. I redesigned the entire user interface: layout, navigation, screens and the mobile version.',
    bullets: [
      'A new layout and navigation for every section: customers, subscriptions, set-top boxes, leads, sales, dealers, products, shipping, missed calls and notifications.',
      'Support desk screens: ticket lists with queues, assignees, watchers, filters and grading, and ticket forms with public replies and internal notes.',
      'Messaging and actions: email, SMS and push notification dialogs with templates, customer action history and surveys.',
      'A reports hub with dozens of reports grouped by sales, calls, representatives, tickets, set-top boxes and finances.',
      'Responsive views so staff can work with customers and tickets from a phone.',
    ],
    metrics: [],
    stack: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'jQuery', 'UI/UX', 'Responsive design'],
    visual: {
      layout: 'browser',
      browser: { src: subscribeasyTickets, width: 1356, height: 994, alt: 'SubscribEasy ticket list with queues and filters', domain: 'subscribeasy.com' },
      phone: { src: subscribeasyMobile, width: 372, height: 812, alt: 'SubscribEasy customer action history on a phone' },
    },
  },
  {
    id: 'signifyd-emea',
    title: 'Signifyd EMEA',
    tagline: 'Regional website for Europe and the Middle East',
    client: 'E-commerce fraud protection company',
    role: 'Front-end & WordPress',
    period: '2021 — present',
    summary:
      'A responsive regional website with a modern design, API integrations and a focus on speed and conversions.',
    bullets: [
      'Built the responsive website with a modern design on React, WordPress and SCSS.',
      'Integrated APIs and optimized the site for speed and conversion.',
    ],
    metrics: [],
    stack: ['React', 'WordPress', 'PHP', 'REST API', 'SCSS'],
    visual: {
      layout: 'video',
      browser: { src: emeaImage, width: 1440, height: 891, video: emeaVideo, alt: 'Signifyd EMEA homepage', domain: 'signifyd.com' },
    },
  },
]

export const earlier = [
  {
    title: 'Western Digital',
    role: 'Web Developer',
    period: '2020 — 2021',
    text: 'Cross-browser page layouts in Adobe Experience Manager, bug fixes and content updates in SAP Hybris.',
    stack: ['AEM', 'HTML', 'CSS', 'JavaScript', 'SAP Hybris'],
  },
  {
    title: 'Polish TV Company',
    role: 'Web & Application Developer',
    period: '2012 — 2020',
    text: 'Eight years of websites and web apps: a full front-end redesign of SubscribEasy, the company’s subscription CRM and billing platform, a React / Redux app inside an existing site, WordPress, Magento and Drupal templates, UI/UX mockups, email templates and LAMP servers.',
    stack: ['PHP', 'React', 'Redux', 'WordPress', 'Magento', 'Drupal', 'MySQL'],
  },
]
