import type { RoleKey } from './types'

export type Capability = { key: string; name: string; detail: string }

export const capabilities: Capability[] = [
  { key: 'structuring', name: 'Problem structuring', detail: 'Turning an open question into criteria, phases and a decision someone can take.' },
  { key: 'primary-research', name: 'Primary research', detail: 'Designing expert personas and interviews that confirm or rule out a hypothesis.' },
  { key: 'prioritization', name: 'Opportunity prioritization', detail: 'Weighted scoring with explicit criteria and go / no-go gates.' },
  { key: 'engineering-judgment', name: 'Engineering judgment', detail: 'Knowing what fails on a shop floor: wear, tolerances, qualification, BOM changes.' },
  { key: 'deployment', name: 'Deployment strategy', detail: 'Sequencing how a new technology reaches its first customers.' },
  { key: 'financial-modeling', name: 'Financial modeling', detail: 'Revenue builds, unit economics, scenario and sensitivity analysis.' },
  { key: 'simulation', name: 'Simulation', detail: 'Monte Carlo models that show a distribution, not a single point estimate.' },
  { key: 'optimization', name: 'Optimization', detail: 'Exact knapsack allocation of scarce engineering hours, compared with greedy rules.' },
  { key: 'game-theory', name: 'Game theory', detail: 'Payoff matrices, equilibria and incentive design applied to business decisions.' },
  { key: 'procurement', name: 'Procurement analytics', detail: 'Supplier lead-time and price drift, backup-supplier economics, spend attribution.' },
  { key: 'inventory', name: 'Inventory policy', detail: 'EOQ, safety stock under demand and lead-time variability, reorder points.' },
  { key: 'reconciliation', name: 'Data reconciliation', detail: 'Linking records that share no identifier, with confidence ranges and owners.' },
  { key: 'data-engineering', name: 'Data warehousing & SQL', detail: 'Star schemas, data contracts and SQL pipelines that join sources at a defensible grain.' },
  { key: 'econometrics', name: 'Econometrics', detail: 'HAC-robust regression, out-of-sample R², Brier scores, sensitivity tests.' },
  { key: 'validation', name: 'Validation discipline', detail: 'Blind test sets, independent re-computation and reporting results that did not hold up.' },
  { key: 'quant', name: 'Quantitative research', detail: 'Factor construction, regime models, backtests and a critical eye on their flaws.' },
  { key: 'ml', name: 'Machine learning', detail: 'Graph neural networks, hidden Markov models, text extraction with spaCy.' },
  { key: 'ai-guardrails', name: 'Guardrailed AI', detail: 'LLMs that may only record what they can quote, with numbers and safety left to code.' },
  { key: 'product', name: 'Working products', detail: 'Shipping usable tools: offline apps, PWAs, tested engines, live sites.' },
  { key: 'storytelling', name: 'Data storytelling', detail: 'Charts and decks where every number traces back to a source.' },
]

export const capByKey = Object.fromEntries(capabilities.map((c) => [c.key, c]))

export type Role = {
  key: RoleKey
  name: string
  pitch: string
  /** capabilities this role cares about, most important first */
  wants: string[]
  /** experience ids to surface */
  experience: string[]
}

export const roles: Role[] = [
  {
    key: 'supply',
    name: 'Supply chain & operations',
    pitch: 'Two years managing automotive manufacturing operations, then tools that link BOMs to spend and flag supplier drift before it becomes a stock-out.',
    wants: ['procurement', 'inventory', 'reconciliation', 'engineering-judgment', 'optimization', 'validation'],
    experience: ['maruti', 'ibc'],
  },
  {
    key: 'consulting',
    name: 'Management & strategy consulting',
    pitch: 'A client engagement for a Fortune 500 industrial manufacturer, a deployment-strategy role at the Disruption Lab, and market-entry modeling I can defend line by line.',
    wants: ['structuring', 'primary-research', 'prioritization', 'financial-modeling', 'storytelling', 'engineering-judgment'],
    experience: ['ibc', 'disruption-lab', 'maruti'],
  },
  {
    key: 'ba',
    name: 'Business analytics',
    pitch: 'Analysis that ends in a decision: costed options, ranked opportunities, and dashboards whose numbers are independently re-checked.',
    wants: ['storytelling', 'validation', 'reconciliation', 'data-engineering', 'prioritization', 'financial-modeling', 'simulation'],
    experience: ['msba', 'ibc', 'maruti'],
  },
  {
    key: 'ds',
    name: 'Data analytics & data science',
    pitch: 'Out-of-sample testing, HAC-robust inference and blind benchmarks, plus the habit of reporting the result that didn’t hold.',
    wants: ['econometrics', 'validation', 'data-engineering', 'ml', 'simulation', 'reconciliation', 'storytelling'],
    experience: ['msba'],
  },
  {
    key: 'finance',
    name: 'Finance & risk analytics',
    pitch: 'An MBA with a finance focus, unit-economics and Monte Carlo modeling, and a spring of quantitative research on Indian and US markets.',
    wants: ['financial-modeling', 'econometrics', 'quant', 'simulation', 'game-theory', 'validation'],
    experience: ['mba', 'msba'],
  },
  {
    key: 'ai',
    name: 'AI & product development',
    pitch: 'Four working AI prototypes built on one rule: the model structures and explains, while code computes the numbers and makes the safety calls.',
    wants: ['ai-guardrails', 'product', 'validation', 'optimization', 'reconciliation', 'ml'],
    experience: ['msba', 'disruption-lab'],
  },
]
