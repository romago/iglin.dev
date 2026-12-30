import Header from '../components/Header'
import Footer from '../components/Footer'
import { workGraph, toJsonLd } from '../seo/schema'
import { workCases } from './cases'
import { Cta } from './parts'
import Showcase from './Showcase'

// The case studies on the main site. portfolio.iglin.dev shows the same list for Upwork, without links to the site.
export default function Work() {
  return (
    <div className="wk">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(workGraph(workCases, (src) => new URL(src, 'https://iglin.dev/').href)) }}
      />
      <Header home="/" />
      <main>
        <Showcase
          items={workCases}
          intro={(
            <>
              <h1><b>Websites, web apps and CRMs I’ve built</b> <span>and made fast.</span></h1>
              <p className="wk-lead">WordPress and Drupal sites, React web apps and custom CRMs. Every project on this page is my own work.</p>
            </>
          )}
        />
        <Cta title="Have a project like one of these?" />
      </main>
      <Footer />
    </div>
  )
}
