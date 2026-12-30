// Server entry for scripts/prerender.mjs: renders each page to HTML at build time.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import Services from './services/Services.jsx'
import Portfolio from './portfolio/Portfolio.jsx'
import Work from './work/Work.jsx'
import ProjectPage from './work/ProjectPage.jsx'
import SecretPage from './secret/SecretPage.jsx'
import NichePage from './services/NichePage.jsx'
import { ArticleList, ArticlePage } from './articles/ArticlePage.jsx'
export { nichePages } from './services/pages.js'
export { nicheNav } from './services/nav.js'
export { casePages } from './work/cases.js'
export { articles, summaryOf } from './articles/articles.js'
export { articleGraph, articlesGraph, caseGraph, nicheGraph, toJsonLd } from './seo/schema.js'

const render = (page) => renderToString(<StrictMode>{page}</StrictMode>)

export const pages = {
  home: () => render(<App />),
  services: () => render(<Services />),
  portfolio: () => render(<Portfolio />),
  work: () => render(<Work />),
  secret: () => render(<SecretPage />),
  project: (item) => render(<ProjectPage item={item} />),
  niche: (page) => render(<NichePage page={page} />),
  article: (article) => render(<ArticlePage article={article} />),
  articles: (articles) => render(<ArticleList articles={articles} />),
}
