// Where a project leads: its page here, or the live site in a new tab (`external`). Nothing for a project without either.
export const linkOf = ({ href, external }) => (external && href ? { href, target: '_blank', rel: 'nofollow noopener noreferrer' } : { href })
