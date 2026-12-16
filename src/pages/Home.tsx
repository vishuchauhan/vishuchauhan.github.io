import { Link } from 'react-router-dom'
import { usePageMeta } from '../components/usePageMeta'
import { TitleBlock } from '../components/TitleBlock'
import { roles } from '../content/capabilities'
import { bySlug, projectCountWord } from '../content/projects'
import { categoryLabel } from '../content/types'
import { featured, visuals } from '../content/visuals'

const route = [
  { where: 'Thapar Institute', what: 'Mechanical engineering', note: 'How parts are designed, made and fail.' },
  { where: 'Maruti Suzuki', what: 'Assistant Manager, automotive operations', note: 'Two years leading 100+ people on a high-volume shop floor.' },
  { where: 'University of Delhi', what: 'MBA, finance', note: 'What those failures cost, and who pays.' },
  { where: 'Illinois', what: 'MS Business Analytics', note: 'Models, data and AI built for decisions.' },
  { where: 'Now', what: 'Consulting and applied AI', note: 'Client strategy work and working prototypes.' },
]

export default function Home() {
  usePageMeta('Vishu Chauhan', 'Vishu Chauhan: mechanical engineer, MBA (finance) and MS Business Analytics candidate at Illinois. Consulting case studies, supply-chain and AI tools, and quantitative research.')
  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero__grid">
          <div className="hero__head">
            <h1 id="hero-title" className="hero__title">
              <span>From the shop floor</span>
              <span>to the boardroom.</span>
            </h1>
          </div>
          <figure className="portrait">
            <img
              src="/img/vishu-portrait-880.webp"
              srcSet="/img/vishu-portrait-560.webp 560w, /img/vishu-portrait-880.webp 880w, /img/vishu-portrait-1145.webp 1145w"
              sizes="(min-width: 860px) 34vw, 86vw"
              width={880} height={1056}
              alt="Vishu Chauhan, in a navy suit and tie, in a studio portrait"
              fetchPriority="high"
            />
            <figcaption>
              <span>Mechanical engineer. MBA. MS Business Analytics.</span>
            </figcaption>
          </figure>
          <div className="hero__body">
            <p className="hero__lede">
              I started running automotive manufacturing operations, where a late part or a bad batch turns into cost by the end of the shift. Now I combine engineering judgment, finance and analytics to help leaders decide what to do next, and I build the tools that make those decisions repeatable.
            </p>
            <div className="hero__actions">
              <Link className="btn btn--layout" to="/consulting">Read the consulting work</Link>
              <Link className="btn" to="/recruiter">See work for your role</Link>
              <Link className="btn" to="/contact">Résumé</Link>
            </div>
          </div>
        </div>

        <TitleBlock cols={4} cells={[
          { label: 'Now', value: 'MS Business Analytics, University of Illinois Urbana-Champaign. Expected Dec 2027' },
          { label: 'Degrees', value: 'MBA, University of Delhi (2026). B.E. Mechanical Engineering, Thapar (2022)' },
          { label: 'Industry', value: 'Assistant Manager, Maruti Suzuki, Jul 2022 – Jul 2024. 100+ people' },
          { label: 'Seeking', value: 'Summer 2027 internships in consulting, business and data analytics, supply chain' },
        ]} />

        <ol className="route" aria-label="Career route">
          {route.map((r, i) => (
            <li key={r.what} className="route__stop" style={{ ['--i' as string]: i }}>
              <span className="route__dot" aria-hidden="true" />
              <span className="route__where">{r.where}</span>
              <strong className="route__what">{r.what}</strong>
              <span className="route__note">{r.note}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap evidence" aria-label="Professional record">
        <p className="evidence__label">Professional record <span>from my résumé, not simulations</span></p>
        <dl className="evidence__grid">
          <div><dt>80%</dt><dd>reduction in rejection costs from process improvements, Maruti Suzuki</dd></div>
          <div><dt>100+</dt><dd>employees managed day to day on an automotive manufacturing floor</dd></div>
          <div><dt>1,000+</dt><dd>clients segmented into three profitability groups, HDFC Bank internship</dd></div>
        </dl>
      </section>

      <section className="section wrap" aria-labelledby="sel-title">
        <div className="section__head">
          <h2 id="sel-title">Featured work</h2>
          <p>Four projects, each with the evidence it produced. Results are labelled by what they are: simulated, synthetic benchmark, out-of-sample or independently verified on public data.</p>
        </div>
        <ul className="feat" role="list">
          {featured.map((f) => {
            const p = bySlug[f.slug]; const v = visuals[f.slug]
            return (
              <li key={f.slug}>
                <Link className="feat__card" to={`/work/${f.slug}`}>
                  <img className="feat__img" src={v.src} width={v.w} height={v.h} alt={v.alt} loading="lazy" />
                  <span className="feat__body">
                    <span className="feat__cat">{categoryLabel[p.category]}</span>
                    <span className="feat__title">{p.title}</span>
                    <span className="feat__problem">{f.problem}</span>
                    <span className="feat__result"><b>{f.resultKind}</b> {f.result}</span>
                    <span className="feat__go">Read the case study</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <p className="more-link"><Link to="/consulting">Consulting engagements</Link> · <Link to="/projects">All {projectCountWord} work items</Link> · <Link to="/research">Quantitative research</Link></p>
      </section>

      <section className="section section--rule wrap home-split">
        <div>
          <h2>Hiring for a specific role?</h2>
          <p className="muted">Pick the role and the site reorders itself: the most relevant work first, and each capability linked to the project that proves it.</p>
        </div>
        <ul className="role-grid">
          {roles.map((r) => (
            <li key={r.key}><Link to={`/recruiter?role=${r.key}`}>{r.name}</Link></li>
          ))}
        </ul>
      </section>

      <section className="section section--rule wrap home-split">
        <div>
          <h2>Decision Lab</h2>
          <p className="muted">The methods from my projects, running in your browser. Change a supplier’s lead time and watch the reorder decision flip, or test whether plants will share failure data.</p>
          <p><Link className="btn" to="/lab">Open the Decision Lab</Link></p>
        </div>
        <dl className="lab-teaser">
          <div><dt>Supplier slipped?</dt><dd>Safety stock, reorder point and the stay-or-switch cost, from Reorder Autopilot.</dd></div>
          <div><dt>Will plants share?</dt><dd>The cooperation game and minimum incentive, from ShiftSense.</dd></div>
          <div><dt>Is entry worth it?</dt><dd>The plant-ROI Monte Carlo behind the India market-entry case.</dd></div>
          <div><dt>Options payoff</dt><dd>Black–Scholes prices and payoffs for four strategies.</dd></div>
        </dl>
      </section>
    </>
  )
}
