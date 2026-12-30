// schema.org JSON-LD for iglin.dev, /services/ and /work/. portfolio.iglin.dev has none: it is noindex and must not link here.
// The home, services and /secret/ graphs are inlined into the HTML at build time (vite.config.js);
// the /work/ graph is rendered by Work.jsx because it needs the built image URLs.

import { findPackage, findService } from '../services/packages.js'

const SITE = 'https://iglin.dev/'
export const PERSON_ID = `${SITE}#roman`
const BUSINESS_ID = `${SITE}#business`
const WEBSITE_ID = `${SITE}#website`

export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Roman Iglin',
  jobTitle: 'Full Stack Developer',
  description:
    'Full stack web developer since 2010: WordPress and Drupal development, React, PHP and Node.js, API integrations, Linux servers, site speed and technical SEO.',
  url: SITE,
  email: 'mailto:roman@iglin.dev',
  address: { '@type': 'PostalAddress', addressLocality: 'Woodstock', addressRegion: 'GA', addressCountry: 'US' },
  knowsLanguage: ['English', 'Russian'],
  knowsAbout: [
    'WordPress', 'Drupal', 'PHP', 'JavaScript', 'React', 'Node.js', 'MySQL', 'MongoDB',
    'Core Web Vitals', 'Technical SEO', 'Figma to WordPress', 'Website migration',
    'Linux server administration', 'QuickBooks integration', 'REST APIs', 'LLM integration', 'Google Ads',
  ],
  sameAs: [
    'https://www.linkedin.com/in/roman-iglin/',
    'https://github.com/romago',
    'https://www.upwork.com/freelancers/~01804b6061bf805cfd',
    'https://partnernetwork.ionos.com/partner/roman.iglin',
    'https://contra.com/roman_iglin',
  ],
}

const personRef = { '@id': PERSON_ID }

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE,
  name: 'Roman Iglin',
  description: 'Full Stack Developer: portfolio, fixed-price packages and an AI project estimator.',
  inLanguage: 'en',
  publisher: personRef,
}

const business = {
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: 'Roman Iglin — Web Development',
  url: SITE,
  email: 'roman@iglin.dev',
  description:
    'Freelance web development for businesses and agencies: WordPress and Drupal sites, Figma to WordPress, speed optimization, hosting migrations and Linux VPS setup.',
  founder: personRef,
  address: { '@type': 'PostalAddress', addressLocality: 'Woodstock', addressRegion: 'GA', addressCountry: 'US' },
  areaServed: [{ '@type': 'Country', name: 'United States' }, 'Worldwide (remote)'],
  priceRange: '$0–$6,000+',
  hasOfferCatalog: { '@id': `${SITE}services/#catalog` },
}

const graph = (nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })

export function homeGraph() {
  return graph([
    person,
    website,
    business,
    {
      '@type': 'ProfilePage',
      '@id': `${SITE}#page`,
      url: SITE,
      name: 'Roman Iglin | Full Stack Developer',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: personRef,
      about: personRef,
      inLanguage: 'en',
    },
  ])
}

export function secretGraph() {
  const url = `${SITE}secret/`
  return graph([
    person,
    website,
    {
      '@type': 'WebApplication',
      '@id': `${url}#app`,
      url,
      name: 'One-Time Secret Link',
      description: 'Send a password or a private note with a free one-time secret link. It’s encrypted in your browser, opens once and is deleted right after.',
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      isPartOf: { '@id': WEBSITE_ID },
      author: personRef,
      inLanguage: 'en',
    },
  ])
}

const packageOffer = (service, p) => ({
  '@type': 'Offer',
  name: `${p.tier}: ${p.name}`,
  description: p.summary,
  price: p.price,
  priceCurrency: 'USD',
  url: `${SITE}services/${service.page}/#${service.id}`,
  availability: 'https://schema.org/InStock',
  deliveryLeadTime: { '@type': 'QuantitativeValue', value: p.days, unitCode: 'DAY' },
  seller: { '@id': BUSINESS_ID },
})

export function servicesGraph(services) {
  const pageUrl = `${SITE}services/`
  return graph([
    person,
    website,
    business,
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#page`,
      url: pageUrl,
      name: 'WordPress & Web Development Services | Roman Iglin',
      description: 'WordPress and web development services: speed, Figma to WordPress, migration, VPS and Google Ads setup at fixed prices, plus custom projects.',
      isPartOf: { '@id': WEBSITE_ID },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Services', item: pageUrl },
        ],
      },
      mainEntity: { '@id': `${pageUrl}#catalog` },
    },
    {
      '@type': 'OfferCatalog',
      '@id': `${pageUrl}#catalog`,
      name: 'Fixed-price web development packages',
      itemListElement: services.map((s) => ({
        '@type': 'Service',
        '@id': `${pageUrl}#${s.id}`,
        name: s.title,
        serviceType: s.short,
        description: s.pitch,
        url: `${pageUrl}${s.page}/`,
        provider: { '@id': BUSINESS_ID },
        areaServed: 'Worldwide (remote)',
        offers: s.packages.map((p) => packageOffer(s, p)),
      })),
    },
  ])
}

