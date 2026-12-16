export type Entry = {
  id: string
  org: string
  title: string
  when: string
  where?: string
  points: string[]
  work?: string[]
}

/* Sources: the four résumé versions supplied by Vishu for Round 2 (see CONTENT_SOURCES.md). */
export const professional: Entry[] = [
  {
    id: 'hdfc',
    org: 'HDFC Bank',
    title: 'Project Trainee (Intern)',
    when: 'Jun – Jul 2025',
    where: 'Delhi, India',
    points: [
      'Built Python tools that automate profitability and financial-metric analysis, saving hours of manual reporting.',
      'Built customer segmentation models on a 365-day dataset covering 1,000+ clients, producing three profitability segments for strategic recommendations.',
      'Presented data-backed process recommendations to leadership through interactive dashboards.',
    ],
  },
  {
    id: 'maruti',
    org: 'Maruti Suzuki',
    title: 'Assistant Manager',
    when: 'Jul 2022 – Jul 2024',
    where: 'Haryana, India',
    points: [
      'Led process improvements on an automotive manufacturing floor that cut rejection costs by 80%.',
      'Managed daily operations for 100+ employees, aligning production with strict quality objectives.',
      'Tracked core operational KPIs and built analytical reports that management used to make decisions; led cross-functional teams to resolve bottlenecks.',
    ],
  },
]

export const consulting: Entry[] = [
  {
    id: 'ibc',
    org: 'Illinois Business Consulting, Gies College of Business',
    title: 'Consultant',
    when: 'Fall 2026',
    where: 'Champaign, IL',
    points: [
      'Student consulting team advising a Fortune 500 industrial manufacturer on new commercial applications for its proprietary technology (12 weeks, weekly client meetings).',
      'Contributed to a weighted opportunity-assessment framework, owned industry research for assigned industries, and designed expert personas for primary research.',
    ],
    work: ['ibc-industrial-manufacturer'],
  },
  {
    id: 'disruption-lab',
    org: 'Gies Disruption Lab, Strategy Lab',
    title: 'Deployment Strategist (graduate)',
    when: 'Fall 2026',
    where: 'Champaign, IL',
    points: [
      'Client engagement with a drone-technology startup: research emerging technology ahead of the project team, build evaluation frameworks and write briefs that support client decisions.',
      'Focus areas: drone deployment strategy, commercial viability and business economics.',
    ],
    work: ['avilux-drone-delivery'],
  },
  {
    id: 'lead',
    org: 'Chicago LEAD, applied-AI client program (client: CGI)',
    title: 'Project Team Member',
    when: 'Fall 2026',
    points: [
      'Working with CGI on the question “Which job tasks should AI automate, support or redesign?”, using the insurance claims adjuster role as the case.',
      'Broke the role into 29 job tasks and classified each, separating work AI can handle from work that needs human judgment.',
    ],
  },
  {
    id: 'auto-diag',
    org: 'Client-led MSBA project, global automotive technology company',
    title: 'Student team lead',
    when: 'Sep 2026 – present',
    points: [
      'Lead a student team structuring an open-ended brief into three workstreams (calibration failure risk, fault-code co-occurrence, survival analysis) to forecast component failures.',
      'Rebuilt clean vehicle histories from unreliable keys and invalid timestamps, and defined a repeat-fault proxy target (26% baseline) where no repair labels existed.',
    ],
  },
]

export const leadership: Entry[] = [
  {
    id: 'growth-coach',
    org: 'BUS-401 Growth Group, Gies College of Business',
    title: 'Growth Coach',
    when: 'Aug 2026 – present',
    where: 'Champaign, IL',
    points: ['Coach a 23-student undergraduate group, tracking engagement and progress and giving individual feedback.'],
  },
  {
    id: 'ecell',
    org: 'Entrepreneurship Cell, University of Delhi',
    title: 'Founder and Convenor',
    when: 'Sep 2024 – May 2026',
    where: 'Delhi, India',
    points: ['Founded the department’s first E-Cell; ran seven events reaching 2,000+ students and launched a founder podcast.'],
  },
  {
    id: 'enactus',
    org: 'Enactus Thapar',
    title: 'President and Senior Advisor',
    when: 'Aug 2018 – May 2022',
    where: 'Punjab, India',
    points: ['Led 100+ members to the chapter’s first Nationals, Top 24 of 95+ universities; distributed 70,000+ 3D-printed face shields and produced 18,000+ biodegradable sanitary pads.'],
  },
]

export const education: Entry[] = [
  {
    id: 'msba',
    org: 'University of Illinois Urbana-Champaign, Gies College of Business',
    title: 'MS in Business Analytics',
    when: 'Expected Dec 2027',
    where: 'Champaign, IL',
    points: ['Coursework includes data storytelling (BDI 513), database design and SQL (BADM 554), and analytics website development.'],
    work: ['oil-market-beauty-contest', 'campusatlas'],
  },
  {
    id: 'mba',
    org: 'Department of Business Economics, University of Delhi',
    title: 'MBA, Business Economics (Finance & Analytics)',
    when: 'Graduated June 2026',
    where: 'Delhi, India',
    points: [],
  },
  {
    id: 'be',
    org: 'Thapar Institute of Engineering and Technology',
    title: 'B.E. in Mechanical Engineering',
    when: 'June 2022',
    where: 'Punjab, India',
    points: [],
  },
]

export const hackathons = [
  { name: 'UIUC × Kearney PERLab Entrepreneurship Hackathon', when: 'Nov 2026', work: 'omnipart-recon', note: 'Corporate Track 3, BOM cost linkage. Two-person team entry; I owned the methodology, modeling, architecture, code and benchmark.' },
  { name: '#BuildHybridAI (Firebase AI Logic)', when: 'Nov 2026', work: 'shiftsense', note: 'Hybrid on-device and cloud inference.' },
  { name: 'AWS Agents for Humans', when: 'Sep 2026', work: 'reorder-autopilot', note: 'Professional Agents track.' },
  { name: 'Carle Illinois Patient-Centered Health Make-a-Thon', when: 'Dec 2026', work: 'bodystory', note: 'Interdisciplinary team paired with a patient co-designer.' },
]
