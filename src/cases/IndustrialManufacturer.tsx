/* Public-safe case study. The client is a Fortune 500 industrial manufacturer and is not named.
   The client owns all IBC deliverables and the final presentation is confidential, so this page
   describes problem, method and my role only: no applications, scores, counts, products,
   market figures or target companies. */

const phases = [
  { name: 'Landscape mapping', did: 'Scan target industries for recurring technical problems the client’s proprietary technology could address.' },
  { name: 'Opportunity assessment', did: 'Build a weighted scoring framework with the client and use it to compare every candidate application.' },
  { name: 'Opportunity deep-dive', did: 'Market research, expert interviews and a competitive and feasibility check on the shortlist.' },
  { name: 'Strategic roadmap', did: 'Compare validated opportunities, define priorities and set go / no-go gates for the next stage.' },
]

export default function IndustrialManufacturer() {
  return (
    <div className="case case--consulting">
      <section className="memo">
        <div className="memo__row"><span className="memo__k">Situation</span><p>A Fortune 500 industrial manufacturer has a proprietary technology that is proven in its core market.</p></div>
        <div className="memo__row"><span className="memo__k">Complication</span><p>Growth requires new commercial applications. Each must solve a real customer problem, be technically feasible with the company’s current process, and scale to repeat demand instead of one-off custom work.</p></div>
        <div className="memo__row"><span className="memo__k">Question</span><p>Which new applications should the company pursue first, and what has to be proven before it commits capital?</p></div>
      </section>

      <div className="prose">
        <h2>The engagement</h2>
        <p>Illinois Business Consulting is a fee-based, student-run consulting firm at the Gies College of Business. Our team ran a 12-week engagement in Fall 2026 with weekly client meetings, a midpoint review and a final presentation to the client.</p>
      </div>

      <ol className="phases" aria-label="Engagement approach">
        {phases.map((p, i) => (
          <li key={p.name}>
            <span className="phases__n num">{i + 1}</span>
            <strong>{p.name}</strong>
            <span>{p.did}</span>
          </li>
        ))}
      </ol>

      <div className="prose">
        <h2>Methodology</h2>
        <p>We searched broadly across industries, focusing on end applications rather than distribution channels, and judged each candidate against a weighted multi-criteria framework agreed with the client. The framework covered technical fit, market attractiveness, feasibility, competitive intensity and strategic alignment. Weighting feasibility and fit with existing capability favored opportunities the client could serve without new chemistry or equipment.</p>

        <h2>What I did</h2>
        <ul>
          <li><strong>Opportunity assessment.</strong> I contributed to the scoring framework and applied it to candidate applications, separating what is technically possible from what is commercially worth doing.</li>
          <li><strong>Industry research.</strong> I owned the landscape scan of assigned industries: for each, I looked for recurring vibration, sealing, corrosion, wear and assembly problems and turned them into candidate applications.</li>
          <li><strong>Primary research design.</strong> I developed the expert personas for interviews: whose judgment we needed, and what each conversation had to confirm or rule out.</li>
          <li><strong>Engineering judgment.</strong> My mechanical-engineering background helped me judge where an industrial technology can and cannot survive in service, and what qualification an OEM would demand.</li>
        </ul>
        <p>The recommendations were the team’s. The framework, scores and roadmap were built collectively and reviewed with the client.</p>

        <h2>What the method produces</h2>
        <p>A ranked set of priority applications, each with its customer problem, the incumbent fix it would replace, the market logic and an explicit go / no-go gate naming the tests and partner commitments needed before investment. The transferable lesson: in industrial markets, qualification and approvals gate adoption more than the technology does, so plan for them from day one.</p>
      </div>

      <aside className="note">
        <strong>What is not on this page</strong>
        The client owns all IBC deliverables, and the final presentation is confidential. The client’s name, the specific applications, scores, counts, market figures and target companies are left out on purpose.
      </aside>
    </div>
  )
}
