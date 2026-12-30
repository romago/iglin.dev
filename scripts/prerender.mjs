// Prerenders the built pages to static HTML, so search engines and AI crawlers get the content
// without running JavaScript; the browser then hydrates it.
// Usage: node scripts/prerender.mjs site       (after `vite build`: home, /services/, /work/, /secret/, every /services/<slug>/ and /work/<id>/, /articles/, sitemap, RSS)
//        node scripts/prerender.mjs portfolio  (after the portfolio build: dist-portfolio/index.html)
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import react from '@vitejs/plugin-react'

const root = resolve(import.meta.dirname, '..')
const target = process.argv[2]
if (!['site', 'portfolio'].includes(target)) {
  console.error('Usage: node scripts/prerender.mjs site|portfolio')
  process.exit(1)
}

const outDir = resolve(root, 'node_modules/.prerender')
await build({
  configFile: false,
  root,
  // Both sites live at the root of their domains, so absolute asset URLs work on every page.
  base: '/',
  mode: 'production',
  logLevel: 'warn',
  plugins: [react()],
  build: { ssr: 'src/ssr.jsx', outDir, emptyOutDir: true, rollupOptions: { input: 'src/ssr.jsx' } },
})
const ssr = await import(pathToFileURL(resolve(outDir, 'ssr.js')).href)

