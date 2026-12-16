# PROGRESS

Last updated: 2026-12-16, Round 2.

## Completed
- Round 1: full site, 14 work items, Recruiter Mode, Decision Lab, docs, tests (see TEST_REPORT.md).
- Round 2 P0: portrait + homepage composition; education and experience corrections; client anonymized; OmniPart and oil attribution; four résumé PDFs redacted and integrated (Contact page and Recruiter Mode).

## Pending
- P1: refine consulting pages further, Recruiter Mode polish, desktop/mobile sweep, GitHub hosting.
- P2: Lighthouse, accessibility audit, full Playwright run, 250-point rubric audit.
- Round 3: Lighthouse, accessibility, cross-browser checks, design refinement of consulting pages and Recruiter Mode, final rubric audit.

## Architecture notes
- Vite + React + TypeScript; static prerender per route (scripts/prerender-routes.mjs); content in src/content, case studies in src/cases.
- Résumés: public/resume/*.pdf + preview WebP; selector in src/components/ResumeCenter.tsx; role-to-résumé map in src/content/resumes.ts.
- Original unredacted PDFs are never in the repo. Redaction script is kept outside the repo.

## Build and tests
- Round 2: `npm run build` passes (27 routes); 4 unit tests and 34 Playwright tests pass (two new résumé tests added); no horizontal overflow at 320 px on home, about, experience, consulting, contact, recruiter and three case studies. Lighthouse, screen-reader and Firefox/Safari checks not yet run.

## Confidentiality audit
- Client name removed from source, routes, docs and (after rewrite) all commits: see AGENT_LOG.md. Secrets grep of the site: nothing found in Round 1.

## GitHub deployment
- Résumés carry only nonconfidential IBC descriptions.
- Not deployed. The sandbox GH_TOKEN is invalid, `gh` cannot authenticate, and the connected GitHub integration lists no repositories, so the repo `vishuchauhan.github.io` could not be created from this session. Next step: Vishu creates the empty public repo (or grants access); then push `main`, enable Pages (Source: GitHub Actions), set the About URL.

## Resume development
1. `cd` to the repo, `npm ci`, `npm run build`, `npx vite preview --port 4173`.
2. Read this file and AGENT_LOG.md. Do not re-run Round 1 research.
