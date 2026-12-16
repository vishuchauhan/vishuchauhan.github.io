import { useEffect, useState } from 'react'
import { defaultResume, resumeForRole, resumes, type ResumeKey } from '../content/resumes'
import type { RoleKey } from '../content/types'

/** Four résumé versions behind one selector. With a role, the closest version is
 *  recommended and preselected; otherwise the Business Analyst version is the default. */
export function ResumeCenter({ role, roleName }: { role?: RoleKey | null; roleName?: string }) {
  const recommended: ResumeKey = role ? resumeForRole[role] : defaultResume
  const [sel, setSel] = useState<ResumeKey>(recommended)
  useEffect(() => setSel(recommended), [recommended])
  const cur = resumes.find((r) => r.key === sel)!
  return (
    <section className="resume" id="resume" aria-labelledby="resume-h">
      <h2 id="resume-h" className="resume__h">Résumé</h2>
      <p className="muted resume__lede">
        {role ? <>For {roleName}, the {resumes.find((r) => r.key === recommended)!.name} version fits best. All four are one page.</> : <>Four one-page versions. The Business Analyst version is the default.</>}
      </p>
      <div className="resume__grid">
        <div role="radiogroup" aria-label="Choose a résumé version" className="resume__choices">
          {resumes.map((r) => (
            <label key={r.key} className={`resume__choice${sel === r.key ? ' is-on' : ''}`}>
              <input type="radio" name="resume" value={r.key} checked={sel === r.key} onChange={() => setSel(r.key)} />
              <span>
                <strong>{r.name}</strong>{r.key === recommended && <em className="resume__rec">{role ? 'Recommended' : 'Default'}</em>}
                <span className="resume__tag">{r.tagline}</span>
              </span>
            </label>
          ))}
          <p className="resume__actions">
            <a className="btn btn--layout" href={cur.file} target="_blank" rel="noopener">View {cur.name} résumé</a>
            <a className="btn" href={cur.file} download>Download PDF</a>
          </p>
        </div>
        <a className="resume__preview" href={cur.file} target="_blank" rel="noopener" aria-label={`Open the ${cur.name} résumé as a PDF`}>
          <img src={cur.preview} width={935} height={1210} alt={`First page preview of the ${cur.name} résumé`} loading="lazy" />
        </a>
      </div>
    </section>
  )
}
