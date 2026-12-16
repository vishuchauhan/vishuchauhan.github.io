export type Category = 'supply' | 'strategy' | 'analytics' | 'ai' | 'finance'
export type Kind = 'consulting' | 'app' | 'hackathon' | 'research' | 'academic'
export type RoleKey = 'supply' | 'consulting' | 'ba' | 'ds' | 'finance' | 'ai'

export const categoryLabel: Record<Category, string> = {
  supply: 'Supply chain & operations',
  strategy: 'Strategy & consulting',
  analytics: 'Business & data analytics',
  ai: 'AI & machine learning',
  finance: 'Finance & quantitative research',
}

export const kindLabel: Record<Kind, string> = {
  consulting: 'Consulting engagement',
  app: 'Working application',
  hackathon: 'Hackathon prototype',
  research: 'Independent research',
  academic: 'Course project',
}

export const kindTag: Record<Kind, string> = {
  consulting: 'tag--consulting',
  app: 'tag--app',
  hackathon: 'tag--hackathon',
  research: 'tag--research',
  academic: 'tag--academic',
}

export type Project = {
  slug: string
  title: string
  /** one sentence: what it is, in plain words */
  summary: string
  category: Category
  kind: Kind
  period: string
  role: string
  team: string
  stack: string[]
  links?: { label: string; url: string }[]
  /** relevance 0-3 per hiring role, used by Recruiter Mode */
  fit: Partial<Record<RoleKey, number>>
  /** capabilities this item is evidence for (keys into capabilities) */
  evidence: string[]
  /** the one result worth stating up front, with its nature (simulated, synthetic, backtest…) */
  headline?: string
}
