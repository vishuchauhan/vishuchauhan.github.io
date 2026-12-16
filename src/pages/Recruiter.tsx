import { Link, useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../components/usePageMeta'
import { capByKey, roles } from '../content/capabilities'
import { projects } from '../content/projects'
import { professional, consulting, leadership, education } from '../content/experience'
import { site } from '../content/site'
import { ResumeCenter } from '../components/ResumeCenter'
import { kindLabel, kindTag, type Project, type RoleKey } from '../content/types'

/** Transparent ranking: relevance set by hand per project (0–3), plus overlap with the
 *  capabilities the role values, weighted by their position in that role's list. */
export function rankFor(roleKey: RoleKey) {
  const role = roles.find((r) => r.key === roleKey)!
  const n = role.wants.length
  return projects
    .map((p) => {
      const fit = p.fit[roleKey] ?? 0
      const matched = role.wants.filter((w) => p.evidence.includes(w))
      const overlap = matched.reduce((s, w) => s + (n - role.wants.indexOf(w)) / n, 0)
      return { p, fit, matched, score: fit * 2 + overlap }
    })
    .filter((x) => x.fit > 0 || x.matched.length > 0)
    .sort((a, b) => b.score - a.score)
}

function Bar({ n }: { n: number }) {
  return (
    <span className="score-bar" aria-label={`Relevance ${n} of 3`}>
      {[1, 2, 3].map((i) => <i key={i} className={i <= n ? 'on' : ''} />)}
    </span>
  )
}

export default function Recruiter() {
  const [params, setParams] = useSearchParams()
  const key = ((params.get('role') as RoleKey) || 'ba') as RoleKey
  const role = roles.find((r) => r.key === key) ?? null
  usePageMeta(role ? `Recruiter Mode: ${role.name}` : 'Recruiter Mode', 'Choose the role you are hiring for and see the most relevant work, experience and evidence first.')

  const ranked = role ? rankFor(role.key) : []
  const allEntries = [...professional, ...consulting, ...leadership, ...education]

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Recruiter Mode</h1>
        <p className="lede">Pick the role you are hiring for. The page reorders my work by relevance and links every capability to the project that demonstrates it. The ranking runs in your browser with rules you can read below.</p>
      </header>

      <div className="recruiter-pick" role="group" aria-label="Role you are hiring for">
        {roles.map((r) => (
          <button key={r.key} className="role-btn" aria-pressed={key === r.key} onClick={() => setParams({ role: r.key })}>{r.name}</button>
        ))}
      </div>

      
      {role && (
        <section aria-live="polite" aria-labelledby="fit-title">
          <h2 id="fit-title" style={{ marginBottom: '.6rem' }}>For a {role.name.toLowerCase()} role</h2>
          <p className="lede" style={{ marginBottom: '1.25rem' }}>{role.pitch}</p>
          <p className="recruiter-cta"><Link className="btn btn--layout" to="/contact">Contact Vishu about this role</Link><a className="btn" href={`mailto:${site.emailSchool}?subject=${encodeURIComponent('Opportunity: ' + role.name)}`}>Email directly</a></p>

          <div className="match">
            <div>
              <h3 style={{ marginBottom: '.8rem' }}>Recommended projects</h3>
              <ul className="parts" role="list">
                {ranked.slice(0, 4).map(({ p, fit, matched }: { p: Project; fit: number; matched: string[] }) => (
                  <li key={p.slug}>
                    <Link className="part" to={`/work/${p.slug}`} style={{ gridTemplateColumns: '1fr' }}>
                      <span className="part__title">{p.title}</span>
                      <span className="part__sum">{p.headline ?? p.summary}</span>
                      <span className="why">Relevance <Bar n={fit} />{matched.length > 0 && <><br />Why it fits: shows {matched.map((m) => capByKey[m].name.toLowerCase()).join(', ')}</>}</span>
                      <span className="part__meta"><span className={`tag ${kindTag[p.kind]}`}>{kindLabel[p.kind]}</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
              {ranked.length > 4 && (
                <details style={{ marginTop: '1rem' }}>
                  <summary>{ranked.length - 4} more related items</summary>
                  <ul>{ranked.slice(4).map(({ p }) => <li key={p.slug}><Link to={`/work/${p.slug}`}>{p.title}</Link></li>)}</ul>
                </details>
              )}
            </div>

            <div>
              <h3 style={{ marginBottom: '.8rem' }}>Capabilities, with evidence</h3>
              <ul className="cap-list">
                {role.wants.map((w) => {
                  const c = capByKey[w]
                  const proof = projects.filter((p) => p.evidence.includes(w)).sort((a, b) => (b.fit[role.key] ?? 0) - (a.fit[role.key] ?? 0)).slice(0, 3)
                  return (
                    <li key={w}>
                      <strong>{c.name}</strong>
                      <p>{c.detail}</p>
                      <span className="proof">{proof.map((p) => <Link key={p.slug} to={`/work/${p.slug}`}>{p.title.split(':')[0]}</Link>)}{w === 'engineering-judgment' && <Link to="/experience#maruti">Maruti Suzuki</Link>}</span>
                    </li>
                  )
                })}
              </ul>
              <h3 style={{ margin: '2rem 0 .8rem' }}>Relevant experience</h3>
              <ul className="cap-list">
                {role.experience.map((id) => {
                  const e = allEntries.find((x) => x.id === id)!
                  return <li key={id}><strong>{e.title}</strong><p>{e.org}, {e.when}</p></li>
                })}
              </ul>
            </div>
          </div>
          <div style={{ marginTop: '3rem' }}><ResumeCenter role={role.key} roleName={role.name} /></div>
        </section>
      )}

      <details className="note" style={{ marginTop: '3rem' }}>
        <summary><strong style={{ display: 'inline' }}>How the ranking works</strong></summary>
        <p style={{ marginTop: '.6rem' }}>Each work item carries a hand-set relevance from 0 to 3 for each role, and a list of the capabilities it is evidence for. Each role lists the capabilities it values most, in order. An item's score is twice its relevance, plus a weighted count of matching capabilities (the first-listed capability counts most). No AI service is called; the rules are in <code>src/pages/Recruiter.tsx</code> and <code>src/content/capabilities.ts</code> in the site's repository.</p>
      </details>
    </div>
  )
}
