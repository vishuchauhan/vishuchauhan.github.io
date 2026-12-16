import { Link } from 'react-router-dom'
import { usePageMeta } from '../components/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <div className="wrap page-head">
      <h1>This page doesn’t exist</h1>
      <p className="lede">The link may be out of date. The full list of work is on the projects page.</p>
      <p style={{ marginTop: '1.5rem', display: 'flex', gap: '.6rem', flexWrap: 'wrap' }}><Link className="btn btn--layout" to="/projects">See all projects</Link><Link className="btn" to="/">Go to the home page</Link></p>
    </div>
  )
}
