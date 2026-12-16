type V = { v: 'held' | 'failed' | 'mixed'; label: string; text: React.ReactNode }

function Verdicts({ items }: { items: V[] }) {
  return (
    <ul className="verdicts">
      {items.map((i) => (
        <li key={i.label}>
          <b className={`v-${i.v}`}>{i.v === 'held' ? 'Held up' : i.v === 'failed' ? 'Did not hold' : 'Mixed'}</b>
          <span><strong>{i.label}.</strong> {i.text}</span>
        </li>
      ))}
    </ul>
  )
}

function Abstract({ children }: { children: React.ReactNode }) {
  return <section className="abstract"><h2>Abstract</h2><p>{children}</p></section>
}

export function CapexAlpha() {
  return (
    <div className="case case--paper">
      <Abstract>Companies that build capacity, visible as capital work in progress (CWIP) on the balance sheet, may be signalling growth before it reaches earnings. I built three versions of a capex-scoring strategy for eight NIFTY large caps in six days. Version 1 was a rule-based mock-up, version 2 the first backtest on real prices, and version 3 used cross-sectional z-scores, transaction costs and turnover. The final backtest beats NIFTY 50 from 2020 to 2023, but a critical review shows the result is not yet evidence of alpha.</Abstract>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Version</th><th>Date</th><th>What changed</th></tr></thead>
          <tbody>
            <tr><td>v1</td><td>25 Mar 2026</td><td>Five rule-based “agents” scoring three hard-coded companies. A concept demo with no prices.</td></tr>
            <tr><td>v2</td><td>27 Mar 2026</td><td>Real universe of eight NSE stocks, annual CWIP, assets and debt, monthly top-5 rebalance against NIFTY 50, and a regime filter.</td></tr>
            <tr className="is-key"><td>v3</td><td>30 Mar 2026</td><td>Capex intensity minus leverage as the factor, z-scored scores, a leader/follower rule, 10 bp costs and turnover tracking.</td></tr>
          </tbody>
        </table>
      </div>
      <div className="formula">financial factor = rank( CWIP ÷ assets − ½ · debt ÷ assets ), &nbsp; score = 0.5·z(financial) + 0.3·z(strategy) + 0.2·z(text)</div>
      <div className="table-wrap">
        <table className="data">
          <caption className="sr-only">v3 backtest results</caption>
          <thead><tr><th>v3 backtest, Jan 2020 – Dec 2023 (in-sample)</th><th className="n">Growth of 1</th><th className="n">Sharpe</th><th className="n">Volatility</th><th className="n">Max drawdown</th></tr></thead>
          <tbody>
            <tr className="is-key"><td>Capex portfolio</td><td className="n">2.29</td><td className="n">≈1.22</td><td className="n">≈19.1%</td><td className="n">≈−26.9%</td></tr>
            <tr><td>NIFTY 50</td><td className="n">1.78</td><td className="n">≈0.85</td><td className="n">≈20.0%</td><td className="n">≈−37.6%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ fontSize: '.85rem' }}>Computed from the committed Excel output. Net of costs the portfolio ends at 2.284, because holdings changed only once a year.</p>
      <div className="prose"><h2>Critical review</h2></div>
      <Verdicts items={[
        { v: 'held', label: 'Engineering', text: 'The pipeline is reproducible from code to tear sheet, with costs and turnover tracked, and it was iterated quickly.' },
        { v: 'failed', label: 'Look-ahead', text: 'Annual fundamentals are used from January of the same year, before the annual report could exist. A publication lag is needed.' },
        { v: 'failed', label: 'Universe', text: 'Eight hand-picked large caps, two of them banks with no CWIP. Picking the top five of eight is close to holding the universe, so the outperformance mostly reflects which stocks were chosen.' },
        { v: 'failed', label: 'Text factor', text: 'The news headlines were templates with random noise added, so the 20% text weight adds noise rather than information.' },
        { v: 'mixed', label: 'Next test', text: 'A broad universe, point-in-time fundamentals, a held-out period and a real information coefficient.' },
      ]} />
    </div>
  )
}

