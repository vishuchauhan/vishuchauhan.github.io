import { Link } from 'react-router-dom'
import { usePageMeta } from '../components/usePageMeta'
import { consulting, education, hackathons, leadership, professional, type Entry } from '../content/experience'
import { bySlug } from '../content/projects'

function Timeline({ items }: { items: Entry[] }) {
  return (
    <ol className="timeline">
      {items.map((e) => (
        <li key={e.id} id={e.id}>
          <span className="timeline__when">{e.when}{e.where ? <><br />{e.where}</> : null}</span>
          <div>
            <h3>{e.title}</h3>
            <p className="timeline__org">{e.org}</p>
            {e.points.length > 0 && <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            {e.work && (
              <p className="timeline__work">
                Case studies: {e.work.map((w, i) => <span key={w}>{i > 0 && ', '}<Link to={`/work/${w}`}>{bySlug[w]?.title}</Link></span>)}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function Experience() {
  usePageMeta('Experience', 'Professional experience, consulting roles, education and hackathons of Vishu Chauhan.')
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Experience</h1>
        <p className="lede">Two years running automotive manufacturing operations, a bank analytics internship, client consulting at Illinois, and the leadership roles behind them.</p>
      </header>
      <section className="section" style={{ paddingTop: '1rem' }} aria-labelledby="xp">
        <div className="section__head"><h2 id="xp">Professional experience</h2><p>Operations and analytics roles in industry.</p></div>
        <Timeline items={professional} />
      </section>
      <section className="section section--rule" aria-labelledby="cs">
        <div className="section__head"><h2 id="cs">Consulting and client work</h2><p>Live engagements with real clients, in a team. The case studies describe method and my role, never confidential client material.</p></div>
        <Timeline items={consulting} />
      </section>
      <section className="section section--rule" aria-labelledby="ld">
        <div className="section__head"><h2 id="ld">Leadership</h2></div>
        <Timeline items={leadership} />
      </section>
      <section className="section section--rule" aria-labelledby="ed">
        <div className="section__head"><h2 id="ed">Education</h2></div>
        <Timeline items={education} />
      </section>
      <section className="section section--rule" aria-labelledby="hk">
        <div className="section__head"><h2 id="hk">Hackathons, Fall 2026</h2><p>Four competitions in one semester, three of them with a public repository.</p></div>
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Event</th><th>When</th><th>What I built or did</th></tr></thead>
            <tbody>
              {hackathons.map((h) => (
                <tr key={h.name}>
                  <td>{h.name}</td>
                  <td className="num">{h.when}</td>
                  <td>{h.work ? <Link to={`/work/${h.work}`}>{bySlug[h.work].title.split(':')[0]}</Link> : null}{h.work ? '. ' : ''}{h.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
