import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { services } from './src/services/packages.js'
import { homeGraph, secretGraph, servicesGraph, toJsonLd } from './src/seo/schema.js'

// Inlines each page's schema.org JSON-LD into its HTML, so crawlers see it without running JavaScript.
const jsonLd = {
  name: 'json-ld',
  transformIndexHtml(html, ctx) {
    // Niche pages, project pages and articles get their JSON-LD per page in scripts/prerender.mjs; /work/ renders its own in Work.jsx.
    if (ctx.filename.endsWith('/page/index.html') || ctx.filename.endsWith('work/index.html')) return html
    const data = ctx.filename.endsWith('services/index.html') ? servicesGraph(services)
      : ctx.filename.endsWith('secret/index.html') ? secretGraph()
        : homeGraph()
    return html.replace('</head>', `    <script type="application/ld+json">${toJsonLd(data)}</script>\n  </head>`)
  },
}

// On the dev server, /services/<slug>/, /work/<id>/ and /articles/ open their templates, like the built pages on the live site.
const nicheRoutes = {
  name: 'niche-routes',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (/^\/services\/(?!page\/)[a-z0-9-]+\/(\?.*)?$/.test(req.url)) req.url = '/services/page/index.html'
      if (/^\/work\/(?!page\/)[a-z0-9-]+\/(\?.*)?$/.test(req.url)) req.url = '/work/page/index.html'
      if (/^\/articles\/([a-z0-9-]+\/)?(\?.*)?$/.test(req.url)) req.url = '/articles/page/index.html'
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), jsonLd, nicheRoutes],
  // The home page, the packages at /services/, the case studies at /work/, and the templates for /services/<slug>/, /work/<id>/ and /articles/.
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        services: resolve(import.meta.dirname, 'services/index.html'),
        niche: resolve(import.meta.dirname, 'services/page/index.html'),
        articles: resolve(import.meta.dirname, 'articles/page/index.html'),
        work: resolve(import.meta.dirname, 'work/index.html'),
        project: resolve(import.meta.dirname, 'work/page/index.html'),
        secret: resolve(import.meta.dirname, 'secret/index.html'),
      },
    },
  },
})
