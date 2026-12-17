// Shown under a form when Cloudflare's security check is blocked or fails, so the visitor
// is never stuck on "please wait": they can load it again or write to me directly.
export default function BotCheckNote({ turnstile }) {
  if (!turnstile.failed) return null
  return (
    <p className="est-error" role="alert">
      The security check didn’t load.{' '}
      <button type="button" className="est-retry" onClick={turnstile.retry}>Try again</button>
      {' '}or email me at <a href="mailto:roman@iglin.dev">roman@iglin.dev</a>.
    </p>
  )
}