export function MicrostructureVeto() {
  return (
    <div className="case case--paper">
      <Abstract>Systematic strategies lose money on false breakouts. This engine routes capital between three strategies by market regime, then adds a game-theoretic veto: a trade must carry the costly signals of institutional participation (heavy volume, a candle that closes against its wick, persistence) or it is blocked. A hidden Markov model refit every 21 days on an expanding window decides the regime: calm, trending or crisis.</Abstract>
      <div className="grid-2">
        <div className="prose">
          <h2>Architecture</h2>
          <ul>
            <li><strong>Regime router:</strong> a walk-forward three-state HMM on SPY velocity, z-score, volatility ratio and a Hurst proxy.</li>
            <li><strong>Strategies:</strong> a Kalman-filter gold/silver pairs trade, sector momentum, and a volatility breakout.</li>
            <li><strong>Signaling veto (Spence):</strong> a weighted credibility score blocks trades below a threshold τ.</li>
            <li><strong>Belief update (Harsanyi):</strong> a Bayesian posterior on the trader type, and a 2×2 mixed-strategy equilibrium estimated from trailing data.</li>
            <li><strong>Risk control:</strong> 10% volatility target, drawdown brakes at 10% and 20%, correlation and loss-limit cooldowns, and 5 bp costs.</li>
          </ul>
        </div>
        <div>
          <div className="formula">credibility = 0.35·volume cost + 0.25·price cost + 0.25·persistence + 0.15·coordination</div>
          <div className="formula">veto if credibility &lt; τ</div>
        </div>
      </div>
      <div className="prose"><h2>Results and review</h2>
        <p>The committed run (engine version 8, April 2021 – March 2026) returned +13.8% cumulative against +66.5% for SPY, with a maximum drawdown of about 11% against about 25%. A later version's figures in the README were not saved to the repository, so I don't quote them here.</p></div>
      <Verdicts items={[
        { v: 'held', label: 'Design', text: 'The regime model is genuinely walk-forward, weights from day t−1 trade on day t, and costs are charged.' },
        { v: 'mixed', label: 'Risk profile', text: 'Drawdown was far lower than the market’s, mainly because the veto kept the engine in cash most of the time.' },
        { v: 'failed', label: 'Return', text: 'It underperformed simply holding SPY.' },
        { v: 'failed', label: 'Threshold', text: 'τ was chosen by sweeping values on the same data, so the veto threshold is in-sample.' },
      ]} />
    </div>
  )
}

export function ExpiryGamma() {
  return (
    <div className="case case--paper">
      <Abstract>On expiry day, option dealers hedge their gamma exposure, which some traders believe pulls the index toward a “magnet” strike. I modelled this hedging pressure as a potential field over spot price, built from open interest and Black–Scholes gamma, and took its minimum as the attractor. I then tested whether the field's force predicts the next 15 minutes of NIFTY returns on the 31 October 2024 weekly expiry.</Abstract>
      <div className="formula">U(S) = −Σ<sub>K</sub> OI(K) · Γ(S, K, T) · (S − K)², &nbsp; F(S) = −dU/dS, &nbsp; S* = argmin U(S)</div>
      <div className="grid-2">
        <figure className="figure" style={{ margin: 0 }}>
          <img src="/img/nse-field.webp" alt="Potential field U(S) over NIFTY spot with its minimum, the attractor, at 24,262.31, and the force F(S) shaded where it pulls price up or down." loading="lazy" width="1200" height="1017" />
          <figcaption>The gamma potential well at 14:00 on expiry day. The attractor sits at 24,262.31.</figcaption>
        </figure>
        <figure className="figure" style={{ margin: 0 }}>
          <img src="/img/nse-regression.webp" alt="Scatter of 15-minute forward return against the field's force across 370 intraday snapshots, with a flat regression line." loading="lazy" width="1200" height="738" />
          <figcaption>370 intraday snapshots: force against the next 15-minute return.</figcaption>
        </figure>
      </div>
      <Verdicts items={[
        { v: 'held', label: 'Model', text: 'The field is well-defined, reproducible from the option chain, and gives an intuitive picture of hedging pressure.' },
        { v: 'failed', label: 'Prediction', text: <>The force does not predict short-term returns: coefficient p = 0.767, R² = 0.0002. That is a clean null result.</> },
        { v: 'mixed', label: 'Trading', text: 'An iron condor centred on the attractor traded 2 of 28 expiries in the data, for ₹923 net on one lot. That is far too few trades to conclude anything.' },
        { v: 'failed', label: 'Simulator', text: 'A separate regime-plus-Kelly simulator in the repository drew wins at random from assumed probabilities. Its win-rate figures are not market evidence, so they are not reported here.' },
      ]} />
    </div>
  )
}

