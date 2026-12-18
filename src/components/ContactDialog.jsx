import { useEffect, useSyncExternalStore } from 'react'
import { track } from '../lib/analytics'
import RequestDialog from './RequestDialog'

const HASH = '#contact'
const request = {
  kind: 'contact',
  title: 'Tell me about your project',
  text: 'You’ll work directly with me, from the first message to launch.',
}

const subscribe = (onChange) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

const close = () => {
  if (window.location.hash !== HASH) return
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

// The contact form. Any link to #contact opens it on the page the visitor is on, so do old links to
// iglin.dev/#contact, and the Back button closes it. The footer renders it once per page.
export default function ContactDialog() {
  const open = useSyncExternalStore(subscribe, () => window.location.hash === HASH, () => false)

  useEffect(() => {
    if (open) track('open_request', { service: 'contact' })
  }, [open])

  return <RequestDialog request={open ? request : null} onClose={close} />
}
