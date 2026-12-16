/* Pure, dependency-free ports of methods from the project repositories.
   Each function names its source. Tested in tests/models.test.ts. */

// ---------- shared statistics ----------
export const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length
export const stdev = (a: number[]) => {
  const m = mean(a)
  return a.length > 1 ? Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1)) : 0
}
export const median = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y)
  const h = s.length >> 1
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2
}
export const quantile = (sorted: number[], q: number) => sorted[Math.min(sorted.length - 1, Math.max(0, Math.round(q * (sorted.length - 1))))]

/** mulberry32: small seeded PRNG so every visitor sees the same simulation */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export function normal(r: () => number) {
  let u = 0
  while (u === 0) u = r()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r())
}
export function triangular(r: () => number, a: number, c: number, b: number) {
  const u = r()
  const f = (c - a) / (b - a)
  return u < f ? a + Math.sqrt(u * (b - a) * (c - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - c))
}

// ---------- Reorder Autopilot (src/reorder_signal.py) ----------
export type ReorderInput = {
  history: { lt: number; price: number }[] // earlier POs, the baseline
  latestLt: number
  latestPrice: number
  annualDemand: number
  annualDemandStd: number
  orderCost: number
  holdingPct: number
  z: number
  zThreshold: number
  backupUnitCost: number
  onHand: number
}

export function reorder(i: ReorderInput) {
  const lts = i.history.map((h) => h.lt)
  const prices = i.history.map((h) => h.price)
  const ltMean = mean(lts), ltStd = stdev(lts)
  const priceMean = mean(prices), priceStd = stdev(prices)
  const ltZ = ltStd > 0 ? (i.latestLt - ltMean) / ltStd : 0
  const priceZ = priceStd > 0 ? (i.latestPrice - priceMean) / priceStd : 0
  const ltAnomaly = Math.abs(ltZ) >= i.zThreshold
  const priceAnomaly = Math.abs(priceZ) >= i.zThreshold
  const dMean = i.annualDemand / 365
  const dStd = i.annualDemandStd / Math.sqrt(365)
  const ss = (lt: number) => i.z * Math.sqrt(Math.max(lt * dStd ** 2 + dMean ** 2 * ltStd ** 2, 0))
  const holdingPerUnit = priceMean * i.holdingPct
  const eoq = Math.sqrt((2 * i.annualDemand * i.orderCost) / holdingPerUnit)
  const effLt = ltAnomaly ? i.latestLt : ltMean
  const ssNormal = ss(ltMean)
  const ssNow = ss(effLt)
  const rop = dMean * effLt + ssNow
  const stayFull = ssNow * holdingPerUnit // as coded in the repository
  const stayIncremental = (ssNow - ssNormal) * holdingPerUnit // corrected: only the extra buffer
  const switchCost = (i.backupUnitCost - priceMean) * i.annualDemand
  return {
    ltMean, ltStd, priceMean, ltZ, priceZ, ltAnomaly, priceAnomaly,
    anomalous: ltAnomaly || priceAnomaly,
    eoq, ssNormal, ssNow, rop, reorderNow: i.onHand <= rop,
    stayFull, stayIncremental, switchCost,
    backupPremium: (i.backupUnitCost - priceMean) / priceMean,
  }
}

// SKU-1003 "Steel plate, base", purchase orders PO-1037 to PO-1053 from data/po_history.csv (synthetic)
export const SKU1003 = {
  history: [
    [14, 4.8134], [14, 4.7878], [14, 4.6989], [14, 4.6069], [14, 4.8527], [16, 4.6003], [14, 4.8149], [15, 4.7336],
    [15, 4.6957], [13, 4.7058], [16, 4.649], [12, 4.6642], [15, 4.7939], [13, 4.7242], [15, 4.6427], [14, 4.7413], [22, 4.9266],
  ].map(([lt, price]) => ({ lt, price })),
  latestLt: 21, latestPrice: 4.9266, annualDemand: 15600, annualDemandStd: 1800, orderCost: 90, holdingPct: 0.22,
  backupUnitCost: 0.99 * 5.1, onHand: 900,
}

// ---------- ShiftSense cooperation game (src/gametheory.js) ----------
export type GameParams = { V: number; c: number; r: number; s: number; b: number; k: number; f: number; g: number }
export const GAME_DEFAULTS: GameParams = { V: 10, c: 3, r: 4, s: 0, b: 1, k: 1, f: 1, g: 0 }

export function game(p: GameParams) {
  const R = p.V - p.c - p.r + p.s + p.b + p.k // both share
  const S = -p.c - p.r + p.s // I share, they withhold
  const T = p.V * (1 - p.g) + p.f // I withhold, they share
  const P = 0 // both withhold
  const u: Record<string, number> = { CC: R, CD: S, DC: T, DD: P }
  const br = (other: 'C' | 'D') => {
    const best = Math.max(u['C' + other], u['D' + other])
    return (['C', 'D'] as const).filter((a) => u[a + other] === best)
  }
  const pure: string[] = []
  for (const a of ['C', 'D'] as const) for (const b of ['C', 'D'] as const) if (br(b).includes(a) && br(a).includes(b)) pure.push(a + b)
  const denom = R - S - T + P
  let mixed: number | null = null
  if (denom !== 0) {
    const q = (P - S) / denom
    if (q > 0 && q < 1) mixed = q
  }
  let type = 'Other'
  if (T > R && R > P && P > S) type = "Prisoner's Dilemma"
  else if (R > T && T >= P && P > S) type = 'Stag Hunt (coordination)'
  else if (T > R && R > S && S > P) type = 'Chicken / Snowdrift'
  else if (R >= T && S >= P) type = 'Harmony (sharing pays)'
  else if (P >= R && P >= T) type = 'Deadlock (withholding pays)'
  const minIncentive = Math.max(p.f + p.c + p.r - p.b - p.k - p.V * p.g, p.c + p.r, 0)
  return { R, S, T, P, pure, mixed, type, minIncentive, welfare: { CC: 2 * R, CD: S + T, DD: 2 * P } }
}

