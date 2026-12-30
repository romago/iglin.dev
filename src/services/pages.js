// Niche service pages at /services/<slug>/, one object per page. scripts/prerender.mjs turns each into
// static HTML with its own title, description, canonical, JSON-LD and a sitemap entry.
// Facts must come from public/projects.md. DRAFT pages are reviewed by Roman before they go live.

export const nichePages = [
  {
    slug: 'quickbooks-website-integration',
    draft: false,
    metaTitle: 'Website & WooCommerce QuickBooks Integration | Roman Iglin',
    metaDescription:
      'Custom QuickBooks integration for your website or WooCommerce store: orders, products, prices, inventory and customers sync with QuickBooks Desktop.',
    service: 'QuickBooks integration for websites and online stores',
    eyebrow: 'Order and inventory sync',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'QuickBooks integration',
    h1: 'QuickBooks integration for your WooCommerce store or website',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'Why connect QuickBooks to your website',
      compare: 'WooCommerce QuickBooks integration: plugin or custom?',
      steps: 'QuickBooks Desktop API: how the sync works',
      case: 'QuickBooks integration case study: a wholesale ordering site',
      pricing: 'QuickBooks integration cost',
      faq: 'QuickBooks integration FAQ',
    },
    lead:
      'I build custom QuickBooks integrations for websites and WooCommerce stores. Orders flow into QuickBooks Desktop, while prices and inventory stay current on your site. No more retyping orders or passing spreadsheets around.',
    proof: 'For one distributor, about 7,500 items sync every hour.',
    problems: [
      'Your team enters web orders in QuickBooks by hand every day.',
      'Prices and inventory on the site lag behind QuickBooks because someone exports them by hand or only once a week.',
      'Customers exist on the site but not in QuickBooks, or the other way around.',
      'You run QuickBooks Desktop, so connectors built for QuickBooks Online don’t fit.',
    ],
    compare: {
      intro: 'Some stores don’t need custom work. Look at a ready-made connector first, because it costs less.',
      items: [
        { title: 'Ready-made plugin', fit: 'Best for a standard WooCommerce store', text: 'Connectors cover the usual flow: orders, customers and stock levels. You work within the fields and rules they support. Make sure yours works with QuickBooks Desktop, because some support only QuickBooks Online.' },
        { title: 'Custom integration', fit: 'Best for customer-specific prices, sales reps or your own rules', text: 'Every field follows the way you already work: price levels, vendors, sales orders and purchase orders. It runs on your own server, logs every job and doesn’t need a connector subscription.' },
        { title: 'CSV export by hand', fit: 'Best for a few orders a week', text: 'It costs nothing and is fine while volume is low. Once prices change every day or someone spends hours retyping orders, a sync pays off.' },
      ],
    },
    steps: [
      { title: 'Map the data', text: 'We agree on what syncs in which direction: items, prices, inventory, customers, vendors and orders, and which QuickBooks fields each one maps to.' },
      { title: 'Build the Web Connector endpoint', text: 'A SOAP / qbXML service on your web server with a job queue. The Web Connector on your QuickBooks computer calls it on a schedule, so you don’t need to open an inbound connection to that computer for the sync.' },
      { title: 'Sync both ways', text: 'Products, prices and inventory flow from QuickBooks to the site, and web orders go into QuickBooks as Sales Orders. Every job is queued and logged.' },
      { title: 'Go live and watch', text: 'I test with your real data before the manual process is switched off, then watch the first live syncs and fix anything that doesn’t match.' },
    ],
    caseStudy: {
      projectId: 'araks',
      intro: 'A Los Angeles wholesale food distributor took store orders on its B2B ordering platform and CRM but moved prices, inventory and orders in and out of QuickBooks Desktop with CSV and Excel files. I built the integration from scratch.',
    },
    review: {
      text: 'Roman has been our web developer since 2017. He built and maintains our wholesale ordering site and the server it runs on. He connected the site to QuickBooks, so products, prices, stock and orders now sync automatically instead of by hand. Checkout went from 7–13 seconds to about half a second. He is responsive, explains things clearly, and keeps the site secure and backed up.',
      author: 'Aram Arutyunyan',
      role: 'Araks Inc (wholesale food distributor)',
      source: { label: 'IONOS', url: 'https://partnernetwork.ionos.com/partner/roman.iglin#ratings' },
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 2000, text: 'One-way sync: prices and inventory from QuickBooks to your site' },
        { price: 6000, text: 'Two-way sync: orders and customers too' },
      ],
      text: 'The price depends on what syncs, in which direction, and which website platform you use. Tell me about your setup, and I’ll reply by email with a ballpark price.',
    },
    // Questions phrased the way people search for them. [label](url) becomes a link on the page.
    faq: [
      { q: 'How do I connect my website to QuickBooks Desktop?', a: 'Through the QuickBooks Web Connector, the free Intuit app that runs next to QuickBooks Desktop. Your website gets a SOAP endpoint that speaks qbXML; the Web Connector calls it on a schedule and passes requests to QuickBooks and the answers back. That’s how the [Araks integration](#case) works. I wrote up [how the Web Connector works and the errors I ran into](/articles/quickbooks-web-connector-drupal/).' },
      { q: 'Can I sync inventory and prices from QuickBooks Desktop to my online store?', a: 'Yes. In the project above, product names, prices and inventory for about 7,500 items sync from QuickBooks to the website every hour, and customers and vendors once a day.' },
      { q: 'Can website orders go into QuickBooks Desktop automatically?', a: 'Yes. Web orders are created in QuickBooks as Sales Orders, and restocking orders as Purchase Orders, with no CSV or Excel files in between. If you don’t take orders online yet, start with a [B2B ordering portal](/services/b2b-wholesale-ordering-portal/).' },
      { q: 'Can you integrate QuickBooks Desktop with WooCommerce?', a: 'Yes. The Web Connector endpoint runs on any site with a server and a database: WordPress and WooCommerce, Drupal Commerce or custom PHP. The project above runs on Drupal Commerce. With WooCommerce, the QuickBooks side works the same way, and the products and orders are mapped to WooCommerce instead. [Describe your setup](/#estimate) and get a ballpark price.' },
      { q: 'Can you connect QuickBooks Desktop to Shopify?', a: 'Yes, with one extra piece. Shopify doesn’t let you run your own code on its servers, so the Web Connector endpoint lives on a small separate server that reads products and orders through the Shopify API. [Tell me what you need to sync](#contact).' },
      { q: 'Is there a QuickBooks Desktop API?', a: 'Not a web API like the one QuickBooks Online has. QuickBooks Desktop works through its SDK, which exchanges qbXML messages, and the Web Connector is how a website can use it. That’s what I build on.' },
      { q: 'Do you do QuickBooks Online API integration?', a: 'QuickBooks Online has its own REST API and doesn’t use the Web Connector, so it’s a separate build. The project above uses QuickBooks Desktop. If you’re on QuickBooks Online, [send me your setup](#contact) and I’ll tell you what it would take.' },
      { q: 'How much does a custom QuickBooks Desktop integration cost?', a: 'A one-way sync of prices and inventory starts at $2,000. A two-way sync that also covers orders and customers starts at $6,000. The final price depends on your website platform and pricing rules. [Get a quick estimate](/#estimate) in about 20 seconds, then leave your email for a firm quote.' },
      { q: 'Do I have to open a port on the QuickBooks computer?', a: 'No. The Web Connector on the QuickBooks computer connects out to your website, so you don’t need to open an inbound connection to that computer. Syncs run while the computer and QuickBooks are available, and queued jobs catch up once they’re back.' },
    ],
  },
  {
    slug: 'landing-page-speed-optimization',
    draft: false,
    metaTitle: 'Website Speed Optimization Service | Roman Iglin',
    metaDescription:
      'Website speed optimization service for WordPress: I fix what slows your site down on phones and keep GA4, Google Ads and Meta Pixel tracking intact.',
    service: 'Website speed optimization',
    eyebrow: 'Core Web Vitals and PageSpeed',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'Website speed optimization',
    h1: 'Website speed optimization service for WordPress',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'Why your website is slow on phones',
      steps: 'How I speed up a WordPress site',
      case: 'Page speed case study: a moving company',
      pricing: 'Website speed optimization cost',
      faq: 'WordPress speed optimization FAQ',
    },
    lead:
      'My website speed optimization service covers everything from one landing page to a whole WordPress site. I find what’s slowing it down, fix it at the source, then test your forms and tracking to make sure leads still come through.',
    proof: 'At Signifyd, the Lighthouse performance score went from about 30 to 96.',
    problems: [
      'Your pages take several seconds to show anything on a phone, so visitors give up and leave.',
      'PageSpeed Insights shows a red score and failing Core Web Vitals.',
      'Speed plugins either broke something or changed nothing.',
      'You pay for ad clicks that open a slow landing page, but you’re afraid that touching the scripts will break conversion tracking.',
    ],
    steps: [
      { title: 'Measure', text: 'I run Lighthouse and PageSpeed Insights, Google’s speed tests, on your key pages the way a phone sees them and list what slows them down: images, video, fonts, third-party tags and the server response.' },
      { title: 'Cut the weight', text: 'Resize and compress images, re-encode video and load it only near the screen, and remove plugins and assets the site doesn’t use.' },
      { title: 'Cache and defer', text: 'Make the HTML cacheable at the host and the CDN, and delay third-party tags until the visitor interacts, so the page itself paints first.' },
      { title: 'Check leads and tracking', text: 'Before and after, I compare GA4, Google Ads and Meta Pixel hits and test the quote form, click-to-call and in-app browsers, so nothing that brings you leads breaks.' },
    ],
    caseStudy: {
      projectId: 'people-movers',
      intro: 'A California moving company sent its paid traffic to a Sacramento landing page that weighed 17.7 MB and scored 33 for mobile performance in Lighthouse.',
    },
    offer: {
      kind: 'packages',
      groups: [{ service: 'speed' }],
      notes: [
        'Fixed, one-time prices. Not sure which one you need? Start with the free audit: you get a written report and can stop there.',
      ],
    },
    faq: [
      { q: 'Why is my WordPress site so slow on mobile?', a: 'Usually because of heavy images and background videos, plugins and assets the page never uses, and third-party tags (chat widgets, pixels, heatmaps) that load before the page itself. The [People Movers page](#case) weighed 17.7 MB before the work.' },
      { q: 'Does Elementor slow down a WordPress site?', a: 'It adds its own CSS, scripts and markup, but it’s rarely the main problem. The [People Movers page](#case) stayed on Elementor and still went from 33 to 96–98 for mobile performance in Lighthouse.' },
      { q: 'Will speeding up my site break my Google Ads or Meta Pixel tracking?', a: 'It should not, and I check it. In the project above, GA4, Google Ads, Meta Pixel and Clarity sent identical hits before and after the tags were delayed until the first interaction. If conversions aren’t tracked yet, that’s part of my [Google Ads setup](/services/google-ads-setup/).' },
      { q: 'Do I need a new theme or a full rebuild to get a fast website?', a: 'Usually not. The People Movers page kept its Elementor design; the speed came from caching, lighter media and loading third-party tags later. If the server itself is slow, a [move to a better host](/services/wordpress-migration-service/) can be part of the fix.' },
      { q: 'How fast can a WordPress site get on a phone?', a: 'The landing page in the case study now scores 96–98 for mobile performance in Lighthouse, weighs about 0.9 MB instead of 17.7 MB, and scores 98–99 on desktop.' },
      { q: 'Do you speed up sites that aren’t on WordPress?', a: 'Yes. On a wholesale site that runs on Drupal Commerce, the homepage went from 60 to 95–100 for mobile performance in PageSpeed Insights, and its main content now appears in 1.3 seconds instead of 12.2. The prices above are for WordPress, so [tell me about your site](#contact) and I’ll send a quote.' },
      { q: 'How much does WordPress speed optimization cost?', a: 'Fixing one key page, like your homepage or an ad landing page, is a fixed-price package for $450 with before-and-after measurements. Speeding up the whole site is $900, and the [audit](#pricing) is free.' },
      { q: 'Can you audit my site first?', a: 'Yes, for free. You get an audit of the whole site with a written report and a prioritized fix list, with no obligation to order the fixes. [Order the free audit](#pricing).' },
    ],
  },
  {
    slug: 'figma-to-wordpress',
    draft: false,
    metaTitle: 'Figma to WordPress Conversion Service | Roman Iglin',
    metaDescription:
      'Figma to WordPress conversion by a senior developer: a fast, responsive site that matches your design and is easy to edit. Fixed prices from $450.',
    service: 'Figma to WordPress conversion',
    eyebrow: 'Custom theme development',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'Figma to WordPress',
    h1: 'Figma to WordPress conversion service',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'When you need a Figma to WordPress developer',
      compare: 'Figma to WordPress: block theme, Elementor or plugin?',
      steps: 'How I convert a Figma design to WordPress',
      case: 'Figma to WordPress examples: two healthcare sites',
      pricing: 'Figma to WordPress cost',
      faq: 'Figma to WordPress FAQ',
    },
    lead:
      'I turn your Figma design into a fast, responsive WordPress site your team can edit without a developer. Every Figma to WordPress package has a fixed price and a delivery time.',
    proof: 'I built a fellowship program site from Figma on a brand-new block theme.',
    problems: [
      'The design is finished and approved, but it’s been sitting in Figma because there’s nobody to build it.',
      'You tried a Figma to WordPress converter, and the page falls apart on a phone.',
      'Your last site came out “close enough”: wrong fonts, uneven spacing, buttons that don’t match.',
      'Changing one line of text means paying a developer, because the pages weren’t built to be edited.',
    ],
    compare: {
      intro: 'There are three common ways to get from a mockup to a working site. I’ll recommend one after I’ve seen your file and know who’s going to edit the pages.',
      items: [
        { title: 'Custom block theme', fit: 'Best for a site you plan to keep for years', text: 'Your design becomes a set of blocks in the standard WordPress editor. Pages load only the code they need, there’s no page builder license to renew, and editors can’t break the layout by accident.' },
        { title: 'Elementor', fit: 'Best if your team already uses it', text: 'Editors get drag-and-drop control over every section. The pages carry more code, so images and scripts need extra care to keep them fast.' },
        { title: 'Converter plugin', fit: 'Best for a quick draft', text: 'Plugins and AI tools can copy a frame into WordPress in minutes. Expect to fix the mobile layout, headings, forms and repeated styles by hand before it’s ready for customers.' },
      ],
    },
    steps: [
      { title: 'Send me the Figma file', text: 'I go through every frame and list what’s missing, like mobile layouts, hover states or form messages. Then I confirm the scope and the price by email.' },
      { title: 'Turn the design into blocks', text: 'Fonts, colors and spacing go into the theme first. Sections that repeat become blocks with simple fields for text, images and links.' },
      { title: 'Build the pages', text: 'I put the pages together, connect the forms and check them on phones, tablets and desktops. You get a private link to review before launch.' },
      { title: 'Launch on your hosting', text: 'The site goes live with page titles, descriptions and image sizes taken care of. If you don’t have hosting yet, I’ll help you pick it.' },
    ],
    caseStudy: {
      projectId: 'usacs',
      intro: 'A physician group rolled out a new brand in 2026, and its agency had the designs for two WordPress sites ready in Figma. I built both: a fellowship program site on a brand-new block theme, and a redesign of the company blog.',
    },
    review: {
      text: 'Fantastic experience working with Roman. He is knowledgeable, articulate, and very detail oriented. We plan to continue working with him on future projects.',
      author: 'Christopher H.',
      role: 'WordPress theme update for design changes · Apr 2026',
      source: { label: 'Upwork', url: 'https://www.upwork.com/freelancers/~01804b6061bf805cfd' },
    },
    offer: {
      kind: 'packages',
      groups: [{ service: 'figma-wordpress' }],
      notes: [
        'Fixed, one-time prices. The clock starts once I have the final design, your content and access to your hosting.',
        'More than 10 pages, a store or something custom? [Get an instant AI estimate](/#estimate).',
      ],
    },
    // Questions from Google's autocomplete and "People also ask" for US searches, checked 2026-12-16.
    faq: [
      { q: 'How much does it cost to convert a Figma design to WordPress?', a: 'A landing page is $450, a site of up to 5 pages is $1,500, and up to 10 pages on a custom block theme is $3,000. For anything bigger, the price mostly depends on how many unique layouts there are, not on how many pages share them.' },
      { q: 'Can you import a Figma design straight into WordPress?', a: 'Not with WordPress alone. Plugins can copy a frame over, but Figma only describes how the page looks. Which parts are editable, how the menu works on a phone and what happens when someone submits a form still have to be built.' },
      { q: 'Can you convert Figma to Elementor?', a: 'Yes, if that’s what your team likes to edit in. I use Elementor Pro with templates for the header, the footer and repeating sections. One Elementor site I redesigned also has a landing page that scores 96–98 on phones, so it [doesn’t have to be slow](/services/landing-page-speed-optimization/).' },
      { q: 'Will the WordPress site look exactly like my Figma design?', a: 'That’s the goal: the same fonts, colors, spacing and images. A mockup shows only a couple of screen sizes, so I fill in what happens in between and ask you when there’s more than one reasonable answer. You review everything before launch.' },
      { q: 'What do you need from my Figma file?', a: 'Every unique page for desktop and mobile, the fonts you’re licensed to use, and the final text and images. Named styles and components speed things up, but a messy file is fine too. If mobile designs are missing, I can work the layout out from the desktop version.' },
      { q: 'How long does a Figma to WordPress project take?', a: 'Allow 3 days for a landing page, 7 for a small site and 14 for a custom block theme. Most delays come from missing text and photos, so it helps to have those ready.' },
      { q: 'Can I edit the pages myself after launch?', a: 'Yes. You change text, images and links in the regular WordPress editor and build new pages from the same blocks. The styling stays in the theme, so a new page matches the rest of the site.' },
      { q: 'Is WordPress still worth it in 2026?', a: 'If you update your site regularly, yes. It’s free and open source, you can move it to any host, and it’s easy to find someone who knows it. If it’s a single page that never changes, you may not need WordPress at all, and I’ll tell you so.' },
      { q: 'Do you work with agencies?', a: 'Yes, under your brand and without contacting your client. See [white-label WordPress development](/services/white-label-wordpress-developer/).' },
    ],
  },
  {
    slug: 'wordpress-migration-service',
    draft: false,
    metaTitle: 'WordPress Migration Service, Hosting & VPS | Roman Iglin',
    metaDescription:
      'WordPress migration service from $120. I move your site to a new host or your own VPS, help you choose a hosting plan, and take care of DNS and SSL.',
    service: 'WordPress migration, hosting and VPS setup',
    eyebrow: 'Move to a new host',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'WordPress migration',
    h1: 'WordPress migration service, hosting and VPS setup',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'Signs it’s time to move your WordPress site',
      compare: 'Shared hosting vs. managed WordPress hosting vs. VPS',
      steps: 'How I move a WordPress site to a new server',
      case: 'WordPress migration case study: a freight company',
      pricing: 'WordPress migration cost',
      faq: 'WordPress migration and hosting FAQ',
    },
    lead:
      'I move your WordPress site to a new host while the old one keeps running. Still choosing? I’ll help you compare shared hosting, managed hosting and a VPS, then set it up. You pay the host directly.',
    proof: 'I upgraded a wholesale store’s server to PHP 8.5 with 12 seconds of maintenance mode.',
    problems: [
      'The renewal price keeps going up, and support takes days to get back to you.',
      'Your site slows down or goes offline whenever traffic picks up.',
      'The host’s free transfer tool failed, or you’d rather not test it on your live site.',
      'You can’t tell whether you need a better plan, managed WordPress hosting or your own server.',
    ],
    compare: {
      intro: 'Plenty of sites do fine without the most expensive option. Here’s how I choose, and I’ll tell you which one fits your site before you buy a plan.',
      items: [
        { title: 'Shared hosting', fit: 'Best for small sites with light traffic', text: 'The cheapest option, and the host runs the server for you. You share it with other customers, so speed can vary, and there’s not much you can change in its settings.' },
        { title: 'Managed WordPress hosting', fit: 'Best if you never want to think about servers', text: 'Backups, caching and WordPress updates are usually included, with support that knows WordPress. You pay more for it, and some hosts limit plugins or charge by the number of visits.' },
        { title: 'VPS (your own server)', fit: 'Best for stores, custom code or several sites', text: 'You get your own share of memory and processor and full control over the settings, often for less than a managed plan. Somebody has to handle updates, backups and security, so I set those up from the start.' },
      ],
    },
    steps: [
      { title: 'Check the site, pick the host', text: 'I look at your site’s size, traffic, PHP version, email and DNS, then recommend a plan. The hosting account is in your name, and you pay the host directly.' },
      { title: 'Copy everything over', text: 'Files and the database go to the new host or server while your current site stays online. With Full move or Store or large site, I also test the site on the new host before switching DNS.' },
      { title: 'Switch the domain', text: 'I point your domain to the new host and turn on SSL. The old copy stays where it is, so there’s a way back if anything looks off.' },
      { title: 'Check it live', text: 'I go through the pages, forms and SSL on the live site. Keep your old plan until I give you the all-clear to cancel it.' },
    ],
    caseStudy: {
      projectId: 'fls',
      intro: 'FLS Transportation’s WordPress site was on outdated hosting. I moved it to a custom server and got that server ready for production, then rebuilt the site and added a French version. Two other servers I’ve worked on:',
      points: [
        'A DigitalOcean server for a wholesale store. I set it up, look after it, and upgraded it from PHP 7.4 to 8.5 with 12 seconds of maintenance mode.',
        'An agency’s dedicated server with about 115 WordPress sites that kept crashing. In one month it had to kill processes about 200 times because it ran out of memory. In the week I monitored it after the fixes, that didn’t happen once.',
      ],
    },
    review: {
      text: 'I’m so grateful to have found this freelancer. They finished the project in a quicker timeframe than I’d anticipated. They are forward thinking and provided fast and efficient work.',
      author: 'RG L.',
      role: 'WordPress admin · Apr 2026',
      source: { label: 'Upwork', url: 'https://www.upwork.com/freelancers/~01804b6061bf805cfd' },
    },
    offer: {
      kind: 'packages',
      groups: [
        { service: 'migration', title: 'Move WordPress to a new host' },
        { service: 'vps', title: 'VPS setup for WordPress' },
      ],
      notes: [
        'Fixed, one-time prices for my work. Help choosing a host is included; the hosting plan itself is billed to you by the host.',
        'Moving from Wix, Squarespace or Shopify to WordPress is a rebuild, not a transfer. [Get an instant AI estimate](/#estimate) for that.',
      ],
    },
    // Questions from Google's autocomplete and "People also ask" for US searches, checked 2026-12-16.
    faq: [
      { q: 'How much does it cost to migrate a WordPress site?', a: 'Moving one site from host to host is $120. With testing on the new host, email records, redirects and caching it’s $220, and a store or a large site is $400. If you want your own server, setting one up and moving a site to it is $550.' },
      { q: 'Is there a free way to migrate my WordPress site?', a: 'Yes. Many hosts will move a simple site for free, and there are plugins that do it. For a small site with no store, try that first. Hire me when there’s email, a store, an old PHP version or a site that’s too big for the plugin.' },
      { q: 'What’s the best hosting for WordPress?', a: 'It depends on your traffic, your budget and who’s going to look after it. I work with Bluehost, GoDaddy, SiteGround, Hostinger, WP Engine, Kinsta, DigitalOcean, Hetzner and others. I’m also an IONOS Agency Partner, but if another host suits you better, that’s the one I’ll recommend.' },
      { q: 'Do I need a VPS for WordPress?', a: 'Most small sites don’t. It starts to make sense when you run a store, several sites or custom code, or when you keep hitting the limits of a shared plan. If there’s nobody to maintain a server, managed hosting is the safer choice.' },
      { q: 'Will my site go down during the migration?', a: 'Usually not. The old site stays online until the domain points to the new one. DNS changes can take up to a day or two to reach everyone, and until then some visitors still see the old copy. For a store, I plan a short maintenance window so no order ends up in the old database.' },
      { q: 'Does changing hosts affect SEO?', a: 'Not if your URLs stay the same and the site stays online. If you change the domain too, I redirect every old address to its new one with a 301, so visitors and Google end up in the right place.' },
      { q: 'What happens to my email when I change hosts?', a: 'That’s the part people forget. If your mailboxes are with the old host, they need a new home before you cancel the plan. If they’re with Google or Microsoft, the DNS records have to move along with the site. The Full move package includes those records.' },
      { q: 'Will my site be faster on a new host?', a: 'Only if the old server was the problem. Huge images and heavy plugins move along with the site. If you’re not sure, start with my [free speed audit](/services/landing-page-speed-optimization/#speed) before you pay for a new plan.' },
      { q: 'Can you update PHP during the move?', a: 'Yes, and it’s a good time to do it. It’s included in the Store or large site package and in the top VPS package. If old plugins or custom code don’t run on a current version, that’s a separate [PHP 8 upgrade](/services/legacy-php-upgrade/).' },
      { q: 'Who looks after the VPS once it’s set up?', a: 'You own it, with the logins and setup notes in your hands. The top package comes with off-site backups, monitoring and 30 days of support. After that you can take over or [ask me](#contact) to keep an eye on it. If the site runs on Drupal, that’s part of my [Drupal website maintenance](/services/drupal-support-maintenance/).' },
    ],
  },
  {
    slug: 'wpbakery-to-beaver-builder-migration',
    draft: false,
    metaTitle: 'WPBakery Migration to Gutenberg or Elementor | Roman Iglin',
    metaDescription:
      'WPBakery migration service: your pages rebuilt in Gutenberg, Elementor or Beaver Builder, easy for your team to edit, with no shortcodes left behind.',
    service: 'WPBakery migration to Gutenberg, Elementor or Beaver Builder',
    eyebrow: 'Visual Composer replacement',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'WPBakery migration',
    h1: 'WPBakery migration to Gutenberg or Elementor',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'Why move off WPBakery Page Builder',
      steps: 'How I convert WPBakery pages to Gutenberg or Elementor',
      case: 'WPBakery migration case study: a logistics company',
      pricing: 'WPBakery migration cost',
      faq: 'WPBakery migration FAQ',
    },
    lead:
      'I rebuild your WPBakery pages in Gutenberg, Elementor or Beaver Builder and clean out the leftover shortcodes, so your team can edit pages without breaking the layout.',
    proof: 'I moved FLS Transportation’s site from WPBakery to Beaver Builder.',
    problems: [
      'Editing a page in WPBakery breaks the layout, so even small changes have to wait for a developer.',
      'Turning WPBakery off would leave shortcodes like [vc_row] all over your content.',
      'The site looks dated, but rebuilding it feels risky.',
      'You also need a second language or a server move and don’t want three separate projects.',
    ],
    steps: [
      { title: 'Audit and pick the editor', text: 'I list every page, template and WPBakery element in use, then we choose: Gutenberg for a lighter site with no page builder to pay for, or Elementor or Beaver Builder if your team wants drag-and-drop layouts.' },
      { title: 'Build the theme and blocks', text: 'Gutenberg: a block theme with theme.json and custom ACF blocks. Elementor: a child theme with header, footer and page templates. Beaver Builder: a child theme and custom modules. Whichever you pick, repeating sections become components that editors fill in.' },
      { title: 'Rebuild the pages', text: 'Each page is rebuilt with the improved design on the new editor, and the old WPBakery shortcodes are gone from the content.' },
      { title: 'SEO and launch', text: 'Titles, meta descriptions and structured data are carried over and improved with Yoast SEO, then the new pages go live.' },
    ],
    caseStudy: {
      projectId: 'fls',
      intro: 'A North American freight brokerage and logistics company ran its WordPress site on WPBakery Page Builder and outdated hosting, and it needed a French (Canada) version.',
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 1500, text: 'Up to 10 pages with the same design' },
        { price: 3000, text: 'About 20 pages with a new design' },
      ],
      text: 'The cost depends on how many pages and unique layouts your site has, and whether you also need a server move or a second language. Tell me about your site, and I’ll reply by email with a ballpark price.',
    },
    faq: [
      { q: 'Can I migrate from WPBakery to Gutenberg?', a: 'Yes. WPBakery layouts don’t convert to blocks on their own, so the pages are rebuilt on a block theme with custom blocks for your repeating sections. I built that kind of block theme with theme.json and custom ACF blocks for a [healthcare website](/services/white-label-wordpress-developer/).' },
      { q: 'Can you convert WPBakery to Elementor?', a: 'Yes. There’s no reliable one-click converter, so I rebuild the pages in Elementor Pro, with templates for the header, the footer and repeating sections. I redesigned the whole [People Movers site](/services/landing-page-speed-optimization/) in Elementor Pro.' },
      { q: 'Gutenberg or Beaver Builder: which should I choose after WPBakery?', a: 'Gutenberg is built into WordPress, loads less code and needs no extra license. Beaver Builder is easier for editors who want to drag sections around. If your team mostly fills in text and images, Gutenberg is usually the better choice.' },
      { q: 'How do I migrate from WPBakery to Beaver Builder?', a: 'There’s no reliable one-click converter, so the pages are rebuilt: a child theme and custom modules for the repeating sections, then each page in Beaver Builder. That’s how the [FLS site](#case) was done.' },
      { q: 'Is WPBakery outdated?', a: 'It still works, but it keeps your layouts in shortcodes, so every page depends on the plugin. Gutenberg is part of WordPress and saves content as regular HTML, which makes the next redesign easier.' },
      { q: 'What happens to WPBakery shortcodes when I deactivate it?', a: 'They show up as raw text like [vc_row] in your pages. Rebuilding the pages in another editor removes them from the content for good.' },
      { q: 'Will I lose my SEO when switching page builders?', a: 'Not if URLs, titles and meta descriptions carry over. On the FLS rebuild I also improved titles, meta descriptions and schema.org JSON-LD with Yoast SEO.' },
      { q: 'Can you add a second language at the same time?', a: 'Yes. For FLS I built a custom localization plugin and added a French (Canada) version with /fr/ URLs, a language switcher and hreflang links (en-US, fr-CA, x-default).' },
      { q: 'Can you move the site to a new server too?', a: 'Yes. FLS moved from its previous hosting to a custom server as part of the same project. Prices for a move on its own are on the [WordPress migration](/services/wordpress-migration-service/) page.' },
      { q: 'How much does a WPBakery migration cost?', a: 'Moving up to 10 pages with the same design starts at $1,500. A site of about 20 pages with a new design starts at $3,000. The price depends on the number of pages and unique layouts, not on the editor you move to. [Get a quick estimate](/#estimate), then leave your email for a firm quote.' },
    ],
  },
  {
    slug: 'white-label-wordpress-developer',
    draft: false,
    metaTitle: 'White-Label WordPress Development for Agencies | Roman Iglin',
    metaDescription:
      'White-label WordPress development by a senior US-based developer: Figma to WordPress, block themes, ACF, speed and migrations, all under your agency’s brand.',
    service: 'White-label WordPress development for agencies',
    eyebrow: 'Outsourced web partner',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'White-label WordPress',
    h1: 'White-label WordPress development for agencies',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'When outsourcing WordPress development makes sense',
      steps: 'How white-label WordPress development works',
      case: 'White-label case study: two healthcare websites',
      pricing: 'White-label WordPress development pricing',
      faq: 'White-label WordPress development FAQ',
    },
    lead:
      'When your developers are booked, I can take a WordPress build off your plate. Send me the Figma file and the deadline. I work under your agency’s brand, and you keep the client relationship.',
    proof: 'I built two healthcare sites for an agency, one on a new custom block theme.',
    problems: [
      'A client project landed and your developers are already booked.',
      'The design is ready in Figma, but nobody is free to build it as an editable WordPress theme.',
      'A legacy site came with the client: lost theme files, an old page builder, slow pages.',
      'You need someone who can also handle the server, the migration and page speed.',
    ],
    steps: [
      { title: 'Brief and Figma', text: 'Send the Figma link and your deadline. I’ll tell you what access I need and send any questions in writing, then confirm the scope and price before I start.' },
      { title: 'Build in your setup', text: 'A block theme with theme.json and custom ACF blocks, or the page builder your team maintains, on the hosting your client already uses.' },
      { title: 'Review and polish', text: 'You review on staging and I fix what you find. Lighthouse and cross-browser checks happen before handoff.' },
      { title: 'Handoff under your brand', text: 'You present the work as yours. I can stay on for support, speed work or the next client project.' },
    ],
    caseStudy: {
      projectId: 'usacs',
      intro: 'A web agency needed two healthcare websites moved to its client’s new 2026 brand. The agency provided the Figma designs; I built them, including a new block theme after the original theme’s source files had been lost.',
    },
    review: {
      text: 'It was an absolute pleasure working with Roman on yet another successful project. Quick, efficient and the quality of work is perfect. Looking forward to continuing engagements with him.',
      author: 'Christopher H.',
      role: 'WordPress theming styles and branding · May 2026',
      source: { label: 'Upwork', url: 'https://www.upwork.com/freelancers/~01804b6061bf805cfd' },
    },
    offer: { kind: 'package', service: 'figma-wordpress', package: 'standard' },
    faq: [
      { q: 'What is white-label WordPress development?', a: 'An outside developer builds the site, and your agency delivers it to the client under its own name. You keep the client relationship and the design; I handle the development.' },
      { q: 'Do you work white-label under our agency brand?', a: 'Yes. You present the work as yours, and I work only with your team unless you introduce me to the client.' },
      { q: 'Can you build a WordPress block theme from our Figma design?', a: 'Yes. For the [healthcare project above](#case) I built a block theme with theme.json, Full Site Editing templates and custom ACF blocks built with @wordpress/scripts, from the agency’s Figma design.' },
      { q: 'Do you work with Beaver Builder, Elementor and ACF?', a: 'Yes: Beaver Builder with custom modules, Elementor Pro, and ACF blocks. I build with what your team already maintains.' },
      { q: 'Can you take over a site with lost theme files or an old page builder?', a: 'Yes. On the healthcare project the original theme’s source files were lost, so I rebuilt the theme from scratch. I’ve also moved a site from [WPBakery to Beaver Builder](/services/wpbakery-to-beaver-builder-migration/).' },
      { q: 'How much does white-label WordPress development cost?', a: 'A fixed price per project after I review the Figma file and the scope, or the [Figma to WordPress packages](/services/figma-to-wordpress/) from $450 for a landing page. [Get a quick estimate](/#estimate) for anything else.' },
      { q: 'How do we communicate?', a: 'In writing, by email or in your project tool. I reply within one business day with questions, progress and staging links.' },
    ],
  },
  {
    slug: 'drupal-7-migration',
    draft: false,
    metaTitle: 'Drupal Migration Services: Drupal 7 to 11 | Roman Iglin',
    metaDescription:
      'Drupal migration services for sites still on Drupal 7: content, users, files and URLs move to Drupal 11, and custom modules are rebuilt and tested.',
    service: 'Drupal migration services',
    eyebrow: 'End-of-life CMS upgrade',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'Drupal migration',
    h1: 'Drupal migration services: Drupal 7 to Drupal 11',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'Drupal 7 end of life: signs it’s time to move',
      steps: 'How I upgrade Drupal 7 to Drupal 11',
      case: 'Drupal 7 to 11 case study: a wholesale ordering platform',
      pricing: 'Drupal migration cost',
      faq: 'Drupal 7 migration FAQ',
    },
    lead:
      'Drupal 7 stopped getting official security updates in January 2025. My Drupal migration services cover the whole move to Drupal 11: I bring over your content, users, files and URLs, rebuild custom features and check the data before launch.',
    proof: 'I migrated a wholesale ordering platform with about 19,000 orders.',
    problems: [
      'Your site still runs Drupal 7, and official security updates ended on January 5, 2025.',
      'Your host is dropping old PHP versions, and the site may not survive the switch.',
      'Custom modules or contributed modules have no Drupal 11 version, and nobody knows what they do.',
      'You’re worried about losing content, users, search rankings or order history in the move.',
    ],
    steps: [
      { title: 'Audit the Drupal 7 site', text: 'I list content types, fields, views, users, files and every contributed and custom module, and note which have a Drupal 11 equivalent, which need custom code and which can go.' },
      { title: 'Pick the path', text: 'Usually Drupal 11 with the core Migrate API. If the site is mostly pages and a blog, WordPress can be cheaper to run. If you need more time, I first move Drupal 7 to a supported PHP version and list the risks of keeping it online.' },
      { title: 'Migrate and rebuild', text: 'Content, taxonomy, users, files and redirects come over with repeatable migrations, so the final run uses fresh data. The theme is rebuilt for Drupal 11 and custom modules are rewritten.' },
      { title: 'Launch without losing traffic', text: 'Old URLs keep working through 301 redirects, the XML sitemap and metadata are carried over, and I compare old and new pages before the switch and watch Search Console after it.' },
    ],
    caseStudy: {
      projectId: 'araks',
      intro: 'I migrated a Los Angeles food distributor’s B2B ordering platform and CRM from Drupal 7 to Drupal 11 in November 2026: products, customers and about 19,000 orders, with an incremental sync and automated reconciliation for a staged cutover, and every custom module rewritten. I’ve maintained the platform and its server since 2017.',
    },
    review: {
      text: 'Roman has been our web developer since 2017. He built and maintains our wholesale ordering site and the server it runs on. He connected the site to QuickBooks, so products, prices, stock and orders now sync automatically instead of by hand. Checkout went from 7–13 seconds to about half a second. He is responsive, explains things clearly, and keeps the site secure and backed up.',
      author: 'Aram Arutyunyan',
      role: 'Araks Inc (wholesale food distributor)',
      source: { label: 'IONOS', url: 'https://partnernetwork.ionos.com/partner/roman.iglin#ratings' },
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 3000, text: 'A site without a store or custom modules' },
      ],
      text: 'Stores and custom modules are quoted individually. The price depends on how many content types, modules and unique page layouts you have. Tell me about your site, and I’ll reply by email with a ballpark price.',
    },
    faq: [
      { q: 'Is Drupal 7 still supported?', a: 'No. Official Drupal 7 support, including security updates, ended on January 5, 2025. Paid extended support exists from a few vendors, but your site gets no new core security releases from the Drupal project.' },
      { q: 'Should I migrate from Drupal 7 to Drupal 10 or Drupal 11?', a: 'Drupal 11. Drupal 10 reached end of life on December 11, 2026, so there’s no reason to move to it now. Drupal 11 is supported until December 2028, and moving on to Drupal 12 later is a regular upgrade, not a rebuild. If your site is already on Drupal 10, you need a [Drupal 10 to 11 upgrade](/services/drupal-10-to-11-upgrade/) instead, which is a smaller job.' },
      { q: 'Can I migrate from Drupal 7 straight to Drupal 12?', a: 'No. Drupal 12 came out in December 2026 without the modules that import Drupal 6 and 7 sites, so the path is Drupal 7 to Drupal 11 first, then a regular upgrade to Drupal 12.' },
      { q: 'Can I upgrade Drupal 7 to Drupal 11 in place?', a: 'No. Drupal 8 and later are a different codebase, so there’s no in-place upgrade. Content, users and files are moved into a new Drupal 11 site with the core Migrate API, and the theme and custom modules are rebuilt.' },
      { q: 'Will I lose my SEO when I migrate from Drupal 7?', a: 'Not if every old URL keeps working. I map old paths to new ones with 301 redirects and carry over titles and metadata. On the [Drupal site above](#case) about 3,900 old URLs redirect automatically.' },
      { q: 'Can you move orders from Drupal Commerce on Drupal 7?', a: 'Yes. Commerce 1 orders move to Commerce 3 with their numbers, prices and totals, and I check every total against the old site. See [how I migrated 19,000 Drupal Commerce orders](/articles/drupal-commerce-order-migration/), including what went wrong.' },
      { q: 'How long does a Drupal 7 to Drupal 11 migration take?', a: 'A brochure site with a few content types takes a few weeks. Sites with many custom modules, a store or a lot of user data take longer. The audit in the first step gives you a timeline before the main work starts.' },
      { q: 'Can I keep Drupal 7 a bit longer?', a: 'For a limited time, if it’s kept patched and you [upgrade PHP](/services/legacy-php-upgrade/) to a supported version. I moved the [Drupal 7 site above](#case) from PHP 7.4 to 8.5 with backups, a rollback plan and 12 seconds of maintenance mode. It buys time; it doesn’t replace the migration.' },
      { q: 'Should I move from Drupal 7 to WordPress instead?', a: 'If the site is mostly pages, news and forms, WordPress is often cheaper to run and easier for editors. For complex data, permissions or custom workflows, Drupal 11 is the better fit. The audit will show which one suits your site. If you already have a new design, see my [Figma to WordPress](/services/figma-to-wordpress/) prices.' },
      { q: 'How much does a Drupal 7 migration cost?', a: 'Moving a site without a store or custom modules to Drupal 11 starts at $3,000. Stores and sites with custom modules are quoted individually, because their data and code take most of the work. [Get a quick estimate](/#estimate) in about 20 seconds, then leave your email for a firm quote.' },
    ],
  },
  {
    slug: 'drupal-10-to-11-upgrade',
    draft: false,
    metaTitle: 'Drupal 11 Upgrade Service: Drupal 10 to 11 | Roman Iglin',
    metaDescription:
      'Drupal 10 reached end of life on December 11, 2026. I upgrade your site to Drupal 11 in place: modules, custom code and PHP, tested on a copy first.',
    service: 'Drupal 10 to 11 upgrade',
    eyebrow: 'Drupal 10 end of life',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'Drupal 10 to 11 upgrade',
    h1: 'Drupal 10 to Drupal 11 upgrade service',
    // Section headings (H2), written as searches. "Migration" belongs to the drupal-7-migration page, monthly care to drupal-support-maintenance.
    headings: {
      problems: 'Drupal 10 end of life: signs you need to upgrade',
      compare: 'Drupal 11 requirements to check first',
      steps: 'How I upgrade Drupal 10 to Drupal 11',
      case: 'Case study: a wholesale platform running on Drupal 11',
      pricing: 'Drupal 11 upgrade cost',
      faq: 'Drupal 10 to 11 upgrade FAQ',
    },
    lead:
      'Drupal 10 stopped getting security updates on December 11, 2026. I upgrade your site to Drupal 11 in place, so your content, users and URLs stay where they are. I get modules and custom code ready first, and test everything on a copy before touching the live site.',
    proof: 'I’ve worked with Drupal since 2010, and I run a wholesale ordering platform on Drupal 11.',
    problems: [
      'Your site is still on Drupal 10, and new security holes in it will no longer be fixed.',
      'The Upgrade Status report lists modules that aren’t ready for Drupal 11, and you don’t know which ones you can drop.',
      'Someone already tried the upgrade, and Composer stopped with a wall of version conflicts.',
      'The site has custom modules or a custom theme, and the developer who wrote them is gone.',
    ],
    compare: {
      intro: 'Three things decide how big the job is. You can find the first two in your site’s status report, under Reports in the admin menu.',
      items: [
        { title: 'Drupal 10.3 or later', fit: 'Older versions need one more step', text: 'Drupal 11 only accepts upgrades from 10.3 and up. If your site is behind, I bring it to the last Drupal 10 release first, which also shows what else needs attention.' },
        { title: 'PHP 8.3 or later', fit: 'Check it with your host', text: 'Drupal 10 also runs on PHP 8.1 and 8.2, but Drupal 11 doesn’t. The database has to be recent too: MySQL 8.0, MariaDB 10.6 or PostgreSQL 16 at the least.' },
        { title: 'Modules and custom code', fit: 'Most of the work is here', text: 'Every contributed module needs a version that supports Drupal 11. Custom modules and themes have to stop using functions that Drupal 11 removed.' },
      ],
    },
    steps: [
      { title: 'Check what’s ready', text: 'I run Upgrade Status on a copy of your site and go through the modules, custom code, PHP and database versions. You get a written list: what’s ready, what needs work and what can be removed.' },
      { title: 'Prepare on Drupal 10', text: 'The site moves to the last Drupal 10 release and a PHP version that both Drupal 10 and 11 support. Core modules that Drupal 11 dropped, such as Book and Forum, are replaced or removed.' },
      { title: 'Fix the code and rehearse', text: 'I update or patch contributed modules, rewrite outdated calls in custom code, and run the whole upgrade on the copy. Then we compare the key pages, forms and user roles.' },
      { title: 'Upgrade the live site', text: 'I take a fresh backup, repeat the rehearsed steps in a short maintenance window and check the site. If something goes wrong, the old version comes back from that backup.' },
    ],
    caseStudy: {
      projectId: 'araks',
      intro: 'In November 2026, I moved a Los Angeles food distributor’s ordering platform to Drupal 11. It came from Drupal 7, which is a harder road than an upgrade from Drupal 10, because the whole site has to be rebuilt. The parts that matter for your upgrade are the same: custom code, PHP and a safe switch.',
      points: [
        'Every custom module, including the QuickBooks sync, ordering and CRM, was rewritten to run on Drupal 11.',
        'Automated checks compared about 19,000 orders between the old site and the new one.',
        'Before the move, I upgraded PHP on the live site with a rollback plan ready, and it spent 12 seconds in maintenance mode.',
      ],
    },
    review: {
      text: 'Roman has been our web developer since 2017. He built and maintains our wholesale ordering site and the server it runs on. […] He is responsive, explains things clearly, and keeps the site secure and backed up.',
      author: 'Aram Arutyunyan',
      role: 'Araks Inc (wholesale food distributor)',
      source: { label: 'IONOS', url: 'https://partnernetwork.ionos.com/partner/roman.iglin#ratings' },
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 600, text: 'Popular modules and no custom code' },
        { price: 1500, text: 'Custom modules or a custom theme' },
      ],
      text: 'The cost depends on how many modules the site uses, how much custom code it has, and whether PHP or the server needs an upgrade too. Tell me what you know about your site, and I’ll reply by email with a ballpark price.',
    },
    faq: [
      { q: 'Is Drupal 10 still supported?', a: 'No. Support ended on December 11, 2026, and the Drupal project no longer releases security fixes for version 10. The site won’t stop working, but new vulnerabilities will stay open until you upgrade to Drupal 11.' },
      { q: 'Do I have to rebuild my site to go from Drupal 10 to 11?', a: 'No. The site is upgraded in place with Composer, so the content, users and URLs stay where they are. Most of the work goes into modules and custom code that aren’t ready for Drupal 11.' },
      { q: 'Can I skip Drupal 11 and go straight to Drupal 12?', a: 'Not from Drupal 10. The supported path is Drupal 11 first, then Drupal 12, which also needs PHP 8.5. For most sites Drupal 11 is the right place to be now: it’s supported until December 2028, and more modules are ready for it.' },
      { q: 'What if a module has no Drupal 11 version?', a: 'I look for a patch in the module’s issue queue first. If there isn’t one, I can make the module compatible, replace it with a maintained one, or remove it if nobody uses it. You’ll know which modules are affected before the main work starts.' },
      { q: 'Which core modules did Drupal 11 remove?', a: 'Actions UI, Activity Tracker, Book, Forum, Statistics and Tour. If your site uses one of them, it has to be uninstalled or replaced with its contributed version while the site is still on Drupal 10.' },
      { q: 'How long does a Drupal 10 to 11 upgrade take?', a: 'The upgrade itself is quick. Getting the modules and custom code ready takes most of the time, so a site with popular modules and no custom code is a much smaller job than one with ten custom modules. You get a timeline after the first check.' },
      { q: 'Will my site go down during the upgrade?', a: 'Only for a short maintenance window while the code is switched and the database updates run. I rehearse the upgrade on a copy first, so we know how long it takes and can pick a quiet hour.' },
      { q: 'My site is on Drupal 7, 8 or 9. Can you upgrade it too?', a: 'Yes. Drupal 8 and 9 sites go up one major version at a time until they reach Drupal 11. Drupal 7 can’t be upgraded in place, so it’s a [Drupal 7 to Drupal 11 migration](/services/drupal-7-migration/) into a new site.' },
      { q: 'Can you look after the site once it’s on Drupal 11?', a: 'Yes. Drupal 11 needs security updates too, and I offer monthly [Drupal support and maintenance](/services/drupal-support-maintenance/). It’s optional: you can also hand the upgraded site back to your own team.' },
      { q: 'How much does a Drupal 11 upgrade cost?', a: 'Upgrading a site with popular modules and no custom code starts at $600. With custom modules or a custom theme, it starts at $1,500. You get a firm quote once I’ve checked the site. [Get a quick estimate](/#estimate) in about 20 seconds to see where yours might land.' },
    ],
  },
  {
    slug: 'drupal-support-maintenance',
    draft: false,
    metaTitle: 'Drupal Support & Maintenance Services | Roman Iglin',
    metaDescription:
      'Drupal support and maintenance services from one senior developer: security updates, backup checks, bug fixes and small changes every month.',
    service: 'Drupal support and maintenance',
    eyebrow: 'Monthly Drupal care',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'Drupal support',
    h1: 'Drupal support and maintenance',
    // Section headings (H2), written as searches. Drupal 7 searches belong to drupal-7-migration, Drupal 10 and 11 to drupal-10-to-11-upgrade.
    headings: {
      problems: 'Signs your Drupal website needs support',
      compare: 'Drupal maintenance, an upgrade or a one-time fix?',
      steps: 'How Drupal website maintenance works',
      case: 'Case study: Drupal support for a wholesaler since 2017',
      pricing: 'Drupal maintenance cost',
      faq: 'Drupal support FAQ',
    },
    lead:
      'I provide Drupal support and maintenance for sites that have lost their developer or fallen behind on updates. I install security releases, check your backups, fix bugs and make the small changes you ask for.',
    proof: 'I’ve been building and maintaining Drupal sites since 2010.',
    problems: [
      'Security updates keep coming out, and installing them isn’t anyone’s job.',
      'The status report is full of red warnings, and nobody wants to be the one who clicks Update.',
      'The developer or agency that built the site is gone, and there’s no documentation.',
      'Backups are supposed to run every night, but no one has ever tried to restore one.',
    ],
    compare: {
      intro: 'Most Drupal sites need one of these three. If you’re not sure which, describe what’s going on and I’ll tell you.',
      items: [
        { title: 'Monthly maintenance', fit: 'Best for a site your business depends on', text: 'Core and module updates and backup checks every month, plus bug fixes and small changes if you need them, handled by a developer who already knows your site.' },
        { title: 'Version upgrade', fit: 'Best if your Drupal version is no longer supported', text: 'A one-time project that brings the site to Drupal 11. Once it’s done, monthly maintenance keeps it from falling behind again.' },
        { title: 'One-time fix', fit: 'Best for a single, clear problem', text: 'A broken form, a failed update, an error after a hosting change or a page that takes ten seconds to open. I find the cause, fix it and explain what happened.' },
      ],
    },
    steps: [
      { title: 'Review the site', text: 'I go through the core and module versions, open security advisories, custom code, error logs, the server and the backups. You get a written list of what’s urgent and what can wait.' },
      { title: 'Make it safe to change', text: 'Nothing gets updated until there’s a backup that works. If backups are broken or the code isn’t in Git, I tell you what it takes to fix and quote it separately.' },
      { title: 'Catch up on updates', text: 'Overdue security releases go first, then the remaining modules. I take a backup before updating and check your key pages and forms afterward. A long backlog gets its own quote.' },
      { title: 'Keep it current', text: 'From then on I install new releases, check the backups and send you a short written summary every month. If your plan includes fixes and small changes, I work through your list too.' },
    ],
    caseStudy: {
      projectId: 'araks',
      intro: 'A Los Angeles food distributor takes its store orders on a Drupal Commerce site, so downtime costs it sales. I’ve been its developer and server administrator since 2017, through Drupal 7 and now Drupal 11.',
      points: [
        'Nightly backups had been failing without anyone noticing. I fixed them, added encrypted copies stored off the server, and tested a full restore.',
        'The site used to hang when database queries blocked one another. I tracked down the cause and fixed it.',
        'When its PHP version ran out of security fixes, I upgraded it on the live site, which spent 12 seconds in maintenance mode.',
      ],
    },
    review: {
      text: 'Roman has been our web developer since 2017. He built and maintains our wholesale ordering site and the server it runs on. […] He is responsive, explains things clearly, and keeps the site secure and backed up.',
      author: 'Aram Arutyunyan',
      role: 'Araks Inc (wholesale food distributor)',
      source: { label: 'IONOS', url: 'https://partnernetwork.ionos.com/partner/roman.iglin#ratings' },
    },
    offer: {
      kind: 'estimate',
      monthly: true,
      prices: [
        { price: 90, fixed: true, text: 'Core and module updates, backup checks and a short monthly report' },
        { price: 180, fixed: true, text: 'All of that, plus bug fixes and small changes' },
        { price: 270, text: 'Online stores and complex sites, with updates tested on a staging copy first' },
      ],
      text: 'The first review of your site is a one-time $90. An upgrade, a long backlog of updates or a one-time fix gets its own quote. Tell me your Drupal version and what’s bothering you, and I’ll reply by email with the plan that fits.',
    },
    faq: [
      { q: 'What do Drupal maintenance services include?', a: 'The $90 plan covers core and module updates, backup and error log checks, a look at your key pages and forms, and a short monthly report. The $180 plan adds bug fixes and small changes to content types, views, forms and templates. On stores and complex sites, from $270, I test updates on a staging copy first. Setting up staging, fixing broken backups and server updates are quoted separately.' },
      { q: 'Do you upgrade Drupal 10 sites to Drupal 11?', a: 'Yes. Drupal 10 no longer gets security updates, so I’d do that before anything else. See how a [Drupal 10 to 11 upgrade](/services/drupal-10-to-11-upgrade/) works and what your site needs for it.' },
      { q: 'Do you support Drupal 7 sites?', a: 'I can keep one running while we plan the way out, but official security updates for it ended in January 2025. The long-term answer is a [Drupal 7 to Drupal 11 migration](/services/drupal-7-migration/), which is a bigger job than an upgrade from Drupal 10.' },
      { q: 'Can you take over a Drupal site someone else built?', a: 'Yes, even when little is left of it. A foundation once gave me nothing but database backups of its old Drupal 9 site: no code, no theme, no images. I rebuilt the code from the versions recorded in the database and recovered the design from the Internet Archive, and 108 of 109 pages opened without errors on a private copy.' },
      { q: 'How often does Drupal need security updates?', a: 'Drupal core has a security release window once a month, usually on the third Wednesday, though not every window brings a release. Contributed modules publish their own fixes in between, so a site should be checked more than once a month.' },
      { q: 'Do you offer 24/7 Drupal support?', a: 'No. I’m an independent developer and reply within one business day. What you get is the same developer every time, one who knows your code and your server. If you need someone on call around the clock with a guaranteed response time, an agency is a better fit.' },
      { q: 'How much does Drupal maintenance cost per month?', a: 'Drupal maintenance costs $90 a month for updates, backup checks and a short report, or $180 with bug fixes and small changes. Stores and complex sites start at $270 a month, with updates tested on a staging copy first. The first review of your site is a one-time $90. Upgrades and bigger jobs are quoted separately.' },
    ],
  },
  {
    slug: 'law-firm-website-developer',
    draft: false,
    metaTitle: 'Law Firm Website Design & Development | Roman Iglin',
    metaDescription:
      'Law firm website design and development on WordPress: custom themes, one page per practice area, LegalService schema, fast mobile pages and Google reviews.',
    service: 'Law firm website design and development',
    eyebrow: 'For lawyers and attorneys',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'Law firm websites',
    h1: 'Law firm website design and development',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'Common problems with attorney websites',
      steps: 'How I build websites for lawyers',
      case: 'Law firm website case study: a Memphis law firm',
      pricing: 'Law firm website cost',
      faq: 'Attorney website FAQ',
    },
    lead:
      'I design and build WordPress sites for lawyers and attorneys that help people find the right practice area, get to know your firm and contact you from their phones. I also fix existing sites that load slowly.',
    proof: 'I redesigned a Memphis law firm’s website and handle technical SEO for both of its sites.',
    problems: [
      'Your bankruptcy, injury and workers’ comp pages compete with each other in Google instead of each ranking for its own searches.',
      'Pages jump around while they load, so visitors tap the wrong thing or give up on the form.',
      'On a phone, your number and contact form are hard to find.',
      'Your Google reviews sit in a third-party slider that search engines can’t read.',
    ],
    steps: [
      { title: 'Audit what Google sees', text: 'Search Console queries, the sitemap, redirects, indexing rules and Google’s speed test on your key pages show which practice areas you rank for and what holds the rest back.' },
      { title: 'Fix the structure', text: 'One clear page per practice area, menus built from real search data, and schema.org markup for the firm, the attorneys, services and FAQs.' },
      { title: 'Rebuild or tune the theme', text: 'A custom theme built from page sections your staff can edit themselves, or targeted fixes to the current one: faster loading of styles and fonts, space held for forms so the page doesn’t jump, and readable contrast.' },
      { title: 'Track leads and show reviews', text: 'A sticky mobile header with a tap-to-call button, GA4 lead conversion tracking, and your Google rating rendered on your own pages.' },
    ],
    caseStudy: {
      projectId: 'arthur-ray',
      intro: 'A Memphis law firm runs two WordPress sites: one for bankruptcy and one for bankruptcy, personal injury and workers’ compensation. I redesigned one of them on a custom WordPress theme and handle technical SEO, speed and security for both.',
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 2500, text: 'A new site of up to 5 pages, design included' },
        { price: 4000, text: 'A full redesign of an existing site' },
      ],
      text: 'A technical SEO cleanup or a speed fix is a smaller job than a new site. Tell me what you have and what isn’t working, and I’ll reply by email with what I’d do first and a ballpark price.',
    },
    faq: [
      { q: 'What should a law firm website include?', a: 'A separate page for each practice area, attorney profiles, client reviews, answers to common questions, and a phone number and form that are easy to reach on a phone. Fast, stable pages matter just as much.' },
      { q: 'Is WordPress a good choice for a law firm website?', a: 'Yes. Your staff can update pages without a developer, you own the site and can [move it to another host](/services/wordpress-migration-service/), and a custom theme doesn’t tie you to one vendor. Both [Memphis law firm sites](#case) run on WordPress.' },
      { q: 'What schema markup should a law firm website have?', a: 'LegalService (or Attorney) for the firm, Person for each attorney, Service for practice areas, plus FAQPage and BreadcrumbList where they fit. That’s the set I added to the [Memphis law firm sites](#case).' },
      { q: 'Why does my law firm website rank for the wrong practice area?', a: 'Usually because several pages target the same searches and split the signals between them. In the project above I rebuilt the menus from Search Console data: an 18–19 item menu became 5 header items and grouped footer menus.' },
      { q: 'How do I show Google reviews on my law firm website?', a: 'I built a small WordPress plugin that pulls the firm’s Google rating from the Places API every week and a shortcode that renders it in the page HTML, so visitors and search engines both see it. It replaced a third-party review slider.' },
      { q: 'How fast should a law firm website load?', a: 'Google’s “good” thresholds are a Largest Contentful Paint under 2.5 seconds and a layout shift under 0.1. In the project above, the memphislaw.com homepage shows its main content in about 1 second in a desktop Lighthouse test, with a performance score of 99, and neither site’s homepage shifts while it loads. See how [WordPress speed optimization](/services/landing-page-speed-optimization/) works.' },
      { q: 'Is my law firm website accessible?', a: 'An automated score doesn’t prove ADA compliance, but it catches common problems: contrast, link names, tap target size. The firm’s bankruptcy site went from 80 to 100 on Lighthouse accessibility after those fixes.' },
      { q: 'Do law firms need local landing pages?', a: 'If you serve several cities or neighborhoods, yes: people search for a lawyer “near me” or in their city. For the [Memphis firm](#case) I added new landing pages for local searches on its bankruptcy site, each with its own content, not copies with a city name swapped in.' },
      { q: 'Do I need a new website, or can you fix the one I have?', a: 'Often a fix is enough: structure, speed and markup. A rebuild makes sense when the theme fights every change. I tell you which one after the audit. [Describe your site](/#estimate) to get a ballpark price.' },
      { q: 'How much does a law firm website cost?', a: 'A new law firm website of up to 5 pages, design included, starts at $2,500. A full redesign starts at $4,000. The final price depends on the number of practice areas, attorneys and locations. [Get a quick estimate](/#estimate), then leave your email for a firm quote.' },
    ],
  },
  {
    slug: 'legacy-php-upgrade',
    draft: false,
    metaTitle: 'PHP Developer for PHP 8 Upgrades & Old Sites | Roman Iglin',
    metaDescription:
      'Senior PHP developer for older websites: I move WordPress, Drupal and custom code from PHP 5 or 7 to PHP 8, with backups, tests and a rollback plan.',
    service: 'PHP 8 upgrades and legacy PHP development',
    eyebrow: 'Legacy code modernization',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'PHP 8 upgrade',
    h1: 'PHP developer for PHP 8 upgrades and older websites',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'PHP 7 end of life: signs your site needs an update',
      steps: 'How I update your PHP version safely',
      case: 'PHP 8 upgrade case study: a live online store',
      pricing: 'PHP upgrade cost',
      faq: 'PHP 8 upgrade FAQ',
    },
    lead:
      'I’m a PHP developer who takes on older sites. I upgrade WordPress, Drupal and custom PHP code to PHP 8, fix what breaks before visitors see it, and test the rollback plan before launch.',
    proof: 'I took a wholesale platform from PHP 7.4 to 8.5 with 12 seconds of maintenance mode.',
    problems: [
      'Your host sent a notice: the PHP version your site runs on is being retired.',
      'You tried a newer PHP once and got a white screen or a fatal error.',
      'The site depends on old plugins, modules or custom code that nobody has touched in years.',
      'There’s no staging copy and no backup you have actually restored.',
    ],
    steps: [
      { title: 'Take stock', text: 'Current PHP version and extensions, the platform and its add-ons, custom code and the error log. I list everything that uses functions changed or removed in PHP 8.' },
      { title: 'Fix it on a copy', text: 'A staging copy runs the target PHP version. Each incompatibility is fixed and checked there, with the real pages and forms clicked through.' },
      { title: 'Rehearse the switch', text: 'A scripted backup, the switch and a rollback are run end to end before the real day, so the steps and the downtime are known in advance.' },
      { title: 'Switch and watch', text: 'Production moves in a short maintenance window. Then I watch the error log and compare response times with the old version.' },
    ],
    caseStudy: {
      projectId: 'araks',
      intro: 'A wholesale food distributor ran its B2B ordering platform and CRM on Drupal 7 Commerce, on PHP 7.4, which no longer got security fixes. Before its later move to Drupal 11, I moved production to PHP 8.5 with a scripted backup, a rollback plan and 12 seconds of maintenance mode.',
    },
    review: {
      text: 'Roman was so helpful, insightful, and knowledgeable. My website hasn’t been overseen by someone with his level of hands on experience in a while. I am so grateful to have found him. Highly recommend.',
      author: 'RG L.',
      role: 'WordPress administrator · Mar 2026',
      source: { label: 'Upwork', url: 'https://www.upwork.com/freelancers/~01804b6061bf805cfd' },
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 300, text: 'A small WordPress site with current plugins' },
        { price: 1000, text: 'Outdated plugins or a custom theme' },
      ],
      text: 'Custom PHP applications are quoted after I look at the code. Tell me about the site and its hosting, or paste the host’s notice, and I’ll reply by email with what it means for you and a ballpark price.',
    },
    faq: [
      { q: 'What happens if I don’t upgrade PHP?', a: 'The site keeps working until your host removes the old version, which often happens on a fixed date. Until then it runs on a PHP release with no security fixes: PHP 7.4, for example, lost security support in November 2022. If the host itself is the problem, I can [move the site to a new one](/services/wordpress-migration-service/).' },
      { q: 'Which PHP 8 version should I upgrade to?', a: 'For most sites, PHP 8.4 or 8.5. PHP 8.1 is already out of support, and security fixes for PHP 8.2 end on December 31, 2026. PHP 8.4 gets them through 2028 and PHP 8.5 through 2029. PHP 8.6 came out in November 2026, so some plugins and modules may need time to catch up.' },
      { q: 'Can you upgrade a site from PHP 5 to PHP 8?', a: 'Yes. It takes more code changes than a move from PHP 7.4, because older functions such as mysql_query() are gone. Automated converters handle part of it; the rest is fixed by hand and tested on a staging copy.' },
      { q: 'Will upgrading to PHP 8 break my WordPress site?', a: 'Current WordPress core runs on PHP 8, so problems usually come from old plugins, themes or custom code. That’s why the fixes happen on a staging copy first.' },
      { q: 'Can Drupal 7 run on PHP 8?', a: 'Yes, with up-to-date core and modules. The [store above](#case) ran Drupal 7 on PHP 8.5 until its move to Drupal 11. It buys time, but Drupal 7 itself no longer gets official updates, so plan the [move to Drupal 11](/services/drupal-7-migration/) too. For newer versions, PHP updates are part of my [Drupal maintenance](/services/drupal-support-maintenance/).' },
      { q: 'Will PHP 8 make my site faster?', a: 'Usually, yes. In the project above, uncached product pages went from 7.9 to 10.9 requests per second, 38% more, after the switch from PHP 7.4 to 8.5.' },
      { q: 'How much downtime does a PHP upgrade need?', a: 'With a rehearsed switch, seconds to minutes. The project above needed 12 seconds of maintenance mode; the backup and the rollback were scripted beforehand.' },
      { q: 'Can you upgrade a custom PHP application, not just a CMS?', a: 'Yes. The steps are the same: find the code that’s incompatible with PHP 8, fix it on a copy, rehearse and switch. [Describe the application](/#estimate) and get a ballpark price.' },
      { q: 'Can I hire you as a PHP developer after the upgrade?', a: 'Yes. I can stay on for bug fixes, new features and server updates, either per project or month to month. The wholesale distributor above has worked with me since 2017.' },
      { q: 'How much does a PHP upgrade cost?', a: 'Moving a small WordPress site with current plugins to PHP 8 starts at $300. With outdated plugins or a custom theme, it starts at $1,000. Custom PHP applications are quoted after I look at the code. [Get a quick estimate](/#estimate), then leave your email for a firm quote.' },
    ],
  },
  {
    slug: 'greenhouse-wordpress-integration',
    draft: false,
    metaTitle: 'Greenhouse Job Board WordPress Integration | Roman Iglin',
    metaDescription:
      'Greenhouse integration for WordPress: your jobs on your own careers page, synced automatically, with team and office filters and apply links.',
    service: 'Greenhouse job board WordPress integration',
    eyebrow: 'ATS job listings sync',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'Greenhouse integration',
    h1: 'Greenhouse integration for your WordPress careers page',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'Why connect your ATS to your careers page',
      steps: 'How the Greenhouse Job Board API works with WordPress',
      case: 'Greenhouse integration case study: the Signifyd careers site',
      pricing: 'Greenhouse WordPress integration cost',
      faq: 'Greenhouse job board integration FAQ',
    },
    lead:
      'Post a job in Greenhouse, and it shows up on your WordPress careers page at the next sync. Closed jobs come down the same way. Your team updates jobs in one place, and the listings match your site’s design.',
    proof: 'I built the plugin that syncs Signifyd’s job listings with Greenhouse.',
    problems: [
      'Every new opening means a request to the web team to add it to the careers page.',
      'Closed roles stay on the site for weeks and candidates apply to jobs that no longer exist.',
      'The embedded Greenhouse board doesn’t look like the rest of your site.',
      'Candidates can’t filter by team or office, so a long list of jobs is hard to read.',
    ],
    steps: [
      { title: 'Connect the board', text: 'We pick the Greenhouse job board and decide what the careers page shows: teams, offices, job details and which jobs go to which pages.' },
      { title: 'Sync on a schedule', text: 'A WordPress plugin reads the Job Board API twice a day and stores jobs and departments in WordPress, adding new ones and removing closed ones. A sync button runs it on demand.' },
      { title: 'Build the careers page', text: 'Jobs grouped by team with dependent team and location filters, live counts and shareable filter URLs, plus shortcodes for openings at a single office.' },
      { title: 'Hand it to HR', text: 'An HR role manages jobs without full admin access, and old job links redirect to the Greenhouse posting instead of breaking.' },
    ],
    caseStudy: {
      projectId: 'signifyd',
      intro: 'Signifyd, an e-commerce fraud protection company, lists its openings on its WordPress careers site. I built the Signifyd Jobs plugin that keeps that page in sync with Greenhouse.',
    },
    review: {
      text: 'Roman is a highly skilled engineer with deep expertise in WordPress, PHP, HTML, CSS, and JavaScript. His technical abilities go far beyond the basics—he has consistently demonstrated an ability to tackle complex frameworks and solve challenges with creativity and precision.',
      author: 'Kevin T. Boyd',
      role: 'Web Development Manager, Signifyd',
      source: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/roman-iglin/details/recommendations/' },
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 800, text: 'A synced job list on your careers page' },
        { price: 2000, text: 'Filters, office pages and an HR role' },
      ],
      text: 'The price depends on the filters, pages and roles you need. Tell me about your careers page, and I’ll reply by email with a ballpark price.',
    },
    faq: [
      { q: 'How do I add Greenhouse jobs to my WordPress site?', a: 'Either embed Greenhouse’s own job board, or have a plugin read the Greenhouse Job Board API and store the jobs in WordPress. The second option gives you your own design, filters and pages; that’s how the [Signifyd careers site](#case) works.' },
      { q: 'Do I need a Greenhouse API key to show jobs?', a: 'Not for published jobs. The Job Board API returns your public openings by your board’s name, so the website doesn’t hold any secret Greenhouse credentials.' },
      { q: 'How often do jobs update on the site?', a: 'The plugin I built for Signifyd syncs jobs twice a day. Editors can also sync them right away from WordPress.' },
      { q: 'What happens to a job page when the role is closed?', a: 'The next sync removes it from the careers page. Old job URLs and job IDs redirect to the Greenhouse posting, so shared links don’t lead to an error page.' },
      { q: 'Where do candidates apply?', a: 'On the Greenhouse posting, so applications land in Greenhouse exactly as before and your recruiting process doesn’t change.' },
      { q: 'Is there a Greenhouse plugin for WordPress?', a: 'Yes. The Signifyd Jobs plugin I wrote is open source, so you can see how it works: [github.com/romago/jobs](https://github.com/romago/jobs).' },
      { q: 'Can you do the same with Lever, Workable or another ATS?', a: 'Most applicant tracking systems publish jobs through an API, so the approach is the same, with a different connector. [Tell me which one you use](#contact). If you want a board where other employers post jobs, see [job board websites](/services/wordpress-job-board-developer/).' },
      { q: 'How much does a Greenhouse WordPress integration cost?', a: 'A synced job list on your careers page starts at $800. With filters, office pages and a separate HR role, it starts at $2,000. [Get a quick estimate](/#estimate), then leave your email for a firm quote.' },
    ],
  },
  {
    slug: 'multilingual-wordpress-sites',
    draft: false,
    metaTitle: 'Multilingual WordPress Website Development | Roman Iglin',
    metaDescription:
      'Multilingual website development on WordPress: Spanish, Portuguese and French versions with correct hreflang, translated SEO meta and safe releases.',
    service: 'Multilingual WordPress website development',
    eyebrow: 'Translation and localization',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'Multilingual sites',
    h1: 'Multilingual website development for WordPress',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'Common translation and hreflang problems',
      steps: 'How I build a multilingual WordPress website',
      case: 'Multilingual case study: Signifyd Mexico and Brazil',
      pricing: 'Multilingual WordPress site cost',
      faq: 'Multilingual WordPress FAQ',
    },
    lead:
      'I build and maintain multilingual WordPress websites: regional URLs, hreflang, and translated page titles and meta descriptions, so Google can show each visitor the right version.',
    proof: 'I built Signifyd’s sites for Mexico and Brazil.',
    problems: [
      'Visitors in Mexico or Brazil land on your English pages.',
      'Translations get passed around in spreadsheets and pasted into WordPress by hand.',
      'The regional site no longer matches the main site’s design.',
      'A translation plugin made the site slow or messy, and you want something simpler.',
    ],
    steps: [
      { title: 'Plan languages and URLs', text: 'A regional subdomain, a language folder like /fr/ or a separate install, and an hreflang map that links every page to its counterparts, with x-default for everyone else.' },
      { title: 'Build the language versions', text: 'A regional site built from scratch, or a lightweight language layer on the existing site. Menus, forms and SEO meta are translated, not only the body text.' },
      { title: 'Bring in the translations', text: 'Text comes from your translators, a translation sheet or a service like Smartling, and is imported with scripts that flag missing or mismatched strings.' },
      { title: 'Release safely', text: 'New pages are built alongside the live ones and swapped in with a dry run, snapshots and a rollback, carrying over hreflang and canonical tags.' },
    ],
    caseStudy: {
      projectId: 'signifyd-latam',
      intro: 'Signifyd runs Spanish (Mexico) and Portuguese (Brazil) versions of its site. I built both from scratch, linked them to the company’s other regional sites with hreflang, and in 2026 moved them to the new brand design.',
    },
    review: {
      text: 'Roman’s communication skills are another strength. He writes clear, concise reports and explains technical concepts in a way that’s easy for anyone to understand, making him an asset in cross-functional collaboration.',
      author: 'Kevin T. Boyd',
      role: 'Web Development Manager, Signifyd',
      source: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/roman-iglin/details/recommendations/' },
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 1200, text: 'A second language for up to 10 pages, with your translations' },
        { price: 3000, text: 'A separate regional site' },
      ],
      text: 'The cost depends on the number of languages, pages and templates, and on how you get your translations to me. Tell me about your site and markets, and I’ll reply by email with a ballpark price.',
    },
    faq: [
      { q: 'How do I add a Spanish version of my website?', a: 'Choose where it lives (a /es/ folder or a subdomain), translate the pages, menus, forms and SEO meta, and connect the two versions with hreflang. I build the Spanish version, import the text and set up the tags; your translator provides the text, or [AI drafts it](/services/ai-automation/) for a native speaker to review.' },
      { q: 'What is hreflang and does my site need it?', a: 'hreflang tags tell Google which page is the Spanish, French or English version of the same content, so each market sees its own page. Any site with more than one language or regional version needs them.' },
      { q: 'Should languages go on a subdomain, a subfolder or a separate domain?', a: 'All three work with correct hreflang. Signifyd uses regional subdomains (mx. and br.); for a logistics company I added French as a /fr/ folder on the same site. The choice depends on who runs each version.' },
      { q: 'Do I need a multilingual plugin like WPML or Polylang?', a: 'Not always. For the French (Canada) version of the [FLS site](/services/wpbakery-to-beaver-builder-migration/) I built a small custom localization plugin; Signifyd’s regional sites are separate installs fed by Smartling. Plugins like WPML fit when editors want everything in one dashboard.' },
      { q: 'Can you translate the content?', a: 'I work with your translators or translation agency and import their text, including menus and SEO meta. On the [Mexico site](#case) the redesigned pages came from the localization team’s translation sheet.' },
      { q: 'Will a translated site hurt my main site’s SEO?', a: 'No, when each language version has its own URL, a self-referencing canonical tag and hreflang links. Without them, versions can compete with each other in search.' },
      { q: 'How do you update a live regional site without breaking it?', a: 'On the Mexico and Brazil redesign, old and new pages ran side by side behind page tags, and a go-live script with a dry run, snapshots and a rollback swapped them in one step.' },
      { q: 'How much does a multilingual WordPress site cost?', a: 'Adding a second language to a site of up to 10 pages starts at $1,200 if your translations are ready. A separate regional site starts at $3,000. The final price depends on the number of languages, pages and templates. [Get a quick estimate](/#estimate), then leave your email for a firm quote.' },
    ],
  },
  {
    slug: 'b2b-wholesale-ordering-portal',
    draft: false,
    metaTitle: 'B2B Wholesale Ordering Portal Development | Roman Iglin',
    metaDescription:
      'A B2B ordering portal for wholesale distributors: each store sees its own prices, sales reps order for their customers, and orders go to QuickBooks Desktop.',
    service: 'B2B wholesale ordering portal development',
    eyebrow: 'Online order management',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'B2B ordering portal',
    h1: 'B2B wholesale ordering portal for distributors',
    // Section headings (H2), written as searches.
    headings: {
      problems: 'Why distributors move ordering online',
      steps: 'How I build a wholesale ordering system',
      case: 'B2B portal case study: a wholesale food distributor',
      pricing: 'B2B ordering portal cost',
      faq: 'B2B wholesale ordering portal FAQ',
    },
    lead:
      'Give each wholesale customer a login, their own prices and a fast way to order online. Sales reps can order for their stores, and every order goes to QuickBooks automatically.',
    proof: 'I built a portal where stores order from about 1,700 products.',
    problems: [
      'Orders arrive by phone, text and email, and someone enters every one of them by hand.',
      'Each store pays a different price, so a public price list or a regular online store doesn’t work.',
      'Your sales reps write orders on paper or in spreadsheets and enter them later.',
      'Off-the-shelf B2B platforms charge per user or force your pricing into their rules.',
    ],
    steps: [
      { title: 'Map your pricing and customers', text: 'Price levels, customer groups, minimums, deposits and who can order for whom. The portal follows the rules you already use, not the other way around.' },
      { title: 'Build the catalog and ordering', text: 'A fast catalog with search by name and item code, saved carts and checkout. Each store signs in and sees only its own prices.' },
      { title: 'Add sales reps and staff tools', text: 'Reps place orders for their stores from a phone or laptop; staff edit orders, see who is online and what’s sitting in carts.' },
      { title: 'Connect accounting', text: 'Items, prices and inventory come from QuickBooks Desktop, and web orders go back as Sales Orders, so nobody exports or retypes anything.' },
    ],
    caseStudy: {
      projectId: 'araks',
      intro: 'A Los Angeles wholesale food distributor runs its store orders through a B2B portal I built and maintain on Drupal Commerce. Stores order from about 1,700 products at their own price levels, sales reps order for their stores, and every order goes to QuickBooks Desktop.',
    },
    review: {
      text: 'Roman has been our web developer since 2017. He built and maintains our wholesale ordering site and the server it runs on. He connected the site to QuickBooks, so products, prices, stock and orders now sync automatically instead of by hand. Checkout went from 7–13 seconds to about half a second. He is responsive, explains things clearly, and keeps the site secure and backed up.',
      author: 'Aram Arutyunyan',
      role: 'Araks Inc (wholesale food distributor)',
      source: { label: 'IONOS', url: 'https://partnernetwork.ionos.com/partner/roman.iglin#ratings' },
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 3000, text: 'Catalog, customer-specific prices and online ordering' },
      ],
      text: 'A QuickBooks sync is priced separately and starts at $2,000. The rest depends on the size of the catalog, how prices are set and the staff tools you need. Tell me how you take orders today, and I’ll reply by email with a ballpark price.',
    },
    faq: [
      { q: 'What is a B2B ordering portal?', a: 'A private website where your wholesale customers sign in, see your catalog at their own prices and place orders on their own. You may also hear it called a wholesale ordering system or a B2B customer portal.' },
      { q: 'Should I build a B2B ordering portal or use an off-the-shelf platform?', a: 'An off-the-shelf platform gets you started faster. A portal of your own makes sense when your pricing rules don’t fit theirs, when per-user fees add up, or when you want the system and the data to be yours.' },
      { q: 'Can each wholesale customer see their own prices?', a: 'Yes. In the [Araks portal](#case) every store has a price level, and the catalog, cart and checkout all show that store’s prices after it signs in.' },
      { q: 'Can sales reps place orders on behalf of customers?', a: 'Yes. Sales reps sign in with their own role and place orders for their stores; the order belongs to the store, so history and reports stay correct.' },
      { q: 'Does a B2B portal work with QuickBooks Desktop?', a: 'Yes, through the QuickBooks Web Connector: items, prices and inventory sync from QuickBooks, and web orders go back as Sales Orders. Read more about the [QuickBooks Desktop integration](/services/quickbooks-website-integration/).' },
      { q: 'How do new wholesale buyers get access?', a: 'They fill in a wholesale request form; you approve them, and the portal emails a one-time link to the price list. That’s how leads are handled in the project above.' },
      { q: 'Can the portal be built on WooCommerce?', a: 'Yes. The project above runs on Drupal Commerce, but customer price levels, rep ordering and the QuickBooks connection can be built on WooCommerce or a custom PHP app too. If you already have a Drupal store, I also take on [Drupal support and maintenance](/services/drupal-support-maintenance/).' },
      { q: 'How much does a B2B ordering portal cost?', a: 'A portal with a catalog, customer-specific prices and online ordering starts at $3,000. A [QuickBooks sync](/services/quickbooks-website-integration/) is priced separately and starts at $2,000. Tools for sales reps and staff add to the total. [Get a quick estimate](/#estimate), then leave your email for a firm quote.' },
    ],
  },
  {
    slug: 'custom-crm-development',
    draft: false,
    metaTitle: 'Custom CRM Development Services | Roman Iglin',
    metaDescription:
      'Custom CRM development: customers, leads, sales reps, orders and reports in one web-based system built for your team, connected to your site and QuickBooks.',
    service: 'Custom CRM development services',
    eyebrow: 'Customer management software',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'Custom CRM',
    h1: 'Custom CRM development',
    headings: {
      problems: 'When an off-the-shelf CRM stops fitting',
      steps: 'How I build CRM software for your business',
      case: 'Custom CRM case study: a food distributor',
      pricing: 'Custom CRM development cost',
      faq: 'Custom CRM FAQ',
    },
    lead:
      'I build web-based CRMs that bring your leads, customers and orders together, so your sales team can see what each customer buys and follow up without digging through spreadsheets.',
    proof: 'For one distributor, I connected the CRM, the store portal and QuickBooks Desktop.',
    problems: [
      'Customer data sits in a CRM, orders in the online store and invoices in QuickBooks, and they never match.',
      'Your team pays per seat for features it doesn’t use and still keeps its own spreadsheets on the side.',
      'Leads from the website arrive by email and get lost before anyone follows up.',
      'Your current CRM works, but it’s so hard to use that people avoid it.',
    ],
    steps: [
      { title: 'Learn how your team works', text: 'Who your customers are, how leads come in, who sells to whom and which reports the owner checks every week. The screens follow that, not a generic template.' },
      { title: 'Build the core records', text: 'Customers with their prices and history, contacts, leads, sales reps, vendors and orders, with roles so each person sees what they need.' },
      { title: 'Automate the follow-ups', text: 'Lead approval, branded emails with a send log, reminders about unsent orders and alerts like low margins, so nothing depends on memory.' },
      { title: 'Report and connect', text: 'A sales dashboard with the numbers you ask for, and sync with your website and QuickBooks so the same data is never typed twice.' },
    ],
    caseStudy: {
      projectId: 'araks',
      intro: 'A Los Angeles wholesale distributor runs its business on one system I built and maintain: the store portal and a CRM for staff. Customers have their own price levels, sales reps order for their stores, vendors receive restocking orders, leads wait for approval, and a dashboard shows sales by year, top customers and sales by rep.',
    },
    review: {
      text: 'Roman demonstrated exceptional technical expertise, strategic vision, and a strong understanding of user experience. He completely redesigned the system’s user interface, significantly improved its usability, and established an effective balance between frontend and backend logic and processes.',
      author: 'Grigory Timofeev',
      role: 'VP Product Manager, JPMorgan Chase',
      source: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/roman-iglin/details/recommendations/' },
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 1500, text: 'Customers, leads and orders for one team' },
      ],
      text: 'Roles, automations, reports and an accounting sync add to the price. Tell me how you sell today, and I’ll reply by email with a ballpark price.',
    },
    faq: [
      { q: 'When is a custom CRM better than Pipedrive or HubSpot?', a: 'When the CRM has to be the same system as your [wholesale ordering portal](/services/b2b-wholesale-ordering-portal/) and pricing, when per-seat fees grow with the team, or when your process doesn’t fit their pipeline model. For a simple sales pipeline, an off-the-shelf CRM is often enough.' },
      { q: 'Can I build my own CRM with AI?', a: 'You can get a working prototype that way. The hard part comes after: your pricing rules, user roles, importing existing data, the QuickBooks connection, backups and security. If you already have a prototype, I can review it and tell you what it needs before your team relies on it.' },
      { q: 'Can a CRM connect to QuickBooks Desktop?', a: 'Yes. On the [distributor’s system](#case) customers, vendors, items and orders sync with QuickBooks Desktop through the Web Connector. See the [QuickBooks integration](/services/quickbooks-website-integration/).' },
      { q: 'Can you redesign the CRM we already have?', a: 'Yes. On a web-based CRM project I redesigned the whole interface and reworked how the front end and back end split the logic; the product manager’s recommendation is above.' },
      { q: 'Can website leads go straight into the CRM?', a: 'Yes. In the project above a wholesale request form creates a lead, staff approve it, and the buyer gets a one-time link to the price list by email.' },
      { q: 'Who owns the CRM and the data?', a: 'You do. It runs on your server or hosting, and the code and the database are yours, with no per-user subscription.' },
      { q: 'What reports can a custom CRM show?', a: 'Whatever you look at today in spreadsheets: sales by year, top customers, sales by rep, open carts, low-margin items. The dashboard in the project above is rebuilt every night, so it opens instantly.' },
      { q: 'How much does a custom CRM cost?', a: 'A simple CRM with customers, leads and orders for one team starts at $1,500. Roles, automations, reports and integrations add to the price. [Get a quick estimate](/#estimate), then leave your email for a firm quote.' },
    ],
  },
  {
    slug: 'wordpress-job-board-developer',
    draft: false,
    metaTitle: 'WordPress Job Board Website Development | Roman Iglin',
    metaDescription:
      'A WordPress job board website where employers pay to post openings and candidates search and apply: filters, Quick Apply, employer dashboard, Stripe.',
    service: 'WordPress job board website development',
    eyebrow: 'Recruitment portals',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'Job board websites',
    h1: 'Job board website development for WordPress',
    headings: {
      problems: 'Why job boards on stock themes struggle',
      steps: 'How I build a job portal on WordPress',
      case: 'Job board case study: a regional trades job site',
      pricing: 'WordPress job board cost',
      faq: 'WordPress job board FAQ',
    },
    lead:
      'I build WordPress job boards where employers post jobs and pay through Stripe, and candidates search, filter and apply without creating an account.',
    proof: 'For 4CornersWork, I cut the job posting form from 32 fields to 12.',
    problems: [
      'The stock job board theme looks like every other one and is hard to change.',
      'Employers give up halfway through a long posting form.',
      'Candidates have to create an account before they can apply, so many never do.',
      'Your jobs don’t show up in Google’s job search.',
    ],
    steps: [
      { title: 'Plan the two sides', text: 'What employers post and pay for, what candidates search by (trade, town, job type, date) and which emails each side gets.' },
      { title: 'Build search and job pages', text: 'A search bar and filters with live counts, job cards with pay, job pages with clear details, similar jobs and JobPosting markup for Google for Jobs.' },
      { title: 'Simplify job posts and applications', text: 'A shorter posting form, an employer dashboard to edit, renew and mark jobs filled, and a Quick Apply that needs no account.' },
      { title: 'Take payments and send emails', text: 'Job packages sold through WooCommerce and Stripe, tested with a real order, and every site email in one branded template.' },
    ],
    caseStudy: {
      projectId: 'fourcornerswork',
      intro: '4CornersWork is a local job board for oilfield, electrical, construction and other trades jobs in the Four Corners region of New Mexico, Colorado, Arizona and Utah. I audited the old site and rebuilt it as a custom job site on WP Job Manager.',
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 2000, text: 'Free job posts, search and applications' },
        { price: 4500, text: 'Paid job posts and an employer dashboard' },
      ],
      text: 'Resumes and a custom design add to the price. Tell me about your board, and I’ll reply by email with a ballpark price.',
    },
    faq: [
      { q: 'How do I create a job board website with WordPress?', a: 'Start with a job board plugin. WP Job Manager is a solid base: jobs are WordPress posts, and paid listings, resumes and applications are add-ons. Design and user experience are what set a board apart, so I build those in a custom child theme.' },
      { q: 'How do I get my job posts into Google for Jobs?', a: 'Each job page needs JobPosting structured data with the title, location, dates and pay. The [4CornersWork board](#case) sends pay data in that markup.' },
      { q: 'Can employers pay to post jobs?', a: 'Yes. Job packages are sold through WooCommerce with Stripe, and a job goes live when the order is paid; the project above was tested with a real order.' },
      { q: 'Can candidates apply without creating an account?', a: 'Yes. Quick Apply takes a name, contact details and a resume and emails them to the employer, with spam protection.' },
      { q: 'Can you connect jobs from an applicant tracking system instead?', a: 'Yes, for company careers pages. I built a plugin that syncs a careers site with Greenhouse: [Greenhouse jobs in WordPress](/services/greenhouse-wordpress-integration/).' },
      { q: 'How much does a WordPress job board cost?', a: 'A job board with free posts, search and applications starts at $2,000. With paid posts and an employer dashboard, it starts at $4,500. [Get a quick estimate](/#estimate), then leave your email for a firm quote.' },
    ],
  },
  {
    slug: 'ai-automation',
    draft: false,
    metaTitle: 'AI Automation & Integration Services | Roman Iglin',
    metaDescription:
      'AI automation and integration services for your website or online store: product descriptions, translation, custom AI chatbots and lead handling.',
    service: 'AI automation and integration services',
    eyebrow: 'Workflow integration',
    // Last item of the BreadcrumbList schema; not shown on the page.
    crumb: 'AI automation',
    h1: 'AI automation and integration services for your website',
    headings: {
      problems: 'Website work AI can take off your hands',
      compare: 'AI automation, a custom chatbot or instant estimates?',
      steps: 'How AI integration works on your website',
      case: 'AI automation case study: 1,700 products',
      pricing: 'AI automation cost',
      faq: 'AI automation FAQ',
    },
    lead:
      'My AI automation and integration services connect AI to your website and data, so your team can draft product descriptions, translate pages and answer routine questions faster. You review content before it goes live.',
    proof: 'For one distributor, I built a tool that turned raw QuickBooks item names into clean titles and descriptions for about 1,700 products.',
    problems: [
      'Hundreds of products have cryptic names from your accounting system and no descriptions.',
      'Blog posts and SEO titles sit on the to-do list for months because nobody has time to write them.',
      'You need the site in a second language, but translating every page by hand is slow and expensive.',
      'Every new inquiry needs the same first answer, and leads go cold while they wait.',
    ],
    compare: {
      intro: 'These are the three AI jobs that make the most sense on a business website. Start with the one that saves you the most time.',
      items: [
        { title: 'Content automation', fit: 'Best for a big catalog or a lot of pages', text: 'AI drafts product titles, descriptions, SEO tags and translations from your own data. Each result goes through automatic checks and waits for your approval.' },
        { title: 'Custom AI chatbot', fit: 'Best if visitors keep asking the same questions', text: 'It answers from your own pages, policies and product data. When it doesn’t know, it says so and passes the question to you with the visitor’s contact details.' },
        { title: 'Instant estimates', fit: 'Best if every job needs a quote', text: 'Visitors describe what they need and see a ballpark price in seconds, and you get the lead by email. The estimator on this site works this way.' },
      ],
    },
    steps: [
      { title: 'Pick the jobs worth automating', text: 'We look at where your team spends hours on repeatable text work and start with the one that pays back fastest.' },
      { title: 'Connect your data', text: 'The AI works from your catalog, accounting names, existing pages and brand rules, not from a blank prompt, so the output fits your business.' },
      { title: 'Add checks and review', text: 'Every result is checked automatically and saved as a draft you can approve, edit or revert, so nothing wrong goes live on its own.' },
      { title: 'Run it inside your site', text: 'The tool lives in your WordPress, Drupal or custom admin, with a choice of AI provider and a fallback when one is busy.' },
    ],
    caseStudy: {
      projectId: 'araks',
      intro: 'A wholesale distributor’s catalog of about 1,700 products still used the raw item names from QuickBooks. I built a Drupal module on the Google Gemini API that rewrote them into clean product titles and descriptions for the whole catalog, with automated checks and a review and revert step.',
    },
    offer: {
      kind: 'estimate',
      prices: [
        { price: 1000, text: 'A one-time rewrite of up to 500 product descriptions' },
        { price: 2000, text: 'A chatbot or an AI tool in your admin' },
      ],
      text: 'The price depends on the job, the volume and how you review the results. Tell me what work you want off your hands, and I’ll reply by email with a ballpark price.',
    },
    faq: [
      { q: 'Can AI write product descriptions for my whole catalog?', a: 'Yes. On the [catalog above](#case) a module rewrote about 1,700 raw item names into titles and descriptions, checked each result and kept a way to revert. You review before anything is published.' },
      { q: 'Can AI translate my website into another language?', a: 'Yes: pages, menus and SEO meta can be translated by AI and imported as drafts for a native speaker to review. Correct hreflang links then show each country its own version. See [multilingual WordPress sites](/services/multilingual-wordpress-sites/).' },
      { q: 'Can AI write blog articles for my site?', a: 'It can turn your topics, notes and existing pages into a first draft for you to edit. Facts, numbers and your own experience still come from you; that’s what makes an article worth ranking.' },
      { q: 'Can you build a custom AI chatbot for my website?', a: 'Yes. It can give visitors a first answer right away, based on your own content. The closest example you can try is the [project estimator](/#estimate) on this site: a visitor describes a project and gets a structured price, timeline and questions from AI in seconds, and I get the lead by email. Leads can also go straight into a [custom CRM](/services/custom-crm-development/).' },
      { q: 'What do AI integration services include?', a: 'Connecting an AI model to the tools you already use, such as your website, store, CRM or accounting data, so it works with your information instead of in a separate chat window. I build the connection, the checks, the review screen and the server side.' },
      { q: 'Which AI models do you use?', a: 'Google Gemini, Anthropic Claude and Cloudflare Workers AI, often with one as a fallback for another. The choice depends on cost, quality and where your data is allowed to go.' },
      { q: 'Is my data safe with AI?', a: 'I send only the data each job needs, keep keys on the server, and pick providers and settings that fit your rules. Nothing is published without a check.' },
      { q: 'How much does AI automation cost?', a: 'A one-time rewrite of up to 500 product descriptions starts at $1,000. A chatbot or an AI tool built into your admin starts at $2,000. [Get a quick estimate](/#estimate), then leave your email for a firm quote.' },
    ],
  },
  {
    slug: 'google-ads-setup',
    draft: false,
    metaTitle: 'Google Ads Setup Service, Fixed Price | Roman Iglin',
    metaDescription:
      'Google Ads setup service for a one-time fee: conversion tracking $250, a Search campaign $450, or $900 with a landing page. You pay Google for clicks.',
    service: 'Google Ads setup service',
    eyebrow: 'PPC campaign launch',
    crumb: 'Google Ads setup',
    h1: 'Fixed-price Google Ads setup service',
    headings: {
      problems: 'Why your Google Ads aren’t converting',
      steps: 'How the PPC campaign setup works',
      case: 'Google Ads setup case study: an online furniture store',
      pricing: 'Google Ads setup cost',
      faq: 'Google Ads setup FAQ',
    },
    lead:
      'Tell me what you sell and get a draft campaign plan with a one-time price in about 20 seconds. I set up the account, the campaign and the conversion tracking, and you approve everything before launch.',
    proof: 'For one online store, I fixed tracking that was counting homepage views as purchases.',
    // Replaces the default hero buttons.
    action: { label: 'Get my plan and price', href: '#plan' },
    problems: [
      'Conversion tracking is missing or counts the wrong thing, so Google goes after page views instead of customers.',
      'Broad keywords bring clicks from people who were never going to buy.',
      'Every ad opens the home page instead of a landing page, so visitors have to look for what the ad promised.',
      'Ads or keywords were disapproved in policy review, and nobody went back to fix them.',
    ],
    steps: [
      { title: 'Tell me what you sell', text: 'Fill out the form below. Right away you’ll see the package that fits, its price and a draft of your ad groups.' },
      { title: 'I check the fit', text: 'I go over your site, your market and Google’s ad policies myself. If ads aren’t a good fit for you, I’ll tell you and you pay nothing.' },
      { title: 'Give access, not a password', text: 'You accept a link request in your own Google Ads account. If you don’t have one yet, I’ll walk you through the account setup. The account and billing stay yours.' },
      { title: 'Review and launch', text: 'I build the Search campaign and test the conversion tracking with everything paused, then send you a written walkthrough. Nothing goes live until you approve it.' },
    ],
    caseStudy: {
      intro: 'An online store selling specialty furniture was paying for a Performance Max campaign and couldn’t tell which clicks turned into orders. I audited the account, fixed the tracking and launched a Search campaign in its place.',
      points: [
        'The audit showed that the “purchase” conversion was counting homepage views, not orders.',
        'Purchases are now recorded on the order confirmation page, together with the order value.',
        'The new US Search campaign has 4 ad groups, 35 keywords and 84 negative keywords, with a cap on the cost per click.',
        'Google had rejected 19 of the 35 keywords under its restricted-product policy. After policy review, all 35 were cleared to run.',
      ],
    },
    // The form with a draft plan and price under the hero.
    adsPlan: true,
    offer: {
      kind: 'packages',
      groups: [{ service: 'google-ads' }],
      notes: [
        'One-time setup prices. You pay Google directly for clicks, and the clock starts once I have access to your account and site.',
        'I’m an independent freelancer, not affiliated with Google. Google Ads is a trademark of Google LLC.',
      ],
    },
    // Questions from Google's "People also ask" and autocomplete for US searches, checked 2026-12-16.
    faq: [
      { q: 'How much does it cost to set up Google Ads?', a: 'My setup is a one-time fee: $250 for conversion tracking, $450 for a Search campaign with tracking, and $900 for a campaign with a landing page. Creating a Google Ads account is free. What you spend on clicks is separate, and you pay it directly to Google.' },
      { q: 'Is $500 a month enough for Google Ads?', a: 'It can be, if you keep the campaign narrow: one service, one area and keywords from people who are ready to buy. $500 a month is about $16 a day, so at $4 a click you’d get around 4 clicks a day. In markets with expensive clicks, like legal services, it may not be enough to learn anything. I check click prices for your keywords before launch.' },
      { q: 'Is $20 a day good for Google Ads?', a: 'It depends on what a click costs in your market. $20 a day buys about 10 clicks at $2 each, but only 2 clicks at $10 each. If it only covers a couple of clicks, it’s better to advertise one service in a smaller area than to spread the budget thin.' },
      { q: 'Can I pay someone to set up Google Ads without monthly management?', a: 'Yes, that’s exactly what this service is: a one-time setup with no contract. The two campaign packages include a follow-up check 7 days after launch. If you want ongoing help, [send me a message](#contact) and we can set that up separately.' },
      { q: 'How do I give you access to my Google Ads account?', a: 'You don’t share a password. I send a link request from my Google Ads manager account, and you accept it in yours. You own the account, its history and the billing, and you can remove my access whenever you want.' },
      { q: 'Can you set up a new Google Ads account for me?', a: 'I’ll walk you through it, so the account is in your name with your own billing from day one. Google may ask you to verify your identity or business before your ads can run.' },
      { q: 'How long does it take for Google Ads to start working?', a: 'My setup takes 2 to 10 days, depending on the package. Google says it reviews most ads within one business day. After that, give the campaign a few weeks to collect clicks and conversions before you judge the results.' },
      { q: 'Why are my Google Ads not converting?', a: 'The usual reasons are tracking that counts the wrong thing, keywords that are too broad, and ads that don’t match the page they open. In the [project above](#case), the “purchase” conversion was really counting home page visits. That’s why I check the tracking first. If the landing page is slow on phones, [speeding it up](/services/landing-page-speed-optimization/) helps too.' },
      { q: 'Is conversion tracking required for Google Ads?', a: 'No, ads will run without it. But you won’t know which keywords bring in calls, forms or orders, and Google’s automated bidding has nothing useful to learn from. That’s why it’s included in every package.' },
      { q: 'Is Performance Max or Search better?', a: 'On a small budget I usually start with Search, because you choose the keywords and can see what people typed before they clicked. Performance Max gives you less control and works better once you have reliable conversion data.' },
      { q: 'Is Google Ads worth it for a small business?', a: 'It can be when people already search for what you sell and one new customer is worth much more than the clicks it takes to get them. If nobody searches for your product yet, other channels usually work better. If I think ads are a bad fit, I’ll tell you before you pay.' },
      { q: 'Can you guarantee leads or the top spot on Google?', a: 'No, and nobody can: ad positions are decided by an auction. What I can promise is solid work: the right keywords, honest ads and tracking that counts real leads and orders.' },
    ],
  },
]

export const findNichePage = (slug) => nichePages.find((p) => p.slug === slug)