// Prices of a service page: all packages it shows, one package, or starting prices.
function offersOf(offer) {
  if (offer.kind === 'packages') {
    return offer.groups.flatMap((g) => {
      const service = findService(g.service)
      return service.packages.map((p) => packageOffer(service, p))
    })
  }
  if (offer.kind === 'package') {
    const { service, pkg } = findPackage(offer.service, offer.package)
    return packageOffer(service, pkg)
  }
  return offer.prices.map((p) => ({
    '@type': 'Offer',
    description: p.text,
    priceSpecification: {
      '@type': offer.monthly ? 'UnitPriceSpecification' : 'PriceSpecification',
      [p.fixed ? 'price' : 'minPrice']: p.price,
      priceCurrency: 'USD',
      ...(offer.monthly && { unitCode: 'MON' }),
    },
    seller: { '@id': BUSINESS_ID },
  }))
}

// A niche service page: the service with its prices, breadcrumbs and FAQ.
export function nicheGraph(page) {
  const pageUrl = `${SITE}services/${page.slug}/`
  return graph([
    person,
    website,
    business,
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#page`,
      url: pageUrl,
      name: page.metaTitle,
      description: page.metaDescription,
      isPartOf: { '@id': WEBSITE_ID },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}services/` },
          { '@type': 'ListItem', position: 3, name: page.crumb, item: pageUrl },
        ],
      },
      mainEntity: { '@id': `${pageUrl}#service` },
      inLanguage: 'en',
    },
    {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: page.service,
      serviceType: page.crumb,
      description: page.lead,
      url: pageUrl,
      provider: { '@id': BUSINESS_ID },
      areaServed: 'Worldwide (remote)',
      offers: offersOf(page.offer),
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      url: pageUrl,
      mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') } })),
    },
  ])
}

// An article: who wrote it and when, and where it sits on the site.
export function articleGraph(article) {
  const pageUrl = `${SITE}articles/${article.slug}/`
  return graph([
    person,
    website,
    {
      '@type': 'TechArticle',
      '@id': `${pageUrl}#article`,
      headline: article.h1,
      description: article.metaDescription,
      image: article.image ? new URL(article.image.src, SITE).href : `${SITE}og.png`,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      datePublished: article.published,
      dateModified: article.updated || article.published,
      author: personRef,
      publisher: personRef,
      isPartOf: { '@id': WEBSITE_ID },
      about: article.topic,
      inLanguage: 'en',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE}articles/` },
        { '@type': 'ListItem', position: 3, name: article.h1, item: pageUrl },
      ],
    },
  ])
}

// The list of articles at /articles/.
export function articlesGraph(articles, { title, description }) {
  const pageUrl = `${SITE}articles/`
  return graph([
    person,
    website,
    {
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#page`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { '@id': WEBSITE_ID },
      author: personRef,
      inLanguage: 'en',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: articles.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.h1, url: `${pageUrl}${a.slug}/` })),
      },
    },
  ])
}

// The main screenshot of a case study: the desktop shot, or the first phone shot.
const shotOf = (p) => (p.visual.browser || p.visual.phones?.[0] || p.visual.phone)?.src

// One case study as a CreativeWork.
const creativeWork = (p, imageUrl, url) => ({
  '@type': 'CreativeWork',
  '@id': url.includes('#') ? url : `${url}#case`,
  url,
  name: p.title,
  headline: p.tagline,
  description: p.summary,
  image: shotOf(p) && imageUrl(shotOf(p)),
  creator: personRef,
  keywords: p.stack.join(', '),
  about: (p.links || (p.url ? [{ label: p.title, url: p.url }] : [])).map((l) => ({ '@type': 'WebSite', name: l.label === 'Visit live site' ? p.title : l.label, url: l.url })),
})

// The case studies as a CollectionPage of CreativeWorks, for a page at pageUrl.
// `urlOf` gives the address of a case; without it, that is its anchor on the page.
function caseStudiesPage(projects, imageUrl, pageUrl, name, urlOf) {
  return {
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#page`,
    url: pageUrl,
    name,
    description: 'Case studies of websites and apps Roman Iglin built, redesigned and sped up.',
    author: personRef,
    inLanguage: 'en',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: creativeWork(p, imageUrl, urlOf(p)),
      })),
    },
  }
}

// iglin.dev/work/: the case studies on the main site (src/work/cases.js), most with a page of their own.
export function workGraph(cases, imageUrl) {
  const pageUrl = `${SITE}work/`
  const hrefs = Object.fromEntries(cases.map((c) => [c.id, c.href]))
  const urlOf = (p) => (hrefs[p.id] ? new URL(hrefs[p.id], SITE).href : `${pageUrl}#${p.id}`)
  return graph([
    person,
    { ...caseStudiesPage(cases.map((c) => c.project), imageUrl, pageUrl, 'Case Studies — Websites, Web Apps and CRMs', urlOf), isPartOf: { '@id': WEBSITE_ID } },
  ])
}

// A project page: iglin.dev/work/<id>/.
export function caseGraph(item, imageUrl) {
  const pageUrl = new URL(item.href, SITE).href
  return graph([
    person,
    website,
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#page`,
      url: pageUrl,
      name: item.page.metaTitle,
      description: item.page.metaDescription,
      isPartOf: { '@id': WEBSITE_ID },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE}work/` },
          { '@type': 'ListItem', position: 3, name: item.title, item: pageUrl },
        ],
      },
      mainEntity: { '@id': `${pageUrl}#case` },
      inLanguage: 'en',
    },
    creativeWork(item.project, imageUrl, pageUrl),
  ])
}

// JSON for a <script type="application/ld+json">, safe to put inside HTML.
export const toJsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c')