// ---------- Market-entry plant ROI (GTM_Consulting_Project notebooks/01_roi_monte_carlo.ipynb) ----------
export type RoiInput = {
  n: number; seed: number
  hoursLo: number; hoursHi: number
  dtLo: number; dtMode: number; dtHi: number
  mechShare: number
  costMean: number; costSd: number
  effMean: number; effSd: number
  implMonths: number
  year1Cost: number
  pliShare: number; pliThresholdHours: number; pliValue: number
}
export const ROI_DEFAULTS: RoiInput = {
  n: 10000, seed: 42, hoursLo: 6000, hoursHi: 7200, dtLo: 0.04, dtMode: 0.06, dtHi: 0.09, mechShare: 0.4,
  costMean: 2500, costSd: 300, effMean: 0.55, effSd: 0.1, implMonths: 2, year1Cost: 180000,
  pliShare: 0.4, pliThresholdHours: 400, pliValue: 250000,
}

export function roiSim(i: RoiInput) {
  const r = rng(i.seed)
  const net = new Float64Array(i.n)
  const payback: number[] = []
  for (let k = 0; k < i.n; k++) {
    const hours = i.hoursLo + (i.hoursHi - i.hoursLo) * r()
    const dt = hours * triangular(r, i.dtLo, i.dtMode, i.dtHi)
    const eff = Math.min(0.85, Math.max(0.3, i.effMean + i.effSd * normal(r)))
    const saved = dt * i.mechShare * eff * ((12 - i.implMonths) / 12)
    const cost = i.costMean + i.costSd * normal(r)
    const pli = dt > i.pliThresholdHours && r() < i.pliShare ? i.pliValue : 0
    const gross = saved * cost + pli
    net[k] = gross - i.year1Cost
    if (gross > 0) payback.push((i.year1Cost / gross) * 12)
  }
  const sorted = Array.from(net).sort((a, b) => a - b)
  const pos = sorted.filter((x) => x > 0).length / i.n
  return {
    net: sorted,
    pPositive: pos,
    meanNet: mean(sorted),
    p10: quantile(sorted, 0.1), p50: quantile(sorted, 0.5), p90: quantile(sorted, 0.9),
    medianPayback: median(payback),
  }
}

// ---------- Options (Game-Theoretic-Options-Trading-Engine, corrected) ----------
const erf = (x: number) => {
  // Abramowitz–Stegun 7.1.26
  const t = 1 / (1 + 0.3275911 * Math.abs(x))
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)
  return x >= 0 ? y : -y
}
export const N = (x: number) => 0.5 * (1 + erf(x / Math.SQRT2))
export const npdf = (x: number) => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI)

export function bs(S: number, K: number, T: number, r: number, sigma: number) {
  const sq = Math.sqrt(T)
  const d1 = (Math.log(S / K) + (r + 0.5 * sigma ** 2) * T) / (sigma * sq)
  const d2 = d1 - sigma * sq
  const disc = Math.exp(-r * T)
  return {
    call: S * N(d1) - K * disc * N(d2),
    put: K * disc * N(-d2) - S * N(-d1),
    deltaCall: N(d1), deltaPut: N(d1) - 1,
    gamma: npdf(d1) / (S * sigma * sq),
    vega: (S * npdf(d1) * sq) / 100, // per 1 vol point
    // full theta per year (the repository omitted the interest term), shown per day
    thetaCall: (-(S * npdf(d1) * sigma) / (2 * sq) - r * K * disc * N(d2)) / 365,
    thetaPut: (-(S * npdf(d1) * sigma) / (2 * sq) + r * K * disc * N(-d2)) / 365,
  }
}

export type Strategy = 'long-call' | 'long-put' | 'straddle' | 'iron-condor'
export type Leg = { type: 'call' | 'put'; K: number; qty: number; premium: number }

export function legs(strategy: Strategy, S: number, K: number, width: number, T: number, r: number, sigma: number): Leg[] {
  const p = (type: 'call' | 'put', k: number) => (type === 'call' ? bs(S, k, T, r, sigma).call : bs(S, k, T, r, sigma).put)
  const leg = (type: 'call' | 'put', k: number, qty: number): Leg => ({ type, K: k, qty, premium: p(type, k) })
  switch (strategy) {
    case 'long-call': return [leg('call', K, 1)]
    case 'long-put': return [leg('put', K, 1)]
    case 'straddle': return [leg('call', K, 1), leg('put', K, 1)]
    case 'iron-condor': // sell put K−w, buy put K−2w, sell call K+w, buy call K+2w
      return [leg('put', K - 2 * width, 1), leg('put', K - width, -1), leg('call', K + width, -1), leg('call', K + 2 * width, 1)]
  }
}

export function payoffAt(ls: Leg[], ST: number) {
  return ls.reduce((s, l) => s + l.qty * ((l.type === 'call' ? Math.max(ST - l.K, 0) : Math.max(l.K - ST, 0)) - l.premium), 0)
}
