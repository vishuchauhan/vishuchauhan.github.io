import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { usePageMeta } from '../components/usePageMeta'
import { N, reorder, SKU1003, game, GAME_DEFAULTS, roiSim, ROI_DEFAULTS, legs, payoffAt, bs, type GameParams, type Strategy } from '../lab/models'
import { Histogram, PayoffChart } from '../lab/Charts'

const demos = [
  { id: 'supplier-slipped', name: 'Supplier slipped?', from: 'reorder-autopilot' },
  { id: 'will-plants-share', name: 'Will plants share?', from: 'shiftsense' },
  { id: 'market-entry', name: 'Is market entry worth it?', from: 'augury-india-gtm' },
  { id: 'options-payoff', name: 'Options payoff', from: 'market-regimes-options' },
]

const usd = (x: number) => `${x < 0 ? '−' : ''}$${Math.abs(Math.round(x)).toLocaleString()}`
const usdK = (x: number) => (Math.abs(x) < 500 ? '$0' : `${x < 0 ? '−' : ''}$${Math.round(Math.abs(x) / 1000).toLocaleString()}k`)

function Slider({ label, value, min, max, step, onChange, fmt = String }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; fmt?: (v: number) => string }) {
  const id = label.replace(/\W+/g, '-').toLowerCase()
  return (
    <div className="ctrl">
      <label htmlFor={id}>{label}<output htmlFor={id}>{fmt(value)}</output></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
    </div>
  )
}

