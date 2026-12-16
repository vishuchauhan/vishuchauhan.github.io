import { Link } from 'react-router-dom'
import { bySlug } from '../content/projects'
import { categoryLabel, kindLabel, kindTag } from '../content/types'

/** The work index, styled like a parts list: category, title, what it is, status. */
export function PartsList({ slugs, note }: { slugs: string[]; note?: (slug: string) => React.ReactNode }) {
  return (
    <ul className="parts" role="list">
      {slugs.map((s) => {
        const p = bySlug[s]
        if (!p) return null
        return (
          <li key={s}>
            <Link className="part" to={`/work/${p.slug}`}>
              <span className="part__cat">{categoryLabel[p.category]}</span>
              <span className="part__title">{p.title}</span>
              <span className="part__sum">{note ? note(s) : p.summary}</span>
              <span className="part__meta">
                <span className={`tag ${kindTag[p.kind]}`}>{kindLabel[p.kind]}</span>
                <span className="part__period muted num">{p.period}</span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
