import { useSearchParams } from 'react-router-dom'
import { PartsList } from '../components/PartsList'
import { usePageMeta } from '../components/usePageMeta'
import { consultingSlugs, projects, researchSlugs } from '../content/projects'
import { categoryLabel, type Category } from '../content/types'

const copy = {
  consulting: {
    title: 'Consulting and strategy',
    lede: 'Two live engagements and one independent market-entry case. Client work is described at the level the client would be comfortable with; the method and my role are always explicit.',
  },
  projects: {
    title: 'Selected projects',
    lede: 'Fourteen work items across five areas. Filter by area, or read the labels: consulting engagement, working application, hackathon prototype, course project or independent research.',
  },
  research: {
    title: 'Quantitative research',
    lede: 'Finance and market studies written up like working papers. Each one says plainly what held up and what did not, including backtests that failed out of sample.',
  },
}

const order: Category[] = ['strategy', 'supply', 'analytics', 'ai', 'finance']

export default function WorkIndex({ mode }: { mode: 'consulting' | 'projects' | 'research' }) {
  const c = copy[mode]
  usePageMeta(c.title, c.lede)
  const [params, setParams] = useSearchParams()
  const filter = params.get('area') as Category | null

  let slugs: string[]
  if (mode === 'consulting') slugs = consultingSlugs
  else if (mode === 'research') slugs = researchSlugs
  else {
    const sorted = [...projects].sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category))
    slugs = sorted.filter((p) => !filter || p.category === filter).map((p) => p.slug)
  }

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>{c.title}</h1>
        <p className="lede">{c.lede}</p>
      </header>
      {mode === 'projects' && (
        <div className="filters" role="group" aria-label="Filter by area">
          <button className="chip" aria-pressed={!filter} onClick={() => setParams({})}>All areas</button>
          {order.map((k) => (
            <button key={k} className="chip" aria-pressed={filter === k} onClick={() => setParams({ area: k })}>{categoryLabel[k]}</button>
          ))}
        </div>
      )}
      <PartsList slugs={slugs} />
      {mode === 'research' && (
        <aside className="note note--brass" style={{ marginTop: '2rem' }}>
          <strong>How to read these results</strong>
          Every figure is labelled as in-sample, out-of-sample or simulated. Results I could not trace to a committed file in the repository are left out, even where a README quotes them.
        </aside>
      )}
    </div>
  )
}