function Readout({ items }: { items: [string, string][] }) {
  return <dl className="readout">{items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
}

function Notes({ method, assumptions, limits }: { method: React.ReactNode; assumptions: string[]; limits: string[] }) {
  return (
    <div className="lab-notes">
      <div><h3>Method</h3><div style={{ fontSize: '.9rem' }}>{method}</div></div>
      <div><h3>Assumptions</h3><ul>{assumptions.map((a) => <li key={a}>{a}</li>)}</ul></div>
      <div><h3>Limitations</h3><ul>{limits.map((a) => <li key={a}>{a}</li>)}</ul></div>
    </div>
  )
}

/* ---------- 1. Supplier slipped? ---------- */
function SupplierSlipped() {
  const [latestLt, setLt] = useState(SKU1003.latestLt)
  const [latestPrice, setPrice] = useState(SKU1003.latestPrice)
  const [z, setZ] = useState(1.65)
  const priceMean = SKU1003.history.reduce((s, h) => s + h.price, 0) / SKU1003.history.length
  const [premium, setPremium] = useState(+((SKU1003.backupUnitCost / priceMean - 1) * 100).toFixed(2))
  const r = reorder({ ...SKU1003, latestLt, latestPrice, z, zThreshold: 2, backupUnitCost: priceMean * (1 + premium / 100) })
  const stay = r.stayIncremental, sw = r.switchCost
  const better = stay <= sw ? 'stay' : 'switch'
  return (
    <div className="lab">
      <div className="controls">
        <h3>Latest purchase order</h3>
        <Slider label="Lead time (days)" value={latestLt} min={10} max={30} step={1} onChange={setLt} />
        <Slider label="Unit price" value={latestPrice} min={4.5} max={5.2} step={0.01} onChange={setPrice} fmt={(v) => `$${v.toFixed(2)}`} />
        <h3>Policy</h3>
        <Slider label="Service level z" value={z} min={1.0} max={2.6} step={0.05} onChange={setZ} fmt={(v) => `${v.toFixed(2)} (${(100 * N(v)).toFixed(1)}% cycle service)`} />
        <Slider label="Backup supplier premium" value={premium} min={0} max={15} step={0.01} onChange={setPremium} fmt={(v) => `${v.toFixed(1)}%`} />
        <p className="muted" style={{ fontSize: '.8rem', margin: 0 }}>Part: SKU-1003, steel base plate. History: 17 earlier purchase orders from the repository's synthetic dataset, averaging {r.ltMean.toFixed(1)} days at ${r.priceMean.toFixed(2)}.</p>
      </div>
      <div>
        <div className={`verdict ${r.anomalous ? 'verdict--alert' : ''}`} role="status">
          {!r.anomalous
            ? <>Within normal variation (lead-time z = {r.ltZ.toFixed(2)}, price z = {r.priceZ.toFixed(2)}). The agent stays silent{r.reorderNow ? ' and drafts a routine order, because stock is below the reorder point' : ''}.</>
            : <>Escalate: {r.ltAnomaly ? `lead time is ${r.ltZ.toFixed(2)} standard deviations from normal` : ''}{r.ltAnomaly && r.priceAnomaly ? ' and ' : ''}{r.priceAnomaly ? `price is ${r.priceZ.toFixed(2)} standard deviations from normal` : ''}. On these numbers, {better === 'stay' ? 'staying and raising safety stock' : 'switching to the backup supplier'} is cheaper.</>}
        </div>
        <Readout items={[
          ['Safety stock', `${Math.round(r.ssNow).toLocaleString()} units`],
          ['Reorder point', `${Math.round(r.rop).toLocaleString()} units`],
          ['Stay: extra carrying cost', `${usd(stay)}/yr`],
          ['Switch: extra purchase cost', `${usd(sw)}/yr`],
        ]} />
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Quantity</th><th className="n">Normal lead time</th><th className="n">After this order</th></tr></thead>
            <tbody>
              <tr><td>Lead time used</td><td className="n">{r.ltMean.toFixed(1)} days</td><td className="n">{(r.ltAnomaly ? latestLt : r.ltMean).toFixed(1)} days</td></tr>
              <tr><td>Safety stock</td><td className="n">{Math.round(r.ssNormal).toLocaleString()}</td><td className="n">{Math.round(r.ssNow).toLocaleString()}</td></tr>
              <tr><td>Order quantity (EOQ)</td><td className="n">{Math.round(r.eoq).toLocaleString()}</td><td className="n">{Math.round(r.eoq).toLocaleString()}</td></tr>
              <tr><td>Carrying cost of all safety stock (as in the original tool)</td><td className="n">—</td><td className="n">{usd(r.stayFull)}/yr</td></tr>
            </tbody>
          </table>
        </div>
        <Notes
          method={<p>Ported from <Link to="/work/reorder-autopilot">Reorder Autopilot</Link>. The latest order is z-scored against the earlier ones, and |z| ≥ 2 counts as an anomaly. Safety stock is z·√(L̄σ<sub>d</sub>² + d̄²σ<sub>L</sub>²). If lead time is anomalous, safety stock and reorder point use the new lead time.</p>}
          assumptions={['Demand 15,600 units/yr (σ 1,800), order cost $90, holding cost 22% of unit price.', 'The backup supplier delivers at the historical lead time.', 'The defaults reproduce the repository report: 728 units of safety stock and $4,937/yr to switch.']}
          limits={['This version charges “stay” only for the extra safety stock. The original tool charged for all of it, which overstated the cost of staying.', 'The data is synthetic. A real deployment needs real purchase history and supplier terms.']}
        />
      </div>
    </div>
  )
}

/* ---------- 2. Will plants share? ---------- */
function WillPlantsShare() {
  const [p, setP] = useState<GameParams>(GAME_DEFAULTS)
  const set = (k: keyof GameParams) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const g = game(p)
  const cell = (a: 'C' | 'D', b: 'C' | 'D') => {
    const mine = a === 'C' ? (b === 'C' ? g.R : g.S) : (b === 'C' ? g.T : g.P)
    const theirs = b === 'C' ? (a === 'C' ? g.R : g.S) : (a === 'C' ? g.T : g.P)
    return <td className={g.pure.includes(a + b) ? 'eq' : ''}>{mine.toFixed(1)}, {theirs.toFixed(1)}</td>
  }
  return (
    <div className="lab">
      <div className="controls">
        <h3>Value and cost of sharing</h3>
        <Slider label="V: value of others' knowledge" value={p.V} min={0} max={20} step={0.5} onChange={set('V')} />
        <Slider label="c: effort to contribute" value={p.c} min={0} max={10} step={0.5} onChange={set('c')} />
        <Slider label="r: confidentiality risk" value={p.r} min={0} max={10} step={0.5} onChange={set('r')} />
        <Slider label="f: extra gain from free-riding" value={p.f} min={0} max={5} step={0.5} onChange={set('f')} />
        <h3>Design levers</h3>
        <Slider label="s: incentive for contributing" value={p.s} min={0} max={12} step={0.5} onChange={set('s')} />
        <Slider label="g: share of value reserved for contributors" value={p.g} min={0} max={0.9} step={0.05} onChange={set('g')} fmt={(v) => `${Math.round(v * 100)}%`} />
        <Slider label="b + k: network and reciprocity value" value={p.b + p.k} min={0} max={8} step={0.5} onChange={(v) => setP((q) => ({ ...q, b: v / 2, k: v / 2 }))} />
      </div>
      <div>
        <div className={`verdict ${g.pure.includes('CC') ? '' : 'verdict--alert'}`} role="status">
          {g.type}. {g.pure.length ? `Stable outcome${g.pure.length > 1 ? 's' : ''}: ${g.pure.map((e) => ({ CC: 'both share', CD: 'one shares', DC: 'one shares', DD: 'both withhold' } as Record<string, string>)[e]).filter((v, i, a) => a.indexOf(v) === i).join(' or ')}.` : 'No stable pure outcome.'}
          {' '}{p.s >= g.minIncentive ? 'Contributing is now a dominant strategy.' : `Sharing becomes dominant once the incentive reaches ${g.minIncentive.toFixed(1)}.`}
        </div>
        <Readout items={[
          ['Minimum incentive s*', g.minIncentive.toFixed(1)],
          ['Mixed equilibrium P(share)', g.mixed === null ? 'none' : `${Math.round(g.mixed * 100)}%`],
          ['Welfare if both share', g.welfare.CC.toFixed(1)],
          ['Welfare if both withhold', g.welfare.DD.toFixed(1)],
        ]} />
        <table className="matrix" aria-label="Payoff matrix: my payoff, other plant's payoff">
          <thead><tr><th></th><th>Other plant shares</th><th>Other plant withholds</th></tr></thead>
          <tbody>
            <tr><th>I share</th>{cell('C', 'C')}{cell('C', 'D')}</tr>
            <tr><th>I withhold</th>{cell('D', 'C')}{cell('D', 'D')}</tr>
          </tbody>
        </table>
        <p className="muted" style={{ fontSize: '.85rem' }}>Each cell shows my payoff, then the other plant's. Highlighted cells are Nash equilibria: neither plant can do better by changing its choice alone.</p>
        <Notes
          method={<p>Ported from the <Link to="/work/shiftsense">ShiftSense</Link> cooperation workspace. Equilibria come from best responses, and the game type from the ordering of payoffs. The minimum incentive is the smallest s that makes sharing pay whatever the other plant does.</p>}
          assumptions={['Payoffs are illustrative units chosen to explore incentive design, not measured values.', 'Two symmetric plants and one round; the original app also simulates repeated play among N plants.']}
          limits={['Real plants differ in size and in how much they gain from others.', 'Trust, reputation and contracts sit outside the model.']}
        />
      </div>
    </div>
  )
}

/* ---------- 3. Market entry ---------- */
function MarketEntry() {
  const [pli, setPli] = useState(40)
  const [eff, setEff] = useState(0.55)
  const [cost, setCost] = useState(2500)
  const [y1, setY1] = useState(180000)
  const s = useMemo(() => roiSim({ ...ROI_DEFAULTS, pliShare: pli / 100, effMean: eff, costMean: cost, year1Cost: y1 }), [pli, eff, cost, y1])
  return (
    <div className="lab">
      <div className="controls">
        <h3>Plant economics</h3>
        <Slider label="Share of plants exposed to PLI" value={pli} min={0} max={100} step={5} onChange={setPli} fmt={(v) => `${v}%`} />
        <Slider label="Mean downtime prevented" value={eff} min={0.3} max={0.8} step={0.01} onChange={setEff} fmt={(v) => `${Math.round(v * 100)}%`} />
        <Slider label="Mean cost per downtime hour" value={cost} min={1500} max={3500} step={50} onChange={setCost} fmt={usd} />
        <Slider label="First-year cost per plant" value={y1} min={120000} max={260000} step={5000} onChange={setY1} fmt={usd} />
        <p className="muted" style={{ fontSize: '.8rem', margin: 0 }}>10,000 simulated plants with a fixed random seed, so everyone sees the same result for the same inputs.</p>
      </div>
      <div>
        <div className={`verdict ${s.pPositive < 0.5 ? 'verdict--alert' : ''}`} role="status">
          {Math.round(s.pPositive * 100)}% of simulated plants recover their first-year cost within the year. Median payback is {s.medianPayback.toFixed(1)} months.
        </div>
        <Readout items={[
          ['P(positive Year-1 ROI)', `${(s.pPositive * 100).toFixed(1)}%`],
          ['Median payback', `${s.medianPayback.toFixed(1)} mo`],
          ['Net impact, P10', usdK(s.p10)],
          ['Net impact, P90', usdK(s.p90)],
        ]} />
        <Histogram values={s.net} fmt={usdK} refLabel="break-even" />
        <p className="muted" style={{ fontSize: '.85rem' }}>Year-1 net impact per simulated plant. Grey bars lose money in Year 1 and blue bars gain. Hover a bar for its range and count.</p>
        <Notes
          method={<p>The client-ROI model from the <Link to="/work/augury-india-gtm">India market-entry case</Link>. For each plant it draws operating hours, a triangular baseline downtime, effectiveness and hourly cost. It allows for a two-month implementation delay and adds the PLI loss avoided for exposed plants with over 400 downtime hours.</p>}
          assumptions={['Mechanical failures cause 40% of downtime.', 'The PLI loss avoided is $250,000 per exposed plant.', 'Distributions match the original notebook; with defaults this run gives about 60.8% against the notebook’s 60.5%, a difference due to the random number stream.']}
          limits={['Every input is an assumption, not data.', 'Setting PLI exposure to 0% gives about 54%. That is higher than the 48.7% among non-PLI plants in the original run, because there the PLI benefit fell mostly on high-downtime plants.']}
        />
      </div>
    </div>
  )
}

/* ---------- 4. Options payoff ---------- */
const strategies: { id: Strategy; name: string }[] = [
  { id: 'long-call', name: 'Long call' }, { id: 'long-put', name: 'Long put' },
  { id: 'straddle', name: 'Long straddle' }, { id: 'iron-condor', name: 'Short iron condor' },
]
function OptionsPayoff() {
  const [strategy, setStrategy] = useState<Strategy>('straddle')
  const [S, setS] = useState(22500)
  const [vol, setVol] = useState(15)
  const [days, setDays] = useState(30)
  const [width, setWidth] = useState(300)
  const T = days / 365, r = 0.06, K = Math.round(S / 50) * 50
  const ls = legs(strategy, S, K, width, T, r, vol / 100)
  const xs = Array.from({ length: 121 }, (_, i) => S * (0.88 + (0.24 * i) / 120))
  const ys = xs.map((x) => payoffAt(ls, x))
  const net = ls.reduce((s, l) => s + l.qty * l.premium, 0)
  const g = bs(S, K, T, r, vol / 100)
  const be = xs.filter((_, i) => i > 0 && Math.sign(ys[i]) !== Math.sign(ys[i - 1])).map((x) => Math.round(x))
  return (
    <div className="lab">
      <div className="controls">
        <div className="ctrl">
          <label htmlFor="strat">Strategy</label>
          <select id="strat" value={strategy} onChange={(e) => setStrategy(e.target.value as Strategy)}>
            {strategies.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
        <Slider label="Index level (NIFTY)" value={S} min={20000} max={25000} step={50} onChange={setS} fmt={(v) => v.toLocaleString()} />
        <Slider label="Implied volatility" value={vol} min={8} max={40} step={0.5} onChange={setVol} fmt={(v) => `${v}%`} />
        <Slider label="Days to expiry" value={days} min={1} max={90} step={1} onChange={setDays} />
        {strategy === 'iron-condor' && <Slider label="Wing spacing (points)" value={width} min={100} max={800} step={50} onChange={setWidth} />}
      </div>
      <div>
        <div className="verdict" role="status">
          {net > 0 ? `Costs ${net.toFixed(1)} points to open.` : `Collects ${(-net).toFixed(1)} points of premium.`} Break-even at expiry: {be.length ? be.map((b) => b.toLocaleString()).join(' and ') : 'none in range'}.
        </div>
        <Readout items={[
          ['ATM call', g.call.toFixed(1)],
          ['ATM put', g.put.toFixed(1)],
          ['Delta (call)', g.deltaCall.toFixed(2)],
          ['Theta, call (per day)', g.thetaCall.toFixed(2)],
        ]} />
        <PayoffChart xs={xs} ys={ys} spot={S} fmtX={(v) => Math.round(v).toLocaleString()} fmtY={(v) => v.toFixed(0)} />
        <p className="muted" style={{ fontSize: '.85rem' }}>Profit or loss at expiry in index points per unit, after premium. Strike {K.toLocaleString()} (nearest 50 to spot), risk-free rate 6%.</p>
        <Notes
          method={<p>Black–Scholes pricing and expiry payoffs from the <Link to="/work/market-regimes-options">options strategy prototype</Link>, with two corrections. Theta includes the interest term, and the iron condor is built from four priced legs instead of a fixed formula.</p>}
          assumptions={['European options, constant volatility and rate, no dividends.', 'One unit; a NIFTY lot multiplies P&L by the lot size.']}
          limits={['No volatility skew, so wings are priced at the at-the-money volatility.', 'Payoff at expiry only; this is not a trading recommendation.']}
        />
      </div>
    </div>
  )
}

const bodies: Record<string, () => React.ReactElement> = {
  'supplier-slipped': SupplierSlipped,
  'will-plants-share': WillPlantsShare,
  'market-entry': MarketEntry,
  'options-payoff': OptionsPayoff,
}

export default function Lab() {
  const { demo = 'supplier-slipped' } = useParams()
  const d = demos.find((x) => x.id === demo) ?? demos[0]
  usePageMeta(`Decision Lab: ${d.name}`, 'Interactive versions of the analytical methods behind my projects: inventory decisions, cooperation incentives, market-entry ROI and options payoffs.')
  const Body = bodies[d.id]
  const [runs, setRuns] = useState(0)
  useEffect(() => setRuns(0), [d.id])
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Decision Lab</h1>
        <p className="lede">The methods behind my projects, running in your browser. Each one is ported from a project repository, tested to reproduce that project's published numbers, and states its assumptions and limits.</p>
      </header>
      <nav className="lab-nav" aria-label="Demonstrations">
        {demos.map((x) => <NavLink key={x.id} to={`/lab/${x.id}`} className={() => (x.id === d.id ? 'active' : '')}>{x.name}</NavLink>)}
      </nav>
      <div className="lab-head">
        <h2>{d.name}</h2>
        <button type="button" className="btn lab-reset" onClick={() => setRuns((n) => n + 1)}>Reset to defaults</button>
      </div>
      <Body key={`${d.id}-${runs}`} />
    </div>
  )
}
