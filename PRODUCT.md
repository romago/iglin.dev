# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: the owner or marketing lead of a US company (roughly 10 to 200 people) who needs a website, web app or CRM that loads fast and doesn't break. They arrive from search, a service page, Upwork or a referral. They want to know quickly whether one person can handle their project, what it costs and whether the developer is trustworthy.

Secondary: web agencies that need a white-label WordPress developer to build under their brand (served mainly by /services/white-label-wordpress-developer/).

## Product Purpose

iglin.dev is the freelance site of Roman Iglin, a full stack developer based in Woodstock, GA, working with clients nationwide. It turns visitors into project inquiries: a free AI estimate, fixed-price package orders on service pages, or an email. Success means qualified written inquiries from companies with real budgets.

## Positioning

One senior developer, working professionally since 2010, handles the whole job: design, code, integrations and servers. Signifyd has trusted him with its corporate site since 2021 (one continuous engagement). The client deals with the person who does the work, not an agency's account manager.

## Operating Context

- The homepage shows the hero, reviews, selected work, services, experience and the AI estimate form.
- /services/ is the catalog. Each niche page sells one service, and some include fixed-price packages (Starter / Standard / Advanced).
- The estimate form posts to a Cloudflare Worker (`iglin-estimate-api`). The AI picks the project type and writes an estimate, so the visitor never picks a category.
- portfolio.iglin.dev is a separate, noindex deploy meant only for Upwork links. It never links to other pages of the site.
- public/projects.md is a public work log that other AIs read. Every fact on the site has to agree with it.

## Capabilities and Constraints

- Built with React 19 and Vite, prerendered to static HTML (`scripts/prerender.mjs`), and deployed to GitHub Pages from `main`. The repository is public.
- Services cover WordPress (custom block themes, Figma to WordPress, migrations, speed), Drupal (7 to 11 migrations), React web apps, custom CRMs and B2B ordering portals, QuickBooks and Greenhouse integrations, AI automation, Linux VPS setup and Google Ads setup.
- Freelance projects only. The site never says Roman is looking for a job, and it has no recruiter wording.
- All communication is in writing (email or forms). The site never offers a call, a "short call" or call booking.
- Homepage H1 (trial since 2026-12-21): "Websites, web apps and CRMs" with "built to stay fast and reliable" under it. The name sits in the line above it.

## Brand Commitments

- A dark background with one accent color, `#a8ff3e`. The Contact button in the header stays green.
- Fonts: Inter for text, Unbounded for headings, and Doto only for the visit counter in the footer. All three are self-hosted, with no Google Fonts links.
- Voice: confident and selective, in plain American English, with concrete facts and no hype.
- The agency behind the USACS work is never named. Client names follow the rules in projects.md.

## Evidence on Hand

- Case studies: Signifyd, Araks and People Movers, with desktop and phone screenshots in `src/components/shots/`. Full project facts are in `public/projects.md`.
- Reviews (`src/components/Reviews.jsx`): two named recommendations, a verified review on the IONOS Partner Network and three Upwork reviews with shortened names.
- Signifyd's Lighthouse performance score went from about 30 to 96.
- IONOS Agency Partner since November 2026. This is a free partner program, not a certification.
- Never add testimonials, client logos, metrics or certifications that are not in projects.md.

## Product Principles

1. Proof before promises: real clients, real numbers and real screenshots come before any claim.
2. Make the next step obvious: one main action per section, and a free estimate with no picking or forms to fill in.
3. Practice what's sold: the site itself has to be fast, accessible and well built, because it is the first sample of the work.
4. Writing over meetings: everything a visitor needs can be read on the page, and every next step happens in writing.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast of at least 4.5:1, tap targets of at least 44px, full keyboard access to dialogs and forms, and support for `prefers-reduced-motion`.
