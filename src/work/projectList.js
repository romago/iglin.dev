// The list of projects on /work/ and portfolio.iglin.dev, on top of the case data in src/portfolio/projects.js.
// The portfolio must not link to the rest of the site, so nothing here does: those links are in cases.js.
import { projects } from '../portfolio/projects'

const quotes = {
  signifyd: {
    text: 'Roman is a highly skilled engineer with deep expertise in WordPress, PHP, HTML, CSS, and JavaScript.',
    author: 'Kevin T. Boyd',
    role: 'Web Development Manager, Signifyd',
  },
  araks: {
    text: 'Roman has been our web developer since 2017. He built and maintains our wholesale ordering site and the server it runs on.',
    author: 'Aram Arutyunyan',
    role: 'Araks Inc, wholesale food distributor',
  },
}

// In the order of the page. `feature` picks one of the three large layouts; the rest are cards.
const list = [
  {
    id: 'signifyd',
    kind: 'wordpress',
    feature: 'signifyd',
    eyebrow: 'E-commerce fraud protection, since 2021',
    short: 'Corporate marketing website: plugins, integrations and speed.',
    stat: ['30 → 96', 'Lighthouse score'],
  },
  {
    id: 'araks',
    kind: 'apps',
    feature: 'araks',
    eyebrow: 'Los Angeles wholesale food distributor, 2017\u00a0—\u00a02026',
    short: 'B2B ordering platform and CRM with a QuickBooks integration.',
    stat: ['19,000', 'orders moved to Drupal 11'],
  },
  {
    id: 'people-movers',
    kind: 'wordpress',
    feature: 'people-movers',
    eyebrow: 'California moving company, 2026',
    short: 'Full redesign and a near-instant ad landing page.',
    stat: ['33 → 98', 'Lighthouse mobile score'],
  },
  {
    id: 'fls',
    kind: 'wordpress',
    short: 'Logistics company website: server move, page builder rebuild and a French version.',
    stat: ['EN + FR', 'on a custom localization plugin'],
  },
  {
    id: 'fourcornerswork',
    kind: 'wordpress',
    short: 'Local job board for trades and oilfield work, rebuilt on WordPress.',
    stat: ['32 → 12', 'fields in the job posting form'],
  },
  {
    id: 'arthur-ray',
    kind: 'wordpress',
    short: 'Law firm websites: custom theme redesign and technical SEO.',
    stat: ['100', 'best desktop PageSpeed score'],
  },
  {
    id: 'usacs',
    kind: 'wordpress',
    title: 'The Shift and Cullman EM Fellows',
    short: 'Two healthcare sites rebuilt on the new USACS brand for a web agency.',
    stat: ['2 sites', 'from Figma to WordPress'],
  },
  {
    id: 'signifyd-latam',
    kind: 'wordpress',
    title: 'Signifyd Mexico and Brazil',
    short: 'Localized sites built from scratch, then moved to the new brand design.',
    stat: ['−97%', 'page layout CSS'],
  },
  {
    id: 'tickdown',
    kind: 'apps',
    short: 'My own full-stack notes app with checklists that sort themselves.',
    tags: ['React', 'Node.js', 'MongoDB'],
  },
  {
    id: 'subscribeasy',
    kind: 'apps',
    short: 'CRM and billing platform for TV subscriptions: full interface redesign.',
    tags: ['UI/UX', 'Bootstrap', 'jQuery'],
  },
  {
    id: 'signifyd-emea',
    kind: 'wordpress',
    short: 'Regional website for Europe and the Middle East.',
    tags: ['React', 'WordPress', 'SCSS'],
  },
]

export const showcase = list.map((c) => {
  const project = projects.find((p) => p.id === c.id)
  return { ...c, title: c.title || project.title, project, quote: quotes[c.id] }
})

if (showcase.length !== projects.length) throw new Error('src/work/projectList.js must list every case of src/portfolio/projects.js')
