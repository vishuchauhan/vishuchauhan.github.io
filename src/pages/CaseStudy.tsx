import { Link, useParams } from 'react-router-dom'
import { bySlug, projects } from '../content/projects'
import { categoryLabel, kindLabel, kindTag } from '../content/types'
import { capByKey } from '../content/capabilities'
import { caseBodies } from '../cases'
import { TitleBlock } from '../components/TitleBlock'
import { usePageMeta } from '../components/usePageMeta'
import NotFound from './NotFound'

const backFor = (kind: string, cat: string) =>
  kind === 'consulting' ? { to: '/consulting', label: 'Consulting and strategy' }
  : cat === 'finance' && kind !== 'consulting' ? { to: '/research', label: 'Quantitative research' }
  : { to: '/projects', label: 'All projects' }

export default function CaseStudy() {
  const { slug = '' } = useParams()
  const p = bySlug[slug]
  usePageMeta(p ? p.title : 'Not found', p?.summary)
  if (!p) return <NotFound />
  const Body = caseBodies[p.slug]
  const back = backFor(p.kind, p.category)
  const related = projects.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3)
  const brass = p.category === 'finance'

  return (
    <article>
      <header className="case-head wrap">
        <Link className="back" to={back.to}>← {back.label}</Link>
        <div className="case-head__tags">
          <span className={`tag ${kindTag[p.kind]}`}>{kindLabel[p.kind]}</span>
          <span className="tag tag--academic">{categoryLabel[p.category]}</span>
        </div>
        <h1>{p.title}</h1>
        <p className="lede">{p.summary}</p>
        <TitleBlock brass={brass} cells={[
          { label: 'My role', value: p.role },
          { label: 'Team', value: p.team },
          { label: 'When', value: p.period },
          { label: 'Type', value: kindLabel[p.kind] },
        ]} />
        {p.headline && <p className="headline-result"><span>Key result</span>{p.headline}</p>}
      </header>
      <div className="case-body wrap">
        <Body />
        <footer className="case-foot">
          <div>
            <h3>Tools and methods</h3>
            <ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            <h3 style={{ marginTop: '1.2rem' }}>Evidence for</h3>
            <ul className="stack">{p.evidence.map((e) => <li key={e}>{capByKey[e]?.name ?? e}</li>)}</ul>
            {p.links && (
              <div className="case-links">
                {p.links.map((l) => <a key={l.url} className="btn" href={l.url} rel="noopener">{l.label}</a>)}
              </div>
            )}
          </div>
          {related.length > 0 && (
            <div>
              <h3>Related work</h3>
              <ul className="related">
                {related.map((r) => <li key={r.slug}><Link to={`/work/${r.slug}`}>{r.title}</Link></li>)}
              </ul>
            </div>
          )}
        </footer>
      </div>
    </article>
  )
}
