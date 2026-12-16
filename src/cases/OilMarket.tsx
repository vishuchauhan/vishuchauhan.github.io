const oos = [
  ['Past returns only', '+0.01%'],
  ['+ positioning', '−0.68%'],
  ['+ inventory regime', '−4.97%'],
  ['+ volatility (OVX) regime, full model', '−7.45%'],
  ['Quadratic positioning', '−1.31%'],
]

const regimes = [
  ['Above seasonal', 'High OVX', 15, '+4.82%', '26.7%'],
  ['Above seasonal', 'Low OVX', 42, '−1.86%', '69.0%'],
  ['Below seasonal', 'High OVX', 11, '−0.24%', '36.4%'],
  ['Below seasonal', 'Low OVX', 70, '+0.58%', '57.1%'],
]

export default function OilMarket() {
  return (
    <div className="case case--paper">
      <section className="abstract">
        <h2>Abstract</h2>
        <p>Keynes compared markets to a beauty contest in which traders pick what they expect others to pick. When managed-money funds crowd into one side of WTI crude, does the crowd get punished with a reversal? Using 651 eligible weeks of CFTC positioning, EIA inventories, FRED prices and implied volatility (May 2010 to September 2026), we test whether extreme positioning predicts four-week returns or reversals, and whether inventory and volatility regimes change the answer. An inventory effect of +9.19 percentage points in the original 2019–2026 sample disappears on the full sample (−0.57 pp). Out of sample, no model beats the historical mean. For a portfolio manager, extreme bullish positioning is a reason to review risk, not a trading signal.</p>
      </section>

      <div className="grid-2">
        <div className="prose">
          <h2>Decision-maker and question</h2>
          <p>A commodity portfolio manager sees managed money at an unusually bullish extreme. Should they take a contrarian position, or escalate it to risk review?</p>
          <h2>Data and design</h2>
          <ul>
            <li><strong>Positioning:</strong> managed-money net position as a share of open interest, ranked against the previous 156 weekly reports. "Extreme" means above the 80th percentile.</li>
            <li><strong>Timing:</strong> entry at the first price after the report's public release, never before. Weeks disrupted by government shutdowns or the 2023 CFTC cyber incident are excluded. The sample narrows from 1,063 weeks to 651 with every step documented.</li>
            <li><strong>Inventory regime:</strong> four-week change in crude stocks relative to the same weeks of the prior five years, lagged so it was known at entry.</li>
            <li><strong>Inference:</strong> regressions with Newey-West standard errors for overlapping windows, and expanding-window forecasts trained only on windows that had already closed. That gives 548 forecasts per model.</li>
          </ul>
        </div>
        <figure className="figure" style={{ margin: 0 }}>
          <img src="/img/oil-infographic.webp" alt="Project infographic summarizing the oil market beauty contest findings." loading="lazy" width="1000" height="1412" />
          <figcaption>The one-page infographic delivered with the deck.</figcaption>
        </figure>
      </div>

      <div className="prose">
        <h2>Finding 1: the signal that disappeared</h2>
        <p>In our first sample, extreme positioning combined with above-seasonal inventories looked like a strong setup: a 9.19-point return gap, with a confidence interval clear of zero. The question we then asked is the one that matters before anyone trades: does it survive more data?</p>
      </div>
      <figure className="figure">
        <img src="/img/oil-02_inventory_robustness.webp" alt="Bar chart: the inventory spread was +9.19 percentage points in the original sample, −0.63 without 2020, and −0.57 on the expanded sample." loading="lazy" width="1400" height="783" />
        <figcaption>Above-minus-below seasonal inventory spread within the most bullish positioning group. Dropping one year (2020) or adding 2010–2018 erases it (expanded sample: CI −3.40 to +2.26, p = 0.69).</figcaption>
      </figure>

      <div className="grid-2">
        <div>
          <div className="prose"><h2>Finding 2: nothing beats the average out of sample</h2>
            <p>Out-of-sample R² compares each model's forecast with simply predicting the historical mean. Negative means the mean did better.</p></div>
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Model (548 OOS forecasts)</th><th className="n">OOS R²</th></tr></thead>
              <tbody>{oos.map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="n">{r[1]}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: '.88rem' }}>The full model's in-sample R² was 9.6%. That gap between in-sample fit and out-of-sample skill is the overfitting the design was built to catch. For reversal prediction, the historical reversal rate (Brier 0.2503) also beat all ten logistic models, regional ones included.</p>
        </div>
        <div>
          <div className="prose"><h2>Finding 3: context matters, but n is small</h2>
            <p>Within the most bullish positioning group, regimes differ sharply. With 11–70 weeks per cell, this is a description to monitor, not a rule to trade.</p></div>
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Inventory</th><th>Volatility</th><th className="n">Weeks</th><th className="n">Mean 4-wk return</th><th className="n">Reversal rate</th></tr></thead>
              <tbody>{regimes.map((r) => <tr key={`${r[0]}-${r[1]}`}>{r.map((c, i) => <td key={i} className={i > 1 ? 'n' : ''}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="prose">
        <h2>Recommendation</h2>
        <p>Treat extreme bullish positioning as a <strong>risk-review trigger</strong>, especially when inventories are building and implied volatility is low (69% reversal rate in that cell). Don't treat it as a standalone trading signal. The value of the work is the discipline: a promising in-sample result was tested, failed, and was reported as failed.</p>

        <h2>Rigor and attribution</h2>
        <p>Every number in the deck is traced to a source file in a claim register, and a Wolfram notebook recomputes the headline figures independently (13 of 13 match). Limitations include proxy release dates, revised data vintages, spot rather than futures returns, and no trading costs.</p>
        <p>This was a team academic research project for BDI 513 (Data Storytelling), Fall 2026. My individual contribution is the extended, published version: the repository, the claim register and out-of-sample testing, the independent Wolfram verification and the recommendation framing. I published it with my teammates' agreement. AI use is disclosed in the project: ChatGPT and Claude Code assisted with framing, code, charts and drafting, while data downloads and notebook runs were done by hand.</p>
      </div>
    </div>
  )
}
