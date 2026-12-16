import { Link } from 'react-router-dom'

const routing = [
  ['Structure a raw shift note', 'On the device only', 'The note may contain names, machine IDs and volumes'],
  ['Explain matched evidence to the operator', 'On the device only', 'Uses the raw note'],
  ['Write a knowledge card for a failure family', 'Cloud', 'Sees only allowlisted fingerprints'],
  ['Shareable summary', 'Prefer the device', 'Falls back only if Nano is unavailable'],
]

const bench = [
  ['Notes completed', '12 / 12', '12 / 12'],
  ['Field accuracy, raw', '0.917', '0.952'],
  ['Field accuracy after code checks', '0.929', '0.952'],
  ['Invented causes, raw → after checks', '3 → 0', '0 → 0'],
  ['Invented fixes, raw → after checks', '0 → 0', '1 → 0'],
  ['Planted secrets leaked', '0 of 8', '0 of 8'],
  ['Median latency', '21.3 s', '0.81 s'],
]

export default function ShiftSense() {
  return (
    <div className="case case--product">
      <div className="prose">
        <h2>The problem</h2>
        <p>Multi-plant manufacturers rediscover the same failures. A press jams at one plant on Tuesday, and its fix is written in a shift note nobody at the next plant will ever read. Those notes are messy and full of names, machine numbers and volumes, which is exactly why plants won't share them.</p>
        <p>ShiftSense lets plants share what they learned without sharing what they wrote: <em>one plant's failure becomes every plant's lesson, and no plant has to share its raw notes.</em></p>

        <h2>How it works</h2>
      </div>

      <ol className="phases" aria-label="ShiftSense pipeline">
        <li><span className="phases__n num">1</span><strong>Structure on the device</strong><span>Gemini Nano, running in Chrome, turns an operator's note into a fixed schema: equipment, symptoms, trigger, cause, fix, downtime band.</span></li>
        <li><span className="phases__n num">2</span><strong>Verify in code</strong><span>Unsupported causes, fixes and safety claims are reset. The model's output is a draft, not a record.</span></li>
        <li><span className="phases__n num">3</span><strong>Fingerprint</strong><span>Every field is mapped to an allowlisted vocabulary and the site is pseudonymized. Anything outside the list is rejected, and the database rules are generated from the same list.</span></li>
        <li><span className="phases__n num">4</span><strong>Find families</strong><span>Code clusters similar fingerprints across plants. The cloud model writes a knowledge card, and every claim must cite a member of the cluster.</span></li>
      </ol>

      <div className="table-wrap">
        <table className="data">
          <caption className="sr-only">Where each AI task is allowed to run</caption>
          <thead><tr><th>Task</th><th>Where it runs</th><th>Why</th></tr></thead>
          <tbody>{routing.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>

      <div className="prose">
        <p>Similarity between two incidents is a transparent weighted score, not an embedding:</p>
      </div>
      <div className="formula">S = 0.35·[same equipment] + 0.30·Jaccard(symptoms) + 0.20·[same known trigger] + 0.15·[same process]</div>
      <div className="prose">
        <p>Families are formed by average-linkage clustering and need at least three members. Every number on a knowledge card, such as share of the top cause or downtime, is computed in code, never by the model.</p>

        <h2>From knowledge to decisions</h2>
        <p>Two workspaces turn failure families into leadership decisions:</p>
        <ul>
          <li><strong>Where should engineering hours go?</strong> Downtime bands are converted to cost per equipment type, then an exact 0–1 knapsack allocates a fixed budget of engineering hours. It is checked against brute force (200 of 200 optimal) and compared with a greedy value-per-hour rule. A seeded Monte Carlo shows how often each family stays the top priority when costs are uncertain. Safety-flagged families sit outside the optimization as obligations.</li>
          <li><strong>Why would a plant share at all?</strong> Sharing costs effort and some risk, and the benefit goes mostly to other plants. A two-player payoff matrix finds the equilibria and the minimum incentive that makes sharing rational. A repeated N-plant simulation compares baseline, privacy, incentive and combined scenarios. You can run this game in the <Link to="/lab/will-plants-share">Decision Lab</Link>.</li>
        </ul>

        <h2>Measured, on synthetic notes</h2>
        <p>I benchmarked on-device and cloud extraction on 12 held-out synthetic shift notes containing planted secrets, prompt injections and safety events. These are real model runs, but one session and one annotator, so treat them as a smoke test, not a validation study.</p>
      </div>

      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Metric</th><th className="n">Gemini Nano (on device)</th><th className="n">Gemini (cloud)</th></tr></thead>
          <tbody>{bench.map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="n">{r[1]}</td><td className="n">{r[2]}</td></tr>)}</tbody>
        </table>
      </div>

      <div className="prose">
        <p>The trade-off is the product decision: on-device extraction is about 26 times slower on a CPU-only laptop, and in exchange raw notes never leave the plant. Code checks removed every invented cause and fix. On the 45-incident demo network, the clustering recovered all 4 planted families with 100% purity, and the deterministic test suite passes 67 of 67.</p>

        <h2>My part</h2>
        <p>Solo build over seven days for the #BuildHybridAI hackathon, submitted as a Chrome web app. I designed the privacy architecture, the vocabulary and fingerprint rules, the economics and game-theory models, and the benchmark. Code and documentation were written with an AI coding assistant under my direction.</p>
      </div>
    </div>
  )
}
