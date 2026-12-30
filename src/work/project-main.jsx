import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '../index.css'
import '../lib/analytics'
import ProjectPage from './ProjectPage.jsx'
import { findCase } from './cases'

// The project comes from the path: /work/<id>/.
const root = document.getElementById('root')
const item = findCase(window.location.pathname.split('/').filter(Boolean)[1])
const app = item && <StrictMode><ProjectPage item={item} /></StrictMode>

// Production HTML is prerendered (scripts/prerender.mjs), so hydrate it; the dev server serves an empty root.
if (!item) window.location.replace('/work/')
else if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
