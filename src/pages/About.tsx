import { Link } from 'react-router-dom'
import { usePageMeta } from '../components/usePageMeta'

export default function About() {
  usePageMeta('About', 'Vishu Chauhan: mechanical engineer, former automotive manufacturing operations manager, MBA (finance) and MS Business Analytics candidate at the University of Illinois.')
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>An engineer who learned to read a P&amp;L</h1>
      </header>
      <div className="about-grid">
        <div className="prose">
          <p>I trained as a mechanical engineer at Thapar Institute, then spent two years as an Assistant Manager at Maruti Suzuki, India's largest carmaker, running manufacturing operations. On a high-volume line you learn quickly that a defect, a late part or a supplier slip is never just a technical problem. It shows up in throughput, in rework hours, and eventually in someone's cost report. I worked with cross-functional teams of more than a hundred people, and I wanted to understand the financial side of the decisions I saw made on the floor.</p>
          <p>That took me to an MBA in Business Economics (Finance &amp; Analytics) at the University of Delhi, graduating in June 2026. Then came the MS in Business Analytics at the University of Illinois Urbana-Champaign's Gies College of Business, where I expect to graduate in December 2027.</p>
          <p>The thread through all of it is <strong>from the shop floor to the boardroom</strong>: I like problems where engineering reality, money and data meet. At Illinois that has meant a client engagement for a Fortune 500 industrial manufacturer through Illinois Business Consulting and a deployment-strategy role with a drone-delivery startup at the Gies Disruption Lab. It has also meant building tools that link engineering BOMs to purchasing spend, flag supplier drift, and let plants learn from each other's failures without sharing private notes.</p>
          <h2 style={{ fontSize: 'var(--s2)', margin: '2rem 0 .8rem' }}>How I work</h2>
          <ul>
            <li><strong>Start from the decision.</strong> Every analysis on this site names who decides and what they would do differently.</li>
            <li><strong>Let code do the arithmetic.</strong> In my AI tools, language models structure and explain, while deterministic code computes numbers and makes safety calls.</li>
            <li><strong>Report what failed.</strong> Several studies here are negative results. I would rather show a signal disappearing out of sample than sell one that won't survive.</li>
          </ul>
          <p>I am looking for a Summer 2027 internship in management consulting, business analytics, or data and supply-chain analytics. <Link to="/recruiter">Recruiter Mode</Link> shows the work most relevant to each role.</p>
        </div>
        <aside>
          <dl className="facts">
            <div><dt>Now</dt><dd>MS Business Analytics, University of Illinois Urbana-Champaign (expected Dec 2027)</dd></div>
            <div><dt>Before</dt><dd>MBA, Business Economics (Finance &amp; Analytics), University of Delhi, June 2026</dd></div>
            <div><dt>Industry</dt><dd>Assistant Manager, Maruti Suzuki, Jul 2022 – Jul 2024</dd></div>
            <div><dt>Foundation</dt><dd>B.E. Mechanical Engineering, Thapar Institute of Engineering and Technology</dd></div>
            <div><dt>Interested in</dt><dd>Strategy consulting, operations and supply-chain analytics, applied AI for industry</dd></div>
            <div><dt>Toolkit</dt><dd>Python (pandas, NumPy, SciPy, scikit-learn, statsmodels), SQL, Excel modeling, TypeScript and JavaScript, Monte Carlo simulation, LLM application design</dd></div>
          </dl>
          <p style={{ marginTop: '1.5rem' }}><Link className="btn btn--layout" to="/contact">Contact and résumé</Link></p>
        </aside>
      </div>
    </div>
  )
}
