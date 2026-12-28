import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '../index.css'
import '../lib/analytics'
import { ArticleList, ArticlePage } from './ArticlePage.jsx'

const root = document.getElementById('root')
const app = ({ article, articles }) => (
  <StrictMode>
    {article ? <ArticlePage article={article} /> : <ArticleList articles={articles} />}
  </StrictMode>
)

// Built pages carry their own text as JSON (scripts/prerender.mjs): one article or the list.
const data = document.getElementById('page-data')
if (data) {
  hydrateRoot(root, app(JSON.parse(data.textContent)))
} else if (import.meta.env.DEV) {
  // The dev server serves an empty template, so take the article from the path.
  import('./articles').then(({ articles, findArticle }) => {
    const slug = window.location.pathname.split('/').filter(Boolean)[1]
    createRoot(root).render(app({ article: slug && findArticle(slug), articles }))
  })
}
