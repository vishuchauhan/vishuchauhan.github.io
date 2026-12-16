import { useMemo, useState } from 'react'

const W = 640, H = 300, M = { t: 16, r: 16, b: 38, l: 64 }
const iw = W - M.l - M.r, ih = H - M.t - M.b

function ticks(lo: number, hi: number, n = 5) {
  const step0 = (hi - lo) / n
  const mag = 10 ** Math.floor(Math.log10(step0))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= step0) ?? step0
  const out: number[] = []
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(+v.toFixed(10))
  return out
}

/** Histogram with a reference line at zero. Single series, so no legend. */
export function Histogram({ values, bins = 40, fmt, refLabel }: { values: number[]; bins?: number; fmt: (x: number) => string; refLabel: string }) {
  const [hover, setHover] = useState<number | null>(null)
  const { lo, hi, counts, max } = useMemo(() => {
    const lo = values[0], hi = values[values.length - 1]
    const counts = new Array(bins).fill(0)
    for (const v of values) counts[Math.min(bins - 1, Math.floor(((v - lo) / (hi - lo)) * bins))]++
    return { lo, hi, counts, max: Math.max(...counts) }
  }, [values, bins])
  const x = (v: number) => M.l + ((v - lo) / (hi - lo)) * iw
  const y = (c: number) => M.t + ih - (c / max) * ih
  const bw = iw / bins
  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Histogram of ${values.length.toLocaleString()} simulated outcomes from ${fmt(lo)} to ${fmt(hi)}`}>
      {ticks(0, max, 4).map((t) => <g key={t}><line x1={M.l} x2={W - M.r} y1={y(t)} y2={y(t)} stroke="var(--rule-soft)" /><text x={M.l - 8} y={y(t) + 4} textAnchor="end">{t.toLocaleString()}</text></g>)}
      {counts.map((c, i) => {
        const x0 = M.l + i * bw
        const binLo = lo + (i / bins) * (hi - lo)
        return (
          <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <rect x={x0} y={M.t} width={bw} height={ih} fill="transparent" />
            <rect x={x0 + 1} y={y(c)} width={Math.max(bw - 2, 1)} height={M.t + ih - y(c)} rx={1.5} fill={binLo + (hi - lo) / bins <= 0 ? 'var(--graphite)' : 'var(--layout)'} opacity={hover === null || hover === i ? 1 : 0.55} />
          </g>
        )
      })}
      {lo < 0 && hi > 0 && <g><line x1={x(0)} x2={x(0)} y1={M.t} y2={M.t + ih} stroke="var(--ink)" strokeDasharray="4 3" /><text x={x(0) + 6} y={M.t + 12} style={{ fill: 'var(--ink)' }}>{refLabel}</text></g>}
      <line x1={M.l} x2={W - M.r} y1={M.t + ih} y2={M.t + ih} stroke="var(--ink)" />
      {ticks(lo, hi, 5).map((t) => <text key={t} x={x(t)} y={H - 14} textAnchor="middle">{fmt(t)}</text>)}
      {hover !== null && (() => {
        const a = lo + (hover / bins) * (hi - lo), b = lo + ((hover + 1) / bins) * (hi - lo)
        const tx = Math.min(Math.max(M.l + hover * bw, M.l), W - M.r - 190)
        return <g pointerEvents="none"><rect x={tx} y={M.t + 4} width={190} height={38} rx={3} fill="var(--ink)" /><text x={tx + 8} y={M.t + 20} style={{ fill: '#fff' }}>{fmt(a)} to {fmt(b)}</text><text x={tx + 8} y={M.t + 35} style={{ fill: '#fff' }}>{counts[hover].toLocaleString()} plants</text></g>
      })()}
    </svg>
  )
}

/** Payoff line with zero line, spot marker and crosshair tooltip. */
export function PayoffChart({ xs, ys, spot, fmtX, fmtY }: { xs: number[]; ys: number[]; spot: number; fmtX: (x: number) => string; fmtY: (y: number) => string }) {
  const [hi, setHi] = useState<number | null>(null)
  const lo = Math.min(...ys, 0), top = Math.max(...ys, 0)
  const pad = (top - lo) * 0.08 || 1
  const y0 = lo - pad, y1 = top + pad
  const x = (v: number) => M.l + ((v - xs[0]) / (xs[xs.length - 1] - xs[0])) * iw
  const y = (v: number) => M.t + ih - ((v - y0) / (y1 - y0)) * ih
  const d = xs.map((v, i) => `${i ? 'L' : 'M'}${x(v).toFixed(1)},${y(ys[i]).toFixed(1)}`).join('')
  const onMove = (e: React.MouseEvent<SVGRectElement>) => {
    const r = (e.currentTarget as SVGRectElement).getBoundingClientRect()
    const fx = (e.clientX - r.left) / r.width
    setHi(Math.round(fx * (xs.length - 1)))
  }
  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Profit or loss at expiry across underlying prices">
      {ticks(y0, y1, 5).map((t) => <g key={t}><line x1={M.l} x2={W - M.r} y1={y(t)} y2={y(t)} stroke="var(--rule-soft)" /><text x={M.l - 8} y={y(t) + 4} textAnchor="end">{fmtY(t)}</text></g>)}
      <line x1={M.l} x2={W - M.r} y1={y(0)} y2={y(0)} stroke="var(--ink)" />
      <line x1={x(spot)} x2={x(spot)} y1={M.t} y2={M.t + ih} stroke="var(--graphite)" strokeDasharray="3 3" />
      <text x={x(spot) + 5} y={M.t + 12}>spot</text>
      <path d={d} fill="none" stroke="var(--layout)" strokeWidth={2} strokeLinejoin="round" />
      {ticks(xs[0], xs[xs.length - 1], 6).map((t) => <text key={t} x={x(t)} y={H - 14} textAnchor="middle">{fmtX(t)}</text>)}
      <rect x={M.l} y={M.t} width={iw} height={ih} fill="transparent" onMouseMove={onMove} onMouseLeave={() => setHi(null)} />
      {hi !== null && (() => {
        const px = x(xs[hi]), py = y(ys[hi])
        const tx = Math.min(px + 8, W - M.r - 150)
        return <g pointerEvents="none"><line x1={px} x2={px} y1={M.t} y2={M.t + ih} stroke="var(--ink)" strokeWidth={0.75} /><circle cx={px} cy={py} r={4.5} fill="var(--layout)" stroke="var(--sheet)" strokeWidth={2} /><rect x={tx} y={M.t + 20} width={150} height={38} rx={3} fill="var(--ink)" /><text x={tx + 8} y={M.t + 36} style={{ fill: '#fff' }}>At {fmtX(xs[hi])}</text><text x={tx + 8} y={M.t + 51} style={{ fill: '#fff' }}>P&amp;L {fmtY(ys[hi])}</text></g>
      })()}
    </svg>
  )
}
