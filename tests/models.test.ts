import { test } from 'node:test'
import assert from 'node:assert/strict'
import { reorder, SKU1003, game, GAME_DEFAULTS, roiSim, ROI_DEFAULTS, bs, legs, payoffAt } from '../src/lab/models.ts'

test('reorder reproduces the repository report for SKU-1003', () => {
  const r = reorder({ ...SKU1003, z: 1.65, zThreshold: 2 })
  assert.equal(Math.round(r.ltMean * 10) / 10, 14.7)
  assert.equal(r.ltZ.toFixed(2), '2.94')
  assert.equal(Math.round(r.ssNow), 728)
  assert.equal(Math.round(r.stayFull), 758)
  assert.ok(Math.abs(r.switchCost - 4937) < 1.5)
  assert.ok(r.stayIncremental < r.stayFull)
})

test('game defaults match ShiftSense minimum incentive of 7', () => {
  const g = game(GAME_DEFAULTS)
  assert.equal(g.minIncentive, 7)
  assert.equal(g.type, "Prisoner's Dilemma")
  assert.deepEqual(g.pure, ['DD'])
})

test('ROI Monte Carlo is close to the notebook (60.5%, 10.8 months)', () => {
  const s = roiSim(ROI_DEFAULTS)
  console.log('pPos', s.pPositive, 'median payback', s.medianPayback, 'mean', s.meanNet)
  assert.ok(Math.abs(s.pPositive - 0.605) < 0.02)
  assert.ok(Math.abs(s.medianPayback - 10.8) < 0.4)
  const noPli = roiSim({ ...ROI_DEFAULTS, pliShare: 0 })
  console.log('no PLI', noPli.pPositive)
})

test('Black-Scholes put-call parity and condor payoff', () => {
  const S = 22500, K = 22500, T = 0.1, r = 0.06, v = 0.15
  const p = bs(S, K, T, r, v)
  assert.ok(Math.abs(p.call - p.put - (S - K * Math.exp(-r * T))) < 1e-6)
  const ic = legs('iron-condor', S, K, 300, T, r, v)
  const credit = -ic.reduce((s, l) => s + l.qty * l.premium, 0)
  assert.ok(credit > 0)
  assert.ok(Math.abs(payoffAt(ic, K) - credit) < 1e-9)
  assert.ok(Math.abs(payoffAt(ic, K - 1000) - payoffAt(ic, K + 1000)) < 25) // symmetric wings, small skew from pricing
})
