export type Entry = {
  id: string
  org: string
  title: string
  when: string
  where?: string
  points: string[]
  work?: string[]
}

/* Dates are given only where a source confirms them. See CONTENT_SOURCES.md. */
export const experience: Entry[] = [
  {
    id: 'ibc',
    org: 'Illinois Business Consulting',
    title: 'Consultant',
    when: 'Fall 2026',
    where: 'Champaign, IL',
    points: [
      'Client engagement with a Fortune 500 industrial manufacturer: identified and prioritized new commercial applications for its proprietary technology.',
      'Owned the data-center industry scan and a second scan of HVAC and fire protection; developed expert personas for data-center interviews.',
    ],
    work: ['ibc-industrial-manufacturer'],
  },
  {
    id: 'disruption-lab',
    org: 'Gies Disruption Lab, Strategy Lab',
    title: 'Deployment Strategist (graduate)',
    when: 'Fall 2026',
    where: 'Champaign, IL',
    points: ['Assigned to the drone-delivery engagement with AviLux, a startup with mobile charging technology.'],
    work: ['avilux-drone-delivery'],
  },
  {
    id: 'lead',
    org: 'Chicago LEAD, applied-AI client program',
    title: 'Project team member, CGI engagement',
    when: 'Fall 2026',
    points: ['Project: which job tasks AI should automate, support or redesign. My assigned role focus was the insurance claims adjuster.'],
  },
  {
    id: 'maruti',
    org: 'Maruti Suzuki',
    title: 'Quality operations',
    when: 'Two years',
    points: [
      'Led quality operations in high-volume automotive manufacturing, working across production quality and throughput.',
      'Worked with cross-functional teams of more than 100 people; learned how a defect, a late part or a supplier issue becomes cost.',
    ],
  },
]

export const education: Entry[] = [
  {
    id: 'msba',
    org: 'University of Illinois Urbana-Champaign, Gies College of Business',
    title: 'MS in Business Analytics (Foundation track)',
    when: 'Started Fall 2026',
    points: ['Coursework includes data storytelling (BDI 513), database design and SQL (BADM 554), and analytics website development.'],
    work: ['oil-market-beauty-contest', 'campusatlas'],
  },
  {
    id: 'mba',
    org: 'Department of Business Economics, University of Delhi',
    title: 'MBA, finance and analytics focus',
    when: 'Completed',
    points: [],
  },
  {
    id: 'be',
    org: 'Thapar Institute of Engineering and Technology',
    title: 'B.E. in Mechanical Engineering',
    when: 'Completed',
    points: [],
  },
]

export const hackathons = [
  { name: 'UIUC × Kearney PERLab Entrepreneurship Hackathon', when: 'Nov 2026', work: 'omnipart-recon', note: 'Corporate Track 3, BOM cost linkage. Team Mavericks.' },
  { name: '#BuildHybridAI (Firebase AI Logic)', when: 'Nov 2026', work: 'shiftsense', note: 'Hybrid on-device and cloud inference.' },
  { name: 'AWS Agents for Humans', when: 'Sep 2026', work: 'reorder-autopilot', note: 'Professional Agents track.' },
  { name: 'Carle Illinois Patient-Centered Health Make-a-Thon', when: 'Dec 2026', note: 'Interdisciplinary team paired with a patient co-designer; I joined as a business student.' },
]
