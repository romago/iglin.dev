import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '../index.css'
import '../lib/analytics'
import Services from './Services.jsx'
import { findService } from './packages'

// Packages used to live here as /services/?service=speed&package=standard; those links are in old emails
// and proposals, so send them to the service's own page.
const moved = findService(new URLSearchParams(window.location.search).get('service'))
if (moved) window.location.replace(`/services/${moved.page}/#${moved.id}`)

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <Services />
  </StrictMode>
)

// Production HTML is prerendered (scripts/prerender.mjs), so hydrate it; the dev server serves an empty root.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
