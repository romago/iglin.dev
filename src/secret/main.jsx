import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import '../lib/analytics'
import SecretPage from './SecretPage.jsx'

// Not prerendered: the page is noindex, and what it shows depends on the part of the address after #.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SecretPage />
  </StrictMode>,
)