export function SupplyChainGNN() {
  return (
    <div className="case case--paper">
      <Abstract>If a chip supplier is rationing output or customers are hoarding inventory, does that shock travel through the supply chain into stock returns? I extracted supplier–customer links from SEC 10-K filings with spaCy, added quarterly inventory build-up from 10-Qs, and trained a graph attention network on semiconductor and auto stocks. Training used data before 2020, and the test period was 2020–2023, which covers the chip shortage.</Abstract>
      <figure className="figure">
        <img src="/img/scgnn-equity.webp" alt="Out-of-sample equity curve 2020 to 2023 for the graph-network long-short strategy against an equal-weight buy-and-hold baseline. The strategy ends below its starting value while the baseline rises." loading="lazy" width="1400" height="768" />
        <figcaption>Out-of-sample, net of 5 bp costs: the final model's weekly long-two/short-two strategy against equal-weight buy-and-hold of the stocks in the graph. The chip-shortage period is shaded.</figcaption>
      </figure>
      <Verdicts items={[
        { v: 'held', label: 'Data engineering', text: 'Filings become a supply graph, and inventory features are joined only as of their filing date, avoiding look-ahead.' },
        { v: 'held', label: 'Design', text: 'A genuine time split: train before 2020, test after.' },
        { v: 'failed', label: 'Result', text: 'Every version lost money out of sample. Adding the inventory feature reduced the losses, but the strategy never beat zero or the baseline.' },
        { v: 'mixed', label: 'Caveat', text: 'The graph is static and includes links disclosed after 2020, and attention weights are a learned priority, not a game-theoretic equilibrium.' },
      ]} />
    </div>
  )
}

export function RegimesOptions() {
  return (
    <div className="case case--paper">
      <Abstract>Two early prototypes from spring 2026 that set up the later research. The first labels each trading day bull or bear with a hidden Markov model and backtests following the label. The second prices NIFTY options with Black–Scholes and uses a local language model to run a structured trader-versus-risk-manager debate about which of four strategies to choose.</Abstract>
      <figure className="figure">
        <img src="/img/regime-sp500.webp" alt="Streamlit dashboard: S&P 500 price since 2015 coloured by regime, with a current-signal banner." loading="lazy" width="1400" height="610" />
        <figcaption>The regime dashboard on the S&amp;P 500, 2015 to March 2026.</figcaption>
      </figure>
      <Verdicts items={[
        { v: 'failed', label: 'Regime overlay', text: 'Even in-sample, following the regime label underperformed buy-and-hold (S&P 500 Sharpe 0.17). The model was also fit on the full period, so the result is optimistic at best.' },
        { v: 'mixed', label: 'Options engine', text: 'Pricing, Greeks and payoff curves work. The “game” lives inside a prompt rather than a computed equilibrium, and the backtest ignored premiums, so it could not lose. No results are claimed.' },
        { v: 'held', label: 'What carried forward', text: 'Walk-forward fitting, explicit costs and honest baselines, which the later studies on this page adopt.' },
      ]} />
      <p className="muted" style={{ fontSize: '.9rem' }}>A corrected options payoff calculator, with the full theta term and a proper four-leg iron condor, is in the Decision Lab.</p>
    </div>
  )
}
