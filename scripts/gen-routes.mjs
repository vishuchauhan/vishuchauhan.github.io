// Builds scripts/routes.json from the content files, so the route list never drifts from the site.
import { writeFileSync } from 'node:fs'
import { projects, projectCountTitle } from '../src/content/projects.ts'
const fixed = [
  ['/about', 'About', 'Mechanical engineer, automotive quality operations, MBA (finance) and MS Business Analytics at Illinois.'],
  ['/experience', 'Experience', 'Consulting roles, automotive operations experience, education and hackathons.'],
  ['/consulting', 'Consulting and strategy', 'Client engagements for an industrial manufacturer and AviLux, and an independent market-entry case.'],
  ['/projects', 'Selected projects', `${projectCountTitle} work items across supply chain, strategy, analytics, AI and finance.`],
  ['/research', 'Quantitative research', 'Finance and market studies written up like working papers, including negative results.'],
  ['/lab', 'Decision Lab', 'Interactive versions of the analytical methods behind my projects.'],
  ['/lab/supplier-slipped', 'Decision Lab: Supplier slipped?', 'Safety stock, reorder point and the stay-or-switch decision when a supplier slips.'],
  ['/lab/will-plants-share', 'Decision Lab: Will plants share?', 'The cooperation game behind sharing failure knowledge across plants.'],
  ['/lab/market-entry', 'Decision Lab: Is market entry worth it?', 'A 10,000-plant Monte Carlo of first-year ROI for predictive maintenance.'],
  ['/lab/options-payoff', 'Decision Lab: Options payoff', 'Black–Scholes prices and expiry payoffs for four options strategies.'],
  ['/recruiter', 'Recruiter Mode', 'Pick the role you are hiring for and see the most relevant work first.'],
  ['/contact', 'Contact and résumé', 'How to reach Vishu Chauhan.'],
  ['/colophon', 'Site credits', 'Sources, attribution, AI assistance and course context.'],
].map(([path, title, description]) => ({ path, title, description }))
const work = projects.map((p) => ({ path: `/work/${p.slug}`, title: p.title, description: p.summary }))
writeFileSync('scripts/routes.json', JSON.stringify([...fixed, ...work], null, 1))
console.log('routes', fixed.length + work.length)
