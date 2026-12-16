/* Public, NDA-safe description approved by Vishu on 2026-12-16.
   No client name, vehicle, code, relationship, finding, number, method detail or deliverable appears here.
   Both visuals are original and drawn from invented data. */

const steps = ['Profile the data', 'Measure associations', 'Map the network', 'Order over time', 'Validate across periods', 'Decision support']

/* Invented example: six made-up faults, link weights are arbitrary. */
const nodes: Record<string, [number, number]> = { A: [130, 120], B: [270, 70], C: [260, 220], D: [450, 110], E: [520, 240], F: [80, 290] }
const edges: [string, string, number][] = [['A', 'B', 7], ['A', 'C', 5], ['B', 'C', 4], ['D', 'E', 6], ['C', 'D', 1.5]]

function SyntheticNetwork() {
  return (
    <svg viewBox="0 0 640 360" role="img" aria-labelledby="synnet-t synnet-d" style={{ width: '100%', height: 'auto', display: 'block', background: '#fff', border: '1px solid var(--rule)' }}>
      <title id="synnet-t">Synthetic example of a fault association network</title>
      <desc id="synnet-d">Invented data. Faults A, B and C form a tightly linked cluster, D and E are linked to each other and weakly to C, and F has no links: an isolated observation.</desc>
      <text x="16" y="28" fontSize="15" fill="#59626d" fontFamily="inherit">Synthetic data, for illustration only</text>
      {edges.map(([a, b, w]) => <line key={a + b} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#59626d" strokeWidth={w} strokeLinecap="round" opacity={0.75} />)}
      {Object.entries(nodes).map(([k, [x, y]]) => (
        <g key={k}>
          <circle cx={x} cy={y} r="34" fill={k === 'F' ? '#f2f3ef' : '#2340c4'} stroke={k === 'F' ? '#59626d' : '#f2f3ef'} strokeWidth="2" strokeDasharray={k === 'F' ? '4 3' : undefined} />
          <text x={x} y={y + 6} fontSize="13" fontWeight="700" textAnchor="middle" fill={k === 'F' ? '#1a1d21' : '#fff'} fontFamily="inherit">{'Fault ' + k}</text>
        </g>
      ))}
      <text x="200" y="330" fontSize="14" fill="#1a1d21" fontFamily="inherit">Recurring cluster: Faults A, B, C</text>
      <text x="430" y="320" fontSize="14" fill="#1a1d21" fontFamily="inherit">Linked pair: Faults D, E</text>
      <text x="40" y="340" fontSize="14" fill="#1a1d21" fontFamily="inherit">Isolated: Fault F</text>
    </svg>
  )
}

export default function AutomotivePM() {
  return (
    <div className="case">
      <div className="prose">
        <h2>Business context</h2>
        <p>Repair shops and vehicle makers hold years of diagnostic records: which fault codes appeared on which vehicle, and when. If those records show which faults tend to recur or appear together, a maintenance team could act before a breakdown rather than after it. This practicum asked whether historical diagnostic information is reliable and rich enough to support that kind of proactive maintenance decision.</p>

        <h2>The analytical challenge</h2>
        <p>Most fault observations are isolated: a code appears once and never again. The useful signal lies in the minority that recur on the same vehicle, travel together, or follow one another over time. The challenge was to separate those recurring patterns from noise, using real operational data that was never collected for analysis. There were no confirmed repair outcomes to learn from, so the team had to define carefully what would count as evidence of a real recurring problem.</p>

        <h2>My contribution</h2>
        <ul>
          <li>Led the student team and helped turn an open-ended client brief into focused analytical workstreams.</li>
          <li>Profiled the sample data before any modeling, checking whether vehicles could be followed across visits and which fields could be trusted, and raised data-quality questions directly with the client’s data contact.</li>
          <li>Proposed a practical proxy for “a real recurring problem” where no repair labels existed.</li>
          <li>Built the association and network analysis of fault codes that appear together.</li>
          <li>Built the temporal analysis of what follows what across visits.</li>
          <li>Ran the cross-period checks of whether patterns hold in separate data periods.</li>
        </ul>
        <p>Teammates led other workstreams, including survival analysis of time to failure. They are not named, and their work is not described here.</p>

        <h2>Analytical approach</h2>
        <p>The methods are standard techniques, described in general terms:</p>
        <ol>
          <li><strong>Exploratory data analysis.</strong> Check coverage, identifiers, timestamps and field reliability before trusting any pattern.</li>
          <li><strong>Statistical association.</strong> Measure how often two observations appear together compared with chance, rather than counting raw co-occurrence, which favors common codes.</li>
          <li><strong>Network analysis.</strong> Represent strong associations as a network, so clusters of related observations become visible.</li>
          <li><strong>Temporal progression.</strong> Order each vehicle’s history and ask what tends to follow what, and after how long.</li>
          <li><strong>Cross-period validation.</strong> Keep only patterns that hold in separate periods of data, so one period’s quirks are not mistaken for a rule.</li>
        </ol>
      </div>

      <figure className="figure figure--wide" style={{ margin: '1rem 0 2rem' }}>
        <ol className="phases phases--6" aria-label="Illustrative analytical workflow">
          {steps.map((name, i) => (
            <li key={name}><span className="phases__n" aria-hidden="true">{i + 1}</span><strong>{name}</strong></li>
          ))}
        </ol>
        <figcaption>Illustrative workflow. A general description of the approach, not the client’s method.</figcaption>
      </figure>

      <div className="grid-2">
        <div className="prose">

          <h2>Business relevance</h2>
          <p>If validated with repair-outcome data, these capabilities could help a service network prioritize inspections, decide which recurring faults deserve engineering attention, and plan parts and technician time around likely follow-on issues. These are potential uses. They are not outcomes the client has adopted or measured.</p>
        </div>
        <figure className="figure" style={{ margin: '0 0 2rem' }}>
          <p className="synthetic-tag">Synthetic example</p>
          <SyntheticNetwork />
          <figcaption>Synthetic example. Invented data that shows how an association network reads. It is unrelated to any client data or finding.</figcaption>
        </figure>
      </div>

      <div className="prose">
        <h2>Limitations</h2>
        <ul>
          <li>Associations between diagnostic observations do not show what causes what.</li>
          <li>Without confirmed repair records, recurrence is a proxy for a real fault, not proof of one.</li>
          <li>This was feasibility research on a sample of data, not a production-ready prediction system.</li>
          <li>Results from one data scope may not generalize to other vehicles, shops or tools.</li>
        </ul>

        <h2>Confidentiality</h2>
        <p>This work was carried out under a non-disclosure agreement. Client-specific data, vehicles, codes, relationships, findings, methods developed for the client and all deliverables are intentionally withheld. The diagrams on this page are original illustrations built from synthetic data, and they are unrelated to the client’s data or findings.</p>
      </div>
    </div>
  )
}
