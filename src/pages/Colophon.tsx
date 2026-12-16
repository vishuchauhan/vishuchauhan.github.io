import { usePageMeta } from '../components/usePageMeta'

export default function Colophon() {
  usePageMeta('Site credits', 'Sources, attribution, AI assistance and technical notes for this portfolio.')
  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Site credits</h1>
        <p className="lede">Sources, attribution, AI assistance and course context.</p>
      </header>
      <div className="prose">
        <h2>Sources</h2>
        <p>Every case study is drawn from my public GitHub repositories, my own consulting work, and course deliverables. Numbers were checked against the files that produced them: result tables, saved notebook outputs, benchmark reports and test runs. Where a repository README quoted a figure that no committed file supports, that figure is left out. The repository behind this site holds a full source register (CONTENT_SOURCES.md) mapping each quantitative claim to its file.</p>
        <h2>Confidential work</h2>
        <p>Client engagements (a Fortune 500 industrial manufacturer through Illinois Business Consulting, and AviLux through the Gies Disruption Lab) are described only at the level of problem, method and my role. No client deliverables, data, scores or recommendations specific to the client are published.</p>
        <h2>Team work</h2>
        <p>Team projects name the team and separate my contribution from the team's. OmniPart RECON was a two-person hackathon entry; the methodology, modeling, architecture, code, benchmark and app design are my work. The oil market study was a team academic project, and the extended version is published with the team's agreement. The Illinois Business Consulting engagement was a team effort.</p>
        <h2>AI assistance</h2>
        <p>I used AI tools throughout, and I say so. Several projects were built with AI coding assistants under my direction, and each case study notes this where it applies. This website was designed and built with Claude (Anthropic) as a coding agent working from my brief. I supplied the direction, content decisions and review. The agent researched my repositories, drafted copy for my approval, and wrote and tested the code. The development log is in the site's repository.</p>
        <h2>Course context</h2>
        <p>This site also serves as my graduate portfolio assignment for ACCY 593 (Fall 2026) at the Gies College of Business.</p>
        <h2>Technical notes</h2>
        <ul>
          <li>React and TypeScript, built with Vite and hosted on GitHub Pages. No backend, analytics trackers or cookies.</li>
          <li>Typefaces: Archivo (Omnibus-Type) and Source Serif 4 (Adobe), both under the SIL Open Font License, self-hosted.</li>
          <li>Charts are hand-built SVG. The Decision Lab models are TypeScript ports of project code, covered by unit tests that reproduce each project's published numbers.</li>
          <li>Images are screenshots and charts from my own projects. The OmniPart RECON and Reorder Autopilot images were captured by running the public repositories.</li>
        </ul>
      </div>
    </div>
  )
}
