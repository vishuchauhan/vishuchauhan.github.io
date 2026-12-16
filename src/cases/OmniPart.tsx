const bench = [
  { co: 'A: development set (thresholds tuned here)', name: [1.0, 0.895, 0.944, 0], beh: [0.452, 0.368, 0.406, 17], recon: [1.0, 1.0, 1.0, 0] },
  { co: 'B: blind company, settings frozen', name: [0.962, 0.658, 0.781, 1], beh: [0.519, 0.368, 0.431, 13], recon: [1.0, 0.974, 0.987, 0] },
  { co: 'C: procedurally generated, unfamiliar', name: [1.0, 0.729, 0.843, 0], beh: [1.0, 0.021, 0.041, 0], recon: [1.0, 0.75, 0.857, 0] },
]

const f = (x: number) => x.toFixed(3)

export default function OmniPart() {
  return (
    <div className="case case--product">
      <div className="prose">
        <h2>The disconnected thread</h2>
        <p>In a manufacturer, engineering's bill of materials says what <em>should</em> be built, and procurement's spend cube says what was <em>bought</em>. They rarely share a part identity. A motor is "ASSEMBLY-204, brushless DC 24V" in one system and "MTR-X72, DRV UNIT SER-B KIT" in the other. Until someone links them, purchased spend cannot be attributed to product cost. Over-consumption, engineering changes that never reached purchasing, and near-duplicate parts all stay invisible.</p>
        <p>I worked in automotive quality at Maruti Suzuki, where this gap shows up as rework and surprise cost. We built RECON in 36 hours for the Kearney PERLab hackathon's BOM cost-linkage track.</p>
      </div>

      <figure className="shot">
        <img src="/img/omnipart-overview.webp" alt="OmniPart RECON overview screen for a fictional company. Cards show 12-month spend in scope of $4.12M, proposed linkage coverage of 99.0%, spend newly attributed to BOMs as a range, and a Spend Integrity Gap of $77.9K to $103.6K. Below are link status counts and open items by department." loading="lazy" width="1440" height="900" />
        <figcaption>The overview of the working app, on a fictional company. Every dollar figure is a range, and nothing counts as a saving until an owner signs it off. Screenshot of the offline build in the public repository.</figcaption>
      </figure>

      <div className="prose">
        <h2>Two signals instead of one</h2>
        <p>Most matching tools read what parts are called. RECON also checks where parts actually go. If a SKU's purchases rise and fall with the production that a BOM part implies, that is evidence of a link even when the names share no words.</p>
      </div>

      <div className="grid-2">
        <div className="prose">
          <h3>Name signal</h3>
          <p>Abbreviations are expanded, then names are compared with character n-gram TF-IDF (75%) and overlap of spec numbers such as voltages and sizes (25%).</p>
          <h3>Behavior signal</h3>
          <p>Expected demand for each part is the BOM quantity matrix times monthly production. Purchases and expected demand are compared on rolling three-month totals, on both levels and month-to-month changes. A volume check then penalizes a SKU that buys far more or less than the part needs.</p>
        </div>
        <div>
          <div className="formula">expected demand E = B · Q</div>
          <div className="formula">shape = max(0, ½·corr(levels) + ½·corr(changes))</div>
          <div className="formula">behavior = shape² × volume penalty(purchased ÷ expected)</div>
        </div>
      </div>

      <figure className="shot">
        <img src="/img/omnipart-mystery-motor.webp" alt="The mystery motor view. The name signal scores only 0.11. A line chart shows purchases of MTR-X72 tracking the expected demand of ASSEMBLY-204 closely, while the name-only guess does not." loading="lazy" width="1440" height="900" />
        <figcaption>The "mystery motor": a $672K purchasing line whose name scores 0.11 against the right part. Its purchases follow that part's expected demand, so RECON proposes the link and flags it for an engineer to verify.</figcaption>
      </figure>

      <div className="prose">
        <h2>A decision cascade, not a black box</h2>
        <ol>
          <li><strong>Name-led:</strong> accept when the best name score is at least 0.55 and clearly ahead of the runner-up.</li>
          <li><strong>Hidden link:</strong> when names fail, accept the strongest behavior match (at least 0.45, with a clear margin), count its share as covered, and recompute the rest. This is how a 5% backup supplier can still fit a part that is 95% covered.</li>
          <li><strong>Combined:</strong> 0.45 × name + 0.55 × behavior of at least 0.55.</li>
          <li><strong>Otherwise unresolved</strong>, and routed to procurement instead of guessed.</li>
        </ol>
        <p>Around the links sit the checks a plant controller would ask for. Count-to-count reconciliation compares observed use with what the ERP posted. Backflushed postings are detected and excluded as evidence, because they are derived from the BOM. Wilson intervals and bootstrap ranges cover the estimates, and an implied per-unit usage is estimated by bounded least squares. Findings become cards for engineering, procurement, plant quality or finance, each with a drafted message.</p>

        <h2>Does it work? The honest benchmark</h2>
        <p>All data is synthetic: three fictional manufacturers, generated with planted cases such as a hidden motor, a 7% bearing excess and an engineering change from two gears to three. Thresholds were tuned on company A only. Company B was run blind with frozen settings, and company C was generated procedurally to be unfamiliar.</p>
      </div>

      <div className="table-wrap">
        <table className="data">
          <caption className="sr-only">Precision, recall, F1 and false links by method and company</caption>
          <thead><tr><th>Company</th><th>Method</th><th className="n">Precision</th><th className="n">Recall</th><th className="n">F1</th><th className="n">False links</th></tr></thead>
          <tbody>
            {bench.flatMap((b) => [
              <tr key={b.co + 'n'}><td rowSpan={3}>{b.co}</td><td>Name only</td>{b.name.map((x, i) => <td className="n" key={i}>{i < 3 ? f(x) : x}</td>)}</tr>,
              <tr key={b.co + 'b'}><td>Behavior only</td>{b.beh.map((x, i) => <td className="n" key={i}>{i < 3 ? f(x) : x}</td>)}</tr>,
              <tr key={b.co + 'r'} className="is-key"><td>RECON</td>{b.recon.map((x, i) => <td className="n" key={i}>{i < 3 ? f(x) : x}</td>)}</tr>,
            ])}
          </tbody>
        </table>
      </div>

      <div className="prose">
        <p>On the blind company RECON recovered 97.4% of true links against 65.8% for names alone, with no false links. On the unfamiliar company the gain is small, because its purchase histories carry little signal. The app reports that itself: its self-check rates the behavior signal "weak" there and falls back to names. A stress grid over history length and noise found RECON at least as good as name-only matching in 15 of 16 settings.</p>
        <p><strong>Limits.</strong> The same team built the generator and the detector, so this is a consistency check, not external validation. The next step is a real ERP extract.</p>

        <h2>My part</h2>
        <p>RECON was a two-person entry to the UIUC × Kearney PERLab hackathon, with teammate Garvit Maheshwari as Team Mavericks. I owned the work described on this page: the analytical methodology and mathematical modeling, the technical architecture and software implementation, the benchmark and validation, and the application design. The problem framing comes from my automotive quality work at Maruti Suzuki. I publish and maintain the repository: the Python engine with 18 passing tests, the benchmark and the offline app. The pitch-deck images were generated with an AI notebook tool.</p>
      </div>
    </div>
  )
}
