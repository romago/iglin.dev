# iglin.dev

## External links pass no ranking
- Every link to another site has `rel="nofollow noopener noreferrer"`: clients, profiles, docs, badges, and Roman's own other sites (iglin.us, tickdown.iglin.dev). This covers iglin.dev and portfolio.iglin.dev.
- The only exceptions are links Roman names himself. Add the exact URL to `RANKED_LINKS` in `scripts/prerender.mjs` and drop `nofollow` from that link. Never add one on your own.
- The build checks this and stops at an open link. Fix the link, never the check.
