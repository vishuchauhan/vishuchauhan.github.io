import { useSearchParams } from 'react-router-dom'
import { PartsList } from '../components/PartsList'
import { usePageMeta } from '../components/usePageMeta'
import { areaCountWord, consultingSlugs, projectCountTitle, projects, researchSlugs } from '../content/projects'
import { categoryLabel, type Category } from '../content/types'
import { Link } from 'react-router-dom'
import { ibcPhases, aviluxQuestions } from '../content/methods'
import { researchPreviews, visuals } from '../content/visuals'
import { bySlug } from '../content/projects'

const copy = {
  consulting: {
    title: 'Consulting and strategy',
    lede: 'Two client engagements and one independent market-entry case. Client work is published at the scope each client has cleared: the problem, the method and my role. Client data, scores and recommendations stay confidential.',
  },
  projects: {
    title: 'Selected projects',
    lede: `${projectCountTitle} work items across ${areaCountWord} areas. Filter by area, or read the labels: consulting engagement, working application, hackathon prototype, course project or independent research.`,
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
      {mode === 'consulting' && <ConsultingFeature />}
      {mode === 'research' && <ResearchFeature />}
      {mode === 'projects' && <PartsList slugs={slugs} />}
      {mode === 'research' && <><h2 className="sub-h">All research</h2><PartsList slugs={slugs} /></>}
      {mode === 'research' && (
        <aside className="note note--brass" style={{ marginTop: '2rem' }}>
          <strong>How to read these results</strong>
          Every figure is labelled as in-sample, out-of-sample or simulated. Results I could not trace to a committed file in the repository are left out, even where a README quotes them.
        </aside>
      )}
    </div>
  )
}

function ConsultingFeature() {
  const gtm = visuals['augury-india-gtm']
  return (
    <div className="eng">
      <article className="eng__row">
        <div className="eng__text">
          <p className="eng__kind">Client engagement · Illinois Business Consulting · Fall 2026</p>
          <h2><Link to="/work/ibc-industrial-manufacturer">Growth applications for a Fortune 500 industrial manufacturer</Link></h2>
          <p>A 12-week engagement to find and prioritize new commercial applications for a proprietary technology that is proven in its core market.</p>
          <p className="eng__mine"><b>My contribution</b> Opportunity assessment, industry research, expert-interview design, and the engineering judgment on what can survive in service. Recommendations were the team’s.</p>
          <Link className="btn" to="/work/ibc-industrial-manufacturer">Read the case study</Link>
        </div>
        <ol className="eng__diagram" aria-label="Engagement approach">
          {ibcPhases.map((x, i) => (<li key={x.name}><span className="num">{i + 1}</span><b>{x.name}</b><span>{x.did}</span></li>))}
        </ol>
      </article>
      <article className="eng__row">
        <div className="eng__text">
          <p className="eng__kind">Client engagement · Gies Disruption Lab · Fall 2026</p>
          <h2><Link to="/work/avilux-drone-delivery">AviLux: deployment strategy for mobile-charging drone delivery</Link></h2>
          <p>Deployment Strategist on the Strategy Lab team advising a drone-delivery startup on where its technology can reach customers and pay for itself.</p>
          <p className="eng__mine"><b>My contribution</b> Emerging-technology research, drone deployment strategy, commercial viability and business economics, and the evaluation frameworks behind the team’s briefs.</p>
          <Link className="btn" to="/work/avilux-drone-delivery">Read the case study</Link>
        </div>
        <ul className="eng__diagram eng__diagram--q" aria-label="Questions a deployment strategy must answer">
          {aviluxQuestions.map((q) => <li key={q}>{q}</li>)}
        </ul>
      </article>
      <article className="eng__row">
        <div className="eng__text">
          <p className="eng__kind">Independent market-entry case · simulated results</p>
          <h2><Link to="/work/augury-india-gtm">{bySlug['augury-india-gtm'].title}</Link></h2>
          <p>{bySlug['augury-india-gtm'].summary}</p>
          <p className="eng__mine"><b>Headline</b> {bySlug['augury-india-gtm'].headline}</p>
          <Link className="btn" to="/work/augury-india-gtm">Read the case study</Link>
        </div>
        <img className="eng__img" src={gtm.src} width={gtm.w} height={gtm.h} alt={gtm.alt} loading="lazy" />
      </article>
    </div>
  )
}

function ResearchFeature() {
  return (
    <ul className="rp" role="list">
      {researchPreviews.map((r) => {
        const v = visuals[r.slug]
        return (
          <li key={r.slug} className="rp__item">
            {v && <img src={v.src} width={v.w} height={v.h} alt={v.alt} loading="lazy" />}
            <div>
              <h2><Link to={`/work/${r.slug}`}>{bySlug[r.slug].title}</Link></h2>
              <dl>
                <div><dt>Question</dt><dd>{r.question}</dd></div>
                <div><dt>Method</dt><dd>{r.method}</dd></div>
                <div><dt>Finding</dt><dd>{r.finding}</dd></div>
                <div><dt>Limits</dt><dd>{r.limit}</dd></div>
              </dl>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
