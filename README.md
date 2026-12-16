# vishuchauhan.github.io

Professional portfolio of **Vishu Chauhan**: MS Business Analytics candidate at the University of Illinois Urbana-Champaign (Gies College of Business), mechanical engineer and MBA (finance focus).

**Narrative:** from the shop floor to the boardroom.

Live site: https://vishuchauhan.github.io/ (once deployed)

This site is also my ACCY 593 graduate personal portfolio assignment, Fall 2026.

## What is here

| Section | Route |
|---|---|
| Home | `/` |
| About | `/about` |
| Professional experience | `/experience` |
| Consulting and strategy | `/consulting` |
| Selected projects (all work items, filterable; the count is computed from `src/content/projects.ts`) | `/projects` |
| Quantitative research | `/research` |
| Case studies | `/work/:slug` |
| Interactive Decision Lab (4 demos) | `/lab`, `/lab/:demo` |
| Recruiter Mode | `/recruiter?role=…` |
| Contact and résumé | `/contact` |
| Sources, attribution, AI use | `/colophon` |

## Stack

- React 19, TypeScript, Vite, React Router. No backend and no external APIs at runtime.
- Hand-built SVG charts and plain CSS with design tokens. No UI or chart libraries.
- Self-hosted variable fonts (Archivo, Source Serif 4; SIL OFL).
- `scripts/prerender-routes.mjs` writes an `index.html` for every route, so direct links and refreshes return 200 on GitHub Pages. It also writes `sitemap.xml`, `robots.txt` and `404.html`.

## Run it

```bash
npm ci
npm test          # unit tests: Decision Lab models reproduce project numbers
npm run build     # type-check, build, prerender routes
npm run preview   # http://localhost:4173
npx playwright test   # end-to-end: every route at 320/390/768/1440 px
```

If Playwright's bundled browser is unavailable, set `CHROME_PATH` to a local Chrome.

## Documentation

- `AGENT_LOG.md`: development sessions, prompts, tools and decisions
- `CONTENT_SOURCES.md`: where every quantitative claim comes from
- `DESIGN_DECISIONS.md`: visual system and the reasons behind it
- `TEST_REPORT.md`: test results
- `RUBRIC_AUDIT.md`: ACCY 593 rubric checklist

## Attribution

Content and project work: Vishu Chauhan, with team credits given on each case study. The site was built with Claude (Anthropic) as an AI coding agent under my direction; see `AGENT_LOG.md` and `/colophon`.
