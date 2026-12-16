import { usePageMeta } from '../components/usePageMeta'
import { site } from '../content/site'

export default function Contact() {
  usePageMeta('Contact and résumé', 'How to reach Vishu Chauhan.')
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Contact and résumé</h1>
        <p className="lede">I am recruiting for Summer 2027 internships in consulting, business analytics and data or supply-chain analytics. Email is the fastest way to reach me.</p>
      </header>
      <ul className="contact-list">
        <li><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></li>
        <li><span>LinkedIn</span><a href={site.linkedin} rel="noopener">linkedin.com/in/vishu-chauhan</a></li>
        <li><span>GitHub</span><a href={site.github} rel="noopener">github.com/vishuchauhan</a></li>
        <li><span>Based in</span>Champaign, Illinois</li>
      </ul>
      <p className="muted" style={{ maxWidth: '40rem' }}>I keep role-specific versions of my résumé for consulting, analytics and finance roles. Email me with the role you are hiring for and I will send the right one.</p>
    </div>
  )
}
