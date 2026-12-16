import { Link } from 'react-router-dom'

export default function AuguryGTM() {
  return (
    <div className="case case--consulting">
      <section className="memo">
        <div className="memo__row"><span className="memo__k">Situation</span><p>Augury, a US predictive-maintenance company, sells sensors and software that warn plants before machines fail. India's auto-component suppliers are growing fast, and the government's Production Linked Incentive (PLI) scheme ties subsidies to production volume.</p></div>
        <div className="memo__row"><span className="memo__k">Complication</span><p>Indian Tier-1 plants are price-sensitive, and a predictive-maintenance pitch usually rests on avoided downtime. That makes the purchase easy to defer.</p></div>
        <div className="memo__row"><span className="memo__k">Question</span><p>Should Augury enter India's Tier-1 automotive supplier market, and if so, with whom, at what price, and in what sequence?</p></div>
      </section>

      <div className="prose">
        <h2>The thesis</h2>
        <p>When subsidies depend on output, unplanned downtime stops being an operations nuisance and becomes a financial risk. Predictive maintenance can then be sold as <em>throughput insurance</em> to the plant manager, quality head and CFO who sign off together. That reframing came from time spent on automotive forging and assembly floors, where a stopped press is counted in lost units, not in repair bills.</p>

        <h2>Does the customer's ROI hold up?</h2>
        <p>Instead of one ROI number, I simulated 10,000 plants. Each draw varies operating hours, baseline downtime, cost per downtime hour and how much downtime the system actually prevents. It also allows for a two-month implementation delay and charges the full first-year cost of hardware, setup and subscription.</p>
      </div>

      <div className="formula">net Year-1 impact = hours saved × cost per hour + PLI loss avoided − $180,000 first-year cost</div>

      <figure className="figure">
        <img src="/img/gtm-roi-distribution.webp" alt="Histogram of simulated Year-1 net financial impact across 10,000 plants. It is bimodal: a large peak near break-even and a second peak around $250,000 to $300,000." loading="lazy" width="1400" height="908" />
        <figcaption>Simulated Year-1 net impact across 10,000 plants (model output from stated assumptions, not observed data). The second hump is the subset of plants where downtime would also have cost PLI incentives.</figcaption>
      </figure>

      <div className="grid-2">
        <div className="prose">
          <h3>What the simulation says</h3>
          <ul>
            <li>Median payback is <strong>10.8 months</strong> and the mean net Year-1 impact is <strong>$68,954</strong>.</li>
            <li>A plant has a <strong>60.5%</strong> chance of positive Year-1 ROI.</li>
            <li>The distribution has two humps, and the second comes from the PLI effect. Among simulated plants that did not receive the PLI benefit, only <strong>48.7%</strong> have positive Year-1 ROI, with a 12.1-month median payback.</li>
          </ul>
          <p>That last point shaped the go-to-market plan: lead with PLI-exposed plants, where the business case does not depend on optimistic efficacy assumptions.</p>
        </div>
        <figure className="figure" style={{ margin: 0 }}>
          <img src="/img/gtm-tornado.webp" alt="Tornado chart of each input's correlation with net ROI. PLI exposure dominates, followed by baseline downtime, efficacy, operating hours and hourly cost." loading="lazy" width="1400" height="627" />
          <figcaption>Which assumptions move the answer: correlation of each simulated input with net ROI.</figcaption>
        </figure>
      </div>

      <div className="prose">
        <h2>Can Augury make money doing it?</h2>
        <p>The Excel model builds revenue from plants won each year: a cumulative share of 400 target plants, $120k of hardware and setup per new plant, and $60k of annual subscription per installed plant. Unit economics are run under three scenarios.</p>
      </div>

      <div className="table-wrap">
        <table className="data">
          <caption className="sr-only">Unit economics by scenario</caption>
          <thead><tr><th>Scenario</th><th className="n">CAC</th><th className="n">ARR per plant</th><th className="n">LTV</th><th className="n">LTV : CAC</th><th className="n">CAC payback</th></tr></thead>
          <tbody>
            <tr><td>Conservative</td><td className="n">$55k</td><td className="n">$51k</td><td className="n">$216,750</td><td className="n">3.9×</td><td className="n">15.2 mo</td></tr>
            <tr className="is-key"><td>Base</td><td className="n">$45k</td><td className="n">$60k</td><td className="n">$255,000</td><td className="n">5.7×</td><td className="n">10.6 mo</td></tr>
            <tr><td>Aggressive</td><td className="n">$38k</td><td className="n">$60k</td><td className="n">$255,000</td><td className="n">6.7×</td><td className="n">8.9 mo</td></tr>
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ fontSize: '.85rem' }}>LTV = ARR × (1 − 15% subscription COGS) × 5-year life. Base case revenue: $1.08M, $2.52M and $5.40M over three years, from 6, 18 and 42 installed plants.</p>

      <div className="grid-2 case__split">
        <figure className="figure" style={{ margin: 0 }}>
          <img src="/img/gtm-game.webp" alt="Two-by-two payoff matrix. The incumbent chooses price war or feature bundle; Augury chooses match or differentiate. The highlighted equilibrium is feature bundle and differentiate." loading="lazy" width="1400" height="750" />
          <figcaption>Competitive response as a 2×2 game. Payoffs are illustrative rankings, not estimates. Differentiating is Augury's dominant strategy whatever the incumbent does.</figcaption>
        </figure>
        <div className="prose">
          <h3>Recommendation</h3>
          <ul>
            <li>Enter through direct sales to brownfield forging and CNC plants in Maharashtra and Tamil Nadu, where PLI exposure and downtime cost are highest.</li>
            <li>Use outcome-based or subsidized pilots to remove the first-year risk the simulation exposes.</li>
            <li>Hold the $60k subscription price rather than matching local competitors. The payoff matrix shows why a price war leaves both sides worse off.</li>
            <li>Run a 120-day pilot roadmap with explicit go / no-go criteria before scaling.</li>
          </ul>
        </div>
      </div>

      <div className="prose">
        <h2>What I would fix in my own deck</h2>
        <p>Re-checking the work for this portfolio, I found three errors in the original slide deck. This page uses the corrected figures.</p>
        <ul>
          <li>The deck quoted a 73% probability of positive ROI. The model actually gives 60.5%.</li>
          <li>The NPV appendix double-counted the hardware cost.</li>
          <li>A market-sizing chart used a different base year from the text.</li>
        </ul>
        <p>You can try the simulation yourself, including switching the PLI effect off, in the <Link to="/lab/market-entry">Decision Lab</Link>.</p>
      </div>

      <aside className="note">
        <strong>Independent case study</strong>
        This is self-directed work using public information. It is not affiliated with, commissioned by or reviewed by Augury. Market and cost inputs are stated assumptions.
      </aside>
    </div>
  )
}
