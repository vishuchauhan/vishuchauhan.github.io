export default function CampusAtlas() {
  return (
    <div className="case case--product">
      <div className="prose">
        <h2>The brief</h2>
        <p>The MSBA website project gave every student the same dataset: 35,442 recorded home sales in 18 college towns near 11 universities, collected in March 2026 by the University of Illinois–Deloitte Foundation Center for Business Emerging Technologies. The task was to answer ten set questions about price, time on market, property tax and distance to campus, and publish the answers as a website.</p>
        <p>I built it as a research tool for one decision: <em>where does a housing budget go furthest near a given campus?</em></p>
      </div>

      <figure className="shot">
        <img src="/img/campusatlas-hero.webp" alt="CampusAtlas home page: the headline 'Where you study shapes where you live', a median in-scope price of $410,000, and a map of campus areas." loading="lazy" width="1440" height="900" />
        <figcaption>The live site's opening view. Every figure is computed in the browser from the raw CSV at load time.</figcaption>
      </figure>

      <div className="grid-2">
        <div className="prose">
          <h2>Decisions about the data come first</h2>
          <p>The site has a written data contract, and the analysis follows it:</p>
          <ul>
            <li>Sales under $10,000 or over $5 million are out of scope; that removes 71 records.</li>
            <li>Price per square foot is used only for homes between 300 and 20,000 sq ft.</li>
            <li>Days on market runs from listing to contract.</li>
            <li>A missing value is never counted as zero, and ties are reported in full.</li>
          </ul>
          <p>Those rules matter. One $81.5 million record in Athens, Georgia pushes the mean price 32.8% above the median, which is why the site leads with medians.</p>
          <h2>What the data says</h2>
          <ul>
            <li>Davis, CA has the highest median price at $889,000.</li>
            <li>From 2024 to 2025, Illinois had the largest median increase (+7.55%), while UNC Chapel Hill (−4.63%) and UC Davis (−1.67%) fell.</li>
            <li>Homes near Illinois, Michigan, Virginia and Wisconsin go under contract fastest, at a 7-day median.</li>
          </ul>
        </div>
        <figure className="shot shot--phone" style={{ margin: '0 auto' }}>
          <img src="/img/campusatlas-phone.webp" alt="CampusAtlas on a phone-width screen." loading="lazy" width="390" height="844" />
          <figcaption>The same site at 390 px.</figcaption>
        </figure>
      </div>

      <figure className="shot">
        <img src="/img/campusatlas-studio.webp" alt="Decision Studio view: a budget unlock curve for Illinois showing how many matching sales fall at or below each budget, and a comparison of match rates across campuses." loading="lazy" width="1440" height="900" />
        <figcaption>The Decision Studio. For Illinois, a $350K budget with 3+ beds within 5 miles matches 2,282 of 3,017 comparable sales, and the curve shows that another $50K would add 282 more.</figcaption>
      </figure>

      <div className="prose">
        <h2>Proving the numbers</h2>
        <p>A browser calculation is easy to get subtly wrong, so I had the ten answers re-implemented independently in pandas. An automated comparison checks every browser figure against it: <strong>1,335 of 1,335 checks match</strong>. Browser tests covered layout, filters and phone widths, with 93 passing checks and two browsers not tested.</p>

        <h2>How it was built</h2>
        <p>This is a solo course project, built with an AI coding agent (Claude) working in the repository under my direction. The agent log records my prompts and the agent's mistakes I caught: a CSS rule hiding content, a horizontal overflow, a map-tile key problem, and a test that could never fail. Directing and checking an agent is a skill I wanted on display, not hidden.</p>
      </div>
    </div>
  )
}
