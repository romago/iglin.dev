import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '../index.css'
import '../lib/analytics'
import SecretPage from './SecretPage.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <SecretPage />
  </StrictMode>
)

// Production HTML is prerendered with the "Share a secret" form, so hydrate it. The root is empty on the dev server
// and when the address holds a secret link (see secret/index.html).
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
