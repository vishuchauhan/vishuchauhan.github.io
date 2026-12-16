# ACCY 593 rubric audit

Status as of round 1 (2026-12-16, before review). Deadline: Thursday 17 December 2026, 11:59 PM Central.

| Criterion | Points | Status | Evidence | Still to do |
|---|---:|---|---|---|
| About page | 20 | Done (v1) | `/about`: narrative, facts, how I work, targets | Add photograph; confirm degree titles |
| At least eight valid work items | 40 | Done: 15 items (Round 4) | `/projects`; each has a title, description, "my part" and the work shown directly (screenshots, charts, tables, formulas) | Vishu to confirm contribution wording on team items |
| At least three in analytics, business, technology or design | (req.) | Done: all 15 | Categories on `/projects` | — |
| Professional polish | 80 | v1 | Custom design system, real visuals, consistent layout | Round 2 and 3 refinements from feedback |
| Thoroughness | 40 | v1 | Case studies cover problem, method, results, limits and attribution | Deepen AviLux once Vishu supplies public-safe details |
| Accuracy and attribution | 20 | v1 | `CONTENT_SOURCES.md`, `/colophon`, team credits and AI-use notes on each case | Vishu review of flagged items (see below) |
| Desktop and mobile compatibility | 10 | Tested | 320–1440 px, no overflow (`TEST_REPORT.md`) | Re-test on the live site |
| Design improved over several rounds | 10 | Round 1 of 3 | `DESIGN_DECISIONS.md` | Rounds 2 and 3 after real feedback |
| Commit and pull request history | 20 | Commits made | `git log` | Push to GitHub; use pull requests for rounds 2 and 3 |
| Public repository and submission | 10 | Blocked | — | Repository `vishuchauhan/vishuchauhan.github.io` must be created; then deploy and set the About URL |

## Items flagged for Vishu's review
1. MBA title: the site says "MBA, finance and analytics focus, Department of Business Economics, University of Delhi".
2. Maruti Suzuki: exact title and dates.
3. OmniPart RECON: wording of your contribution versus Garvit's.
4. Oil study: "author of the extended, published version". Should teammates be named?
5. IBC client: resolved in Round 2. The client is not named and no funnel counts or criteria are published.
6. AviLux: the page is deliberately thin. What may be said publicly?
7. Chicago LEAD / CGI: include or remove?
8. Augury case: the page says the deck's 73% figure was an error and uses 60.5%. Keep that note?
9. BodyStory: was it your Make-a-Thon project? The site does not currently link them.
10. Résumé: supply a PDF if you want it downloadable.

## Round 3 audit (evidence as of 2026-12-16, before submission)
| Criterion | Evidence | Gap |
|---|---|---|
| About page (20) | /about: background, approach, facts, photograph on the home page | Reviewer judgment |
| Work items (40) | 14 items; each has title, description, role and the work shown on the page; 5 consulting/business, 5+ technical/design | Two items (ShiftSense, BodyStory) have fewer images than others |
| Professional polish (80) | Round 3 redesign of the hero, showcase, consulting, research, Recruiter and Lab; Lighthouse 97-100 on checked pages | Not tested in Firefox or Safari; no screen-reader pass |
| Thoroughness (40) | Case studies, limits and sources on every item; CONTENT_SOURCES.md | |
| Accuracy and attribution (20) | Numbers traced to files; client anonymized; team attribution corrected; credits page | Résumé claims come from Vishu and were not independently verified |
| Desktop and mobile (10) | No overflow at 320 px; 11 menu tests; Vishu's phone report drove the menu fix | Only Chrome automated |
| Design iterations (10) | Round 1 (typographic), Round 2 (photo, résumés, experience), Round 3 (menu, footer, showcase), each driven by Vishu's feedback, logged in AGENT_LOG.md | |
| Commit and PR history (20) | 20 commits; Round 3 delivered as a reviewable branch | No pull request existed before Round 3. Open one for round-3 and merge it |
| Public repo and submission (10) | Repo public, Pages live | Submission links are Vishu's to enter |


## Round 4 changes (2026-12-16)

| Criterion | Change |
|---|---|
| Work items (40) | 15 items. New: BADM 554 Illinois economic warehouse, a team course project with a verified recommendation, a data chart, verification and sensitivity tables, limitations and a stated individual contribution. |
| Thoroughness (40) | Analytics now has a data-engineering case (star schema, data contract, independent verification). Counts are computed, so they cannot drift. |
| Accuracy and attribution (20) | Every figure traced to a team output file in CONTENT_SOURCES.md; teammates credited by role; the private course repository is not linked; AI use disclosed. |
| Commit and PR history (20) | Round 4 is a separate branch and pull request on top of the merged Round 3 PR. |


## Round 5 changes (2026-12-16)

| Criterion | Change |
|---|---|
| Work items (40) | 16 items. New: Automotive Predictive Maintenance & Diagnostics Analytics (client practicum, published at NDA-safe scope with Vishu's approval). |
| Accuracy and attribution (20) | Individual contribution confirmed by Vishu; teammates' workstreams acknowledged but not described; illustrative visuals labelled synthetic. Experience entry and résumés no longer carry client figures. |
| Professional polish (80) / desktop & mobile (10) | Case checked at 1440 and 390 px; no overflow at 320 px. |
| Commit and PR history (20) | Round 5 is a separate branch and pull request on top of the merged Round 4 PR. |
