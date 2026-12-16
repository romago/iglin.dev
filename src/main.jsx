import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './lib/analytics'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production HTML is prerendered (scripts/prerender.mjs), so hydrate it; the dev server serves an empty root.
if (root.hasChildNodes()) hydrateRoot(root, app)
else {
  createRoot(root).render(app)
  // The browser looks for /#estimate before the app has rendered, so scroll there once it has.
  setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 100)
}
