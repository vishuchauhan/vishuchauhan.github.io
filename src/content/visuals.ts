/* Real project visuals (screenshots and charts produced by the projects themselves) and the
   short, verified statements used by the featured showcase and the research previews. */
export type Visual = { src: string; w: number; h: number; alt: string }

export const visuals: Record<string, Visual> = {
  'omnipart-recon': { src: '/img/omnipart-overview.webp', w: 1440, h: 900, alt: 'OmniPart RECON overview screen showing proposed BOM-to-spend links with value ranges and owners' },
  'reorder-autopilot': { src: '/img/reorder-report.webp', w: 1280, h: 975, alt: 'Reorder Autopilot decision report with a costed stay-or-switch recommendation' },
  'illinois-economic-warehouse': { src: '/img/il-employment-ranking.svg', w: 1200, h: 796, alt: 'Bar chart of 2023 employment increase for the 14 Illinois sectors that passed both growth tests, led by health care and accommodation and food services' },
  'augury-india-gtm': { src: '/img/gtm-roi-distribution.webp', w: 1400, h: 908, alt: 'Histogram of simulated first-year net ROI per plant from the 10,000-run Monte Carlo' },
  'oil-market-beauty-contest': { src: '/img/oil-01_positioning.webp', w: 1400, h: 783, alt: 'Chart of speculative positioning against subsequent WTI crude returns' },
  'expiry-gamma-field': { src: '/img/nse-regression.webp', w: 1200, h: 738, alt: 'Regression of next-15-minute NIFTY moves on modeled dealer hedging force' },
}

export type Featured = { slug: string; problem: string; result: string; resultKind: 'Simulated' | 'Synthetic benchmark' | 'Out-of-sample' | 'Independently verified' }

/** Four flagship items. Results restate the case-study headlines and are labelled by what they are. */
export const featured: Featured[] = [
  { slug: 'omnipart-recon', problem: 'Parts in a bill of materials and the SKUs procurement buys rarely match by name. Finance cannot size the money or route it to an owner.', result: 'F1 0.987 on a blind synthetic company vs 0.781 for name-only matching, with zero false links.', resultKind: 'Synthetic benchmark' },
  { slug: 'illinois-economic-warehouse', problem: 'A state agency must pick which industries get small-business support first. Three federal datasets measure different things and disagree.', result: 'Restoring five sectors missing from an early export changed the top-two recommendation; 110 of 110 independent checks passed.', resultKind: 'Independently verified' },
  { slug: 'augury-india-gtm', problem: 'Is entering India’s industrial-plant market worth it, and for which plants? An independent market-entry case with a phased plan.', result: 'Simulated median payback of 10.8 months; 60.5% chance of positive Year-1 ROI, 48.7% for plants without the subsidy effect.', resultKind: 'Simulated' },
  { slug: 'oil-market-beauty-contest', problem: 'Does extreme speculative positioning predict reversals in WTI crude? 651 weeks of CFTC, EIA and FRED data.', result: 'A +9.19 pp in-sample signal fell to −0.57 pp on the full sample; no model beat the historical mean out of sample.', resultKind: 'Out-of-sample' },
]

export type ResearchPreview = { slug: string; question: string; method: string; finding: string; limit: string }

export const researchPreviews: ResearchPreview[] = [
  { slug: 'oil-market-beauty-contest', question: 'Does extreme speculative positioning predict WTI crude reversals?', method: '651 weeks of CFTC, EIA and FRED data; in-sample signal, then out-of-sample tests against the historical mean.', finding: 'A +9.19 pp in-sample signal fell to −0.57 pp on the full sample. No model beat the historical mean out of sample.', limit: 'One market, weekly data. A team academic project; the extended version is published here.' },
  { slug: 'expiry-gamma-field', question: 'Does dealer hedging pressure on NIFTY weekly expiry predict the next 15 minutes?', method: 'Models hedging pressure as a potential field and regresses the next 15-minute move on its force, over 370 snapshots.', finding: 'Force coefficient p = 0.767, R² = 0.0002: no predictive relationship.', limit: 'Small sample from a limited number of expiries. A null result, reported as one.' },
  { slug: 'capex-alpha', question: 'Can a capex-intensity signal rank Indian large caps?', method: 'Three iterations over six days, with a critical review of each backtest.', finding: 'In-sample Sharpe ≈1.22 vs NIFTY ≈0.85 (2020–23).', limit: 'In-sample only, with look-ahead and universe issues documented. Not evidence of an edge.' },
]