const EMPTY_ROOT = '<div id="root"></div>'
const fill = (html, body, file) => {
  if (!html.includes(EMPTY_ROOT)) throw new Error(`${file}: no empty #root to fill`)
  return html.replace(EMPTY_ROOT, `<div id="root">${body}</div>`)
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

async function prerender(file, body) {
  const path = resolve(root, file)
  await writeFile(path, fill(await readFile(path, 'utf8'), body, file))
  console.log(`prerendered ${file}`)
}

// Links to other sites must not pass ranking (see CLAUDE.md), so the build stops at one without rel="nofollow".
// Exceptions are added here only when Roman names the link: its exact href.
const RANKED_LINKS = []
async function checkOutboundLinks(dir) {
  const own = /^https?:\/\/iglin\.dev([/?#]|$)/
  const open = []
  for (const file of (await readdir(resolve(root, dir), { recursive: true })).filter((f) => f.endsWith('.html'))) {
    for (const [tag] of (await readFile(resolve(root, dir, file), 'utf8')).matchAll(/<a\b[^>]*>/g)) {
      const href = tag.match(/\shref="((?:https?:)?\/\/[^"]*)"/)?.[1]
      if (href && !own.test(href) && !RANKED_LINKS.includes(href) && !/\srel="[^"]*\bnofollow\b/.test(tag)) open.push(`${file}: ${href}`)
    }
  }
  if (open.length) throw new Error(`External links without rel="nofollow":\n  ${open.join('\n  ')}`)
  console.log(`checked external links in ${dir}: all nofollow`)
}

if (target === 'portfolio') {
  await prerender('dist-portfolio/index.html', ssr.pages.portfolio())
} else {
  await prerender('dist/index.html', ssr.pages.home())
  await prerender('dist/services/index.html', ssr.pages.services())
  await prerender('dist/work/index.html', ssr.pages.work())
  await prerender('dist/secret/index.html', ssr.pages.secret())

  // Niche pages: one built template, copied per page with its own head, JSON-LD and content.
  // Drafts are published with noindex and left out of the sitemap until Roman approves them.
  // The footer links come from src/services/nav.js; it must list exactly the published pages.
  const published = ssr.nichePages.filter((p) => !p.draft).map((p) => p.slug).sort().join(',')
  const inFooter = ssr.nicheNav.map((p) => p.slug).sort().join(',')
  if (published !== inFooter) {
    throw new Error(`src/services/nav.js does not match the published niche pages.\n  published: ${published}\n  footer:    ${inFooter}`)
  }

  const templateFile = resolve(root, 'dist/services/page/index.html')
  const template = await readFile(templateFile, 'utf8')
  for (const page of ssr.nichePages) {
    const url = `https://iglin.dev/services/${page.slug}/`
    const head = [
      `<title>${esc(page.metaTitle)}</title>`,
      `<meta name="description" content="${esc(page.metaDescription)}" />`,
      `<meta property="og:title" content="${esc(page.metaTitle)}" />`,
      `<meta property="og:description" content="${esc(page.metaDescription)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<link rel="canonical" href="${url}" />`,
      page.draft ? '<meta name="robots" content="noindex" />' : '',
      `<script type="application/ld+json">${ssr.toJsonLd(ssr.nicheGraph(page))}</script>`,
    ].filter(Boolean).join('\n    ')
    const html = template
      .replace(/\s*<!-- Template[\s\S]*?-->/, '')
      .replace(/<meta name="description" content="" \/>\s*<meta property="og:title" content="" \/>\s*<meta property="og:description" content="" \/>/, '')
      .replace(/<title>.*?<\/title>/, head)
    const file = `dist/services/${page.slug}/index.html`
    // Only this page's copy, for hydration, so no page downloads the text of all the others.
    const data = `  <script type="application/json" id="page-data">${ssr.toJsonLd(page)}</script>`
    await mkdir(resolve(root, `dist/services/${page.slug}`), { recursive: true })
    await writeFile(resolve(root, file), fill(html, ssr.pages.niche(page), file).replace('</body>', `${data}\n  </body>`))
    console.log(`prerendered ${file}${page.draft ? ' (draft, noindex)' : ''}`)
  }
  await rm(resolve(root, 'dist/services/page'), { recursive: true, force: true })

  // Project pages: one built template, copied per case with its own head, JSON-LD and content.
  // The browser takes the case from the path, so the page carries no data of its own.
  const projectTemplate = await readFile(resolve(root, 'dist/work/page/index.html'), 'utf8')
  for (const item of ssr.casePages) {
    const url = `https://iglin.dev${item.href}`
    const { metaTitle, metaDescription } = item.page
    const head = [
      `<title>${esc(metaTitle)}</title>`,
      `<meta name="description" content="${esc(metaDescription)}" />`,
      `<meta property="og:title" content="${esc(metaTitle)}" />`,
      `<meta property="og:description" content="${esc(metaDescription)}" />`,
      `<meta property="og:type" content="article" />`,
      `<meta property="og:url" content="${url}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<script type="application/ld+json">${ssr.toJsonLd(ssr.caseGraph(item, (src) => new URL(src, 'https://iglin.dev/').href))}</script>`,
    ].join('\n    ')
    const html = projectTemplate
      .replace(/\s*<!-- Template[\s\S]*?-->/, '')
      .replace(/<meta name="description" content="" \/>\s*<meta property="og:title" content="" \/>\s*<meta property="og:description" content="" \/>/, '')
      .replace(/<title>.*?<\/title>/, () => head)
    const file = `dist/work/${item.id}/index.html`
    await mkdir(resolve(root, `dist/work/${item.id}`), { recursive: true })
    await writeFile(resolve(root, file), fill(html, ssr.pages.project(item), file))
    console.log(`prerendered ${file}`)
  }
  await rm(resolve(root, 'dist/work/page'), { recursive: true, force: true })

  // Articles: one template for the list at /articles/ and every article, filled like the niche pages.
  const articleTemplate = await readFile(resolve(root, 'dist/articles/page/index.html'), 'utf8')
  const feedUrl = 'https://iglin.dev/articles/drupal.xml'
  const writeArticle = async ({ path, title, description, type, graph, data, body, image, extra = [] }) => {
    const url = `https://iglin.dev/${path}`
    const head = [
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(description)}" />`,
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:type" content="${type}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<link rel="alternate" type="application/rss+xml" title="Roman Iglin: Drupal articles" href="${feedUrl}" />`,
      ...extra,
      `<script type="application/ld+json">${ssr.toJsonLd(graph)}</script>`,
    ].join('\n    ')
    const html = articleTemplate
      .replace(/\s*<!-- Template[\s\S]*?-->/, '')
      .replace(/<meta name="description" content="" \/>\s*<meta property="og:title" content="" \/>\s*<meta property="og:description" content="" \/>/, '')
      .replace(/<title>.*?<\/title>/, () => head)
      .replace(/(<meta property="og:image" content=")[^"]*/, (m, start) => (image ? `${start}https://iglin.dev${image.src}` : m))
      .replace(/(<meta property="og:image:alt" content=")[^"]*/, (m, start) => (image ? start + esc(image.alt) : m))
    const file = `dist/${path}index.html`
    await mkdir(resolve(root, `dist/${path}`), { recursive: true })
    await writeFile(resolve(root, file), fill(html, body, file).replace('</body>', () => `  <script type="application/json" id="page-data">${ssr.toJsonLd(data)}</script>\n  </body>`))
    console.log(`prerendered ${file}`)
  }
  for (const article of ssr.articles) {
    await writeArticle({
      path: `articles/${article.slug}/`,
      title: article.metaTitle,
      description: article.metaDescription,
      type: 'article',
      image: article.image,
      extra: [`<meta property="article:published_time" content="${article.published}" />`],
      graph: ssr.articleGraph(article),
      data: { article },
      body: ssr.pages.article(article),
    })
  }
  const list = { title: 'Web Development Articles and Case Notes | Roman Iglin', description: 'Notes from real web development projects by Roman Iglin: Drupal migrations, integrations and the problems that came up along the way.' }
  const summaries = ssr.articles.map(ssr.summaryOf)
  await writeArticle({ path: 'articles/', ...list, type: 'website', graph: ssr.articlesGraph(summaries, list), data: { articles: summaries }, body: ssr.pages.articles(summaries) })
  await rm(resolve(root, 'dist/articles/page'), { recursive: true, force: true })

  // RSS with the Drupal articles only, as Planet Drupal requires. It carries the description, not the full text.
  const drupal = ssr.articles.filter((a) => a.drupal)
  const rssDate = (iso) => new Date(`${iso}T12:00:00Z`).toUTCString()
  await writeFile(resolve(root, 'dist/articles/drupal.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Roman Iglin: Drupal articles</title>
    <link>https://iglin.dev/articles/</link>
    <description>Notes from real Drupal projects by Roman Iglin, freelance web developer.</description>
    <language>en-us</language>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${drupal.map((a) => `    <item>
      <title>${esc(a.h1)}</title>
      <link>https://iglin.dev/articles/${a.slug}/</link>
      <guid isPermaLink="true">https://iglin.dev/articles/${a.slug}/</guid>
      <pubDate>${rssDate(a.published)}</pubDate>
      <description>${esc(a.metaDescription)}</description>
    </item>`).join('\n')}
  </channel>
</rss>
`)
  console.log(`wrote dist/articles/drupal.xml (${drupal.length} articles)`)

  // Sitemap of everything that should be indexed.
  const today = new Date().toISOString().slice(0, 10)
  const urls = [
    'https://iglin.dev/',
    'https://iglin.dev/services/',
    'https://iglin.dev/work/',
    ...ssr.casePages.map((c) => `https://iglin.dev${c.href}`),
    ...ssr.nichePages.filter((p) => !p.draft).map((p) => `https://iglin.dev/services/${p.slug}/`),
    'https://iglin.dev/articles/',
    ...ssr.articles.map((a) => `https://iglin.dev/articles/${a.slug}/`),
    'https://iglin.dev/secret/',
    // portfolio.iglin.dev is noindex (Upwork links only), so it has no sitemap.
  ]
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
  await writeFile(resolve(root, 'dist/sitemap.xml'), sitemap)
  console.log(`wrote dist/sitemap.xml (${urls.length} URLs)`)

  // llms.txt: the published service pages go before the contact section of public/llms.txt.
  const llms = await readFile(resolve(root, 'public/llms.txt'), 'utf8')
  if (!llms.includes('## Contact')) throw new Error('public/llms.txt: no "## Contact" section to put the services before')
  const serviceList = [
    '- [All services](https://iglin.dev/services/): fixed-price WordPress speed, Figma to WordPress, migration, VPS and Google Ads packages, and custom projects.',
    ...ssr.nichePages.filter((p) => !p.draft).map((p) => `- [${p.service}](https://iglin.dev/services/${p.slug}/): ${p.metaDescription}`),
  ].join('\n')
  const articleList = ssr.articles.map((a) => `- [${a.h1}](https://iglin.dev/articles/${a.slug}/): ${a.metaDescription}`).join('\n')
  await writeFile(resolve(root, 'dist/llms.txt'), llms.replace('## Contact', `## Services\n\n${serviceList}\n\n## Articles\n\n${articleList}\n\n## Contact`))
  console.log('wrote dist/llms.txt')
}

await checkOutboundLinks(target === 'portfolio' ? 'dist-portfolio' : 'dist')
await rm(outDir, { recursive: true, force: true })
