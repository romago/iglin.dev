import websites from './art/websites.svg?raw'
import integrations from './art/integrations.svg?raw'
import upgrades from './art/upgrades.svg?raw'
import figma from './art/figma-to-wordpress.svg?raw'
import servers from './art/servers.svg?raw'
import { useMotion } from './useMotion'

const art = { websites, integrations, upgrades, figma, servers }

// The SVG ids are unique across files, but each illustration can appear only once on a page.
export default function ServiceArt({ name }) {
  const ref = useMotion(name)
  return <div className={`svc-art svc-art--${name}`} aria-hidden="true" ref={ref} dangerouslySetInnerHTML={{ __html: art[name] }} />
}
