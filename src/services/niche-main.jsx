import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '../index.css'
import '../lib/analytics'
import NichePage from './NichePage.jsx'

const root = document.getElementById('root')
const app = (page) => (
  <StrictMode>
    <NichePage page={page} />
  </StrictMode>
)

// Live pages at /services/<slug>/ carry their own copy as JSON (scripts/prerender.mjs).
const data = document.getElementById('page-data')
if (data) {
  hydrateRoot(root, app(JSON.parse(data.textContent)))
} else if (import.meta.env.DEV) {
  // The dev server serves an empty template, so take the page from the full list: by path or ?p=<slug>.
  import('./pages').then(({ findNichePage, nichePages }) => {
    const slug = window.location.pathname.split('/').filter(Boolean)[1]
    const query = new URLSearchParams(window.location.search).get('p')
    createRoot(root).render(app(findNichePage(slug) || findNichePage(query) || nichePages[0]))
  })
}
