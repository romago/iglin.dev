// Turns [label](url) and `code` in page copy into links and inline code.
export function rich(text) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|`[^`]+`)/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const external = link[2].startsWith('http') && { target: '_blank', rel: 'nofollow noopener noreferrer' }
      return <a key={i} href={link[2]} {...external}>{link[1]}</a>
    }
    return part.startsWith('`') && part.length > 2 ? <code key={i}>{part.slice(1, -1)}</code> : part
  })
}
