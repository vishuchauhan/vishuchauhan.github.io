import type { RoleKey } from './types'

export type ResumeKey = 'business-analyst' | 'consulting' | 'data-analyst' | 'supply-chain'

export const resumes: { key: ResumeKey; name: string; tagline: string; file: string; preview: string }[] = [
  { key: 'business-analyst', name: 'Business Analyst', tagline: 'SQL and Python analytics, HDFC Bank and Maruti Suzuki experience first, then projects.', file: '/resume/vishu-chauhan-resume-business-analyst.pdf', preview: '/resume/preview-business-analyst.webp' },
  { key: 'consulting', name: 'Consulting', tagline: 'Client engagements first: Illinois Business Consulting, Chicago LEAD, Disruption Lab, then leadership.', file: '/resume/vishu-chauhan-resume-consulting.pdf', preview: '/resume/preview-consulting.webp' },
  { key: 'data-analyst', name: 'Data Analyst', tagline: 'Methods and models up front: anomaly detection, survival analysis, segmentation, data cleaning.', file: '/resume/vishu-chauhan-resume-data-analyst.pdf', preview: '/resume/preview-data-analyst.webp' },
  { key: 'supply-chain', name: 'Supply Chain', tagline: 'Inventory, procurement and BOM-to-spend projects alongside two years of manufacturing operations.', file: '/resume/vishu-chauhan-resume-supply-chain.pdf', preview: '/resume/preview-supply-chain.webp' },
]

export const defaultResume: ResumeKey = 'business-analyst'

/** The closest of the four versions for each career area. */
export const resumeForRole: Record<RoleKey, ResumeKey> = {
  supply: 'supply-chain',
  consulting: 'consulting',
  ba: 'business-analyst',
  ds: 'data-analyst',
  finance: 'business-analyst',
  ai: 'data-analyst',
}
