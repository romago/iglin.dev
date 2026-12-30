import Header from '../components/Header'
import Footer from '../components/Footer'
import ClosingCta from '../services/ClosingCta'
import { heading } from '../services/heading'
import { rich } from '../lib/rich'
import '../components/Hero.css'
import '../components/Estimate.css'
import './Articles.css'

const formatDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2 id={block.id}>{heading(block.text)}</h2>
    case 'h3':
      return <h3>{heading(block.text)}</h3>
    case 'list':
      return <ul>{block.items.map((t) => <li key={t}>{rich(t)}</li>)}</ul>
    case 'steps':
      return <ol>{block.items.map((t) => <li key={t}>{rich(t)}</li>)}</ol>
    case 'table':
      return (
        <div className="art-table">
          <table>
            <thead><tr>{block.head.map((t) => <th key={t} scope="col">{t}</th>)}</tr></thead>
            <tbody>
              {block.rows.map(([first, ...rest]) => (
                <tr key={first}>
                  <th scope="row">{first}</th>
                  {rest.map((t, i) => <td key={i}>{t}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'code':
      return (
        <figure className="art-code">
          <figcaption>{block.label}</figcaption>
          {/* Long lines scroll sideways, so the block takes keyboard focus. */}
          <pre tabIndex={0} aria-label={block.label}><code>{block.code}</code></pre>
        </figure>
      )
    case 'figure':
      return (
        <figure className="art-figure">
          <img src={block.src} alt={block.alt} width={block.width} height={block.height} loading={block.first ? undefined : 'lazy'} />
          <figcaption>{block.caption}</figcaption>
        </figure>
      )
    default:
      return <p>{rich(block.text)}</p>
  }
}

function Meta({ article }) {
  return (
    <p className="art-meta">
      <span>Roman Iglin</span>{' '}
      <time dateTime={article.published}>{formatDate(article.published)}</time>{' '}
      <span>{article.minutes} min read</span>
    </p>
  )
}

// One article at /articles/<slug>/.
export function ArticlePage({ article }) {
  return (
    <>
      <Header home="/" />
      <main className="art-page">
        <article className="art">
          <header className="art-head">
            <p className="hero__greeting"><a href="/articles/">Articles</a> &middot; {article.eyebrow}</p>
            <h1>{heading(article.h1)}</h1>
            <Meta article={article} />
            <p className="art-lead">{article.lead}</p>
          </header>
          <div className="art-body">
            {article.body.map((block, i) => <Block key={i} block={block} />)}
          </div>
        </article>
        {/* A closing section on phones and tablets, a sticky card beside the text on desktop. */}
        <div className="art-cta">
          <ClosingCta title={article.cta.title} text={article.cta.text} label={article.cta.label} href="#contact" />
        </div>
      </main>
      <Footer />
    </>
  )
}

// The list at /articles/.
export function ArticleList({ articles }) {
  return (
    <>
      <Header home="/" />
      <main>
        <section className="art art--list">
          <header className="art-head">
            <h1>Articles</h1>
            <p className="art-lead">Notes from real projects: what I built, what broke and how I fixed it.</p>
          </header>
          <ul className="art-list">
            {articles.map((a) => (
              <li key={a.slug}>
                <p className="hero__greeting">{a.topic}</p>
                <h2><a href={`/articles/${a.slug}/`}>{heading(a.h1)}</a></h2>
                <p>{a.metaDescription}</p>
                <Meta article={a} />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  )
}
