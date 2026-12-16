import { Link } from 'react-router-dom'
import { usePageMeta } from '../components/usePageMeta'
import { education, experience, hackathons, type Entry } from '../content/experience'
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
        <p className="lede">Consulting and strategy roles at Illinois, two years in automotive operations before that, and the degrees in between.</p>
      </header>
      <section className="section" style={{ paddingTop: '1rem' }} aria-labelledby="xp">
        <h2 id="xp" className="sr-only">Professional and consulting experience</h2>
        <Timeline items={experience} />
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
