const questions = [
  { q: 'Where is the market?', a: 'Which delivery use cases and customer segments can pay for drone delivery today, and which only look attractive in a long-run forecast.' },
  { q: 'Who buys first?', a: 'Customer targeting: the first accounts whose economics and operating conditions make a deployment worth doing.' },
  { q: 'How does it deploy?', a: 'Sequencing sites and operations so the first deployments build evidence for the next ones.' },
  { q: 'Do the unit economics work?', a: 'Operational economics and pricing: what a delivery costs to run, and what a customer will pay for it.' },
  { q: 'Is it commercially viable?', a: 'Where mobile charging changes the cost and range equation, and what has to be true for the business to scale.' },
]

export default function AviLux() {
  return (
    <div className="case case--consulting">
      <section className="memo">
        <div className="memo__row"><span className="memo__k">Client</span><p>AviLux, a drone-delivery startup whose differentiator is mobile charging technology.</p></div>
        <div className="memo__row"><span className="memo__k">Program</span><p>The Strategy Lab of the Gies Disruption Lab at the University of Illinois, where graduate students work on live engagements with emerging-technology companies under the supervision of a senior manager.</p></div>
        <div className="memo__row"><span className="memo__k">My role</span><p>Deployment Strategist, a graduate role focused on how the client's technology reaches its first customers and sites.</p></div>
      </section>

      <div className="prose">
        <h2>The questions a deployment strategy has to answer</h2>
        <p>Drone delivery is a technology where the hard part is rarely the flight. It is choosing where to operate, who pays, and whether the operation pays for itself once charging, staffing, regulation and utilization are counted. The engagement covered business strategy, market opportunity, deployment strategy, commercial viability, pricing, customer targeting and operational economics.</p>
      </div>

      <dl className="qa-grid">
        {questions.map((x) => (
          <div key={x.q}>
            <dt>{x.q}</dt>
            <dd>{x.a}</dd>
          </div>
        ))}
      </dl>

      <div className="prose">
        <h2>Why this engagement fits my background</h2>
        <p>Deployment is an operations problem dressed as a strategy problem. My shop-floor years taught me that a plan which ignores throughput, maintenance and the person running the equipment rarely survives its first month. My finance training adds the other half: a deployment is only a success if its unit economics improve with scale.</p>
      </div>

      <aside className="note">
        <strong>What is not on this page</strong>
        The engagement is with an early-stage company, and its analysis, recommendations, pricing and customer information are the client's. This page describes the questions and my role only.
      </aside>
    </div>
  )
}
