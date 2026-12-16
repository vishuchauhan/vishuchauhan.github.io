# Agent log

A record of the AI-assisted development of this site. Agent: Claude (Anthropic), Opus 5.5, working in a cloud workspace with shell, browser automation (Playwright with Chrome) and GitHub read access. Direction, content decisions and review: Vishu Chauhan.

## Session 1: 2026-12-16 (Central time, from about 11:40)

### Prompt (summary of my brief)
Build my professional portfolio end to end: research my GitHub, review the IBC final deck (supplied as a PDF), use available AviLux context, and build a distinctive, academically complete portfolio. The site needs Recruiter Mode and an Interactive Decision Lab, with no photograph in round 1. Do not modify existing repositories or publish confidential material. Stop after the first functional version for my review.

### What the agent did
1. **Discovery**
   - Read all 25 pages of the IBC deck.
   - Retrieved stored context on IBC, the Disruption Lab (AviLux), BDI 513, hackathons and coursework. There was little AviLux detail available.
   - Listed my 18 repositories (17 public) and cloned them read-only.
2. **Research subagents.** Two parallel research agents analyzed the repositories: one for supply-chain and AI work, one for quant and finance work. Each wrote a structured note per repository covering method, verified numbers with file paths, attribution, assets, demo potential and confidentiality. They re-ran test suites in temporary copies. The notes are kept outside this public repository.
3. **Key findings that changed the content**
   - **Iterations:** CapexAlpha appears as three repositories (v1, v2, v3), so it is shown as one case study. `alpha-discovery-engine` is an empty stub matching the later microstructure engine, so it was folded in.
   - **README claims with no file behind them** were excluded:
     - the 73% ROI figure in the Augury deck (the model gives 60.5%);
     - the microstructure engine's V10 results;
     - the expiry engine's 74.19% win rate, which comes from random draws.
   - **Negative results** (oil signal collapse, GNN losses, gamma field p = 0.77) are presented honestly in a research format.
   - **Security issue found:** an exposed third-party API key in two older repositories. It was reported to Vishu privately, not reproduced here, and the repositories were not modified.
4. **Visual assets**
   - Captured real screenshots by running the OmniPart RECON offline app and the Reorder Autopilot report script, both in temporary copies.
   - Converted repository charts to WebP.
5. **Design.** Wrote a design plan (drafting-paper palette, machinist layout-blue accent, Archivo and Source Serif, title-block device) and checked it against common generic defaults before building. See `DESIGN_DECISIONS.md`.
6. **Build**
   - React and TypeScript with Vite; 14 case studies in three formats (consulting, product, research).
   - Recruiter Mode with a transparent ranking.
   - Four Decision Lab demos ported from project code, with unit tests that reproduce each project's numbers.
   - Route prerendering for GitHub Pages.
7. **Testing.** 4 unit and 32 end-to-end tests; overflow and selector issues were found and fixed. See `TEST_REPORT.md`.
8. **Corrections made while writing**
   - Removed invented interview personas from the IBC case draft.
   - Softened unverified contribution claims (OmniPart, oil study) pending my confirmation.
   - Corrected the "48.7% without PLI" wording: it is the rate among non-PLI plants, not the result of re-running with PLI switched off.

### Tools
Shell, Read and Write, PDF reading, memory lookup, GitHub (clone only), Playwright with Chrome, PIL, two research subagents, and a palette validator for chart colors.

### Status at end of session
Round 1 is complete locally and committed. Next: my review, photograph and feedback (round 2). Deployment is blocked until the public repository `vishuchauhan.github.io` exists.

---


## Session 2: 2026-12-16 (Round 2, from about 12:16 Central)

### Feedback received (from Vishu's Round 2 brief)
- Integrate the professional photograph in an editorial layout; not a circle; natural appearance; optimized.
- Corrections: MBA (Business Economics, Finance & Analytics, University of Delhi, graduated June 2026); Maruti Suzuki Assistant Manager, Jul 2022 – Jul 2024; MS Business Analytics expected Dec 2027; BodyStory was the Patient-Centered Health Make-a-Thon project; keep Chicago LEAD / CGI.
- OmniPart RECON: ownership of methodology, modeling, architecture, implementation, benchmarking, validation and app design, acknowledging the two-person hackathon entry.
- Oil study: do not name teammates; state that it was a team academic project and separate individual contributions.
- Illinois Business Consulting: do not name the client (describe it as a Fortune 500 industrial manufacturer); do not publish the funnel counts or internal findings; remove the name from files, routes, metadata, docs and Git history.
- Four résumé versions (Business Analyst default, Consulting, Data Analyst, Supply Chain) in a selector tied to Recruiter Mode, with the phone number removed and no recoverable redaction; supplement experience with Enactus, E-Cell and Growth Coach.
- Design: premium portfolio, stronger homepage hierarchy, clearer separation of experience, consulting, projects and research; no extra animation, gradients or skill percentages.
- Host on GitHub directly if possible, only after the confidentiality audit.

### What changed
- Homepage: headline and body left, portrait plate right (three WebP sizes, 15–45 kB each), a facts strip, then the career route.
- Experience page split into Professional, Consulting and client work, Leadership and Education, built from the résumé versions.
- IBC case study rewritten as a method-only page; file, slug, route, copy and docs renamed; Git history rewritten before any push (see PROGRESS.md).
- Résumé center on Contact and in Recruiter Mode; the closest version is recommended per role.
- Résumé PDFs: header line redacted with true content removal, rebuilt without the phone number, links re-added; metadata cleared.


### Session 2, continued (12:44 Central)
- Feedback: remove team size, funnel counts, criteria and industry findings from all four résumé PDFs; keep university email primary; deploy via GitHub.
- Résumé IBC bullets rewritten as nonconfidential responsibilities; previews regenerated; text layer and raw bytes re-checked for the phone number and removed figures.
- Deployment: the remote sandbox cannot use the GitHub CLI installed on Vishu's laptop (its token is invalid and the desktop shell is a separate Linux VM), so a git bundle and PowerShell commands were provided for him to run locally. No push has been made by me.

## Session 3: 2026-12-16 (Round 3, from about 16:09 Central)

### Feedback received (Vishu's Round 3 brief, after reviewing the deployed site on desktop and his phone)
- Mobile menu broken: tapping Menu changes the button to Close, but only part of the Consulting link shows, the panel is clipped and the homepage shows through (screenshot supplied).
- Footer sentence about React, AI assistance and ACCY 593 reads like a university assignment; replace with a personal philosophy, keep disclosures on the credits page and in the documentation.
- Site is too text-heavy and reads like an academic directory; wants project evidence, a showcase, a distinctive consulting page, visual research previews, a useful default Recruiter view, a more professional Decision Lab, less empty space above the hero, a more proportionate portrait and a verified evidence strip.

### What changed
- Mobile navigation: confirmed the cause. The sticky header had a backdrop filter, which makes it the containing block for fixed-position descendants, so the nested panel was sized and clipped to the header. Fix: the panel is now a sibling of the header (no filtered ancestor), the header is opaque, and the panel uses dvh and scrolls. Focus moves into the panel, Escape closes and returns focus, the page behind is inert and scroll-locked, and it closes on desktop width. 11 regression tests cover 320, 375, 390, 430, 768 and 1024 px, a short viewport, navigation and Escape.
- Footer: philosophy line, © 2026, email, LinkedIn, GitHub, résumé and a Site credits link. Credits page (route unchanged) keeps the AI-use disclosure and the course context.
- Homepage: tighter top spacing, smaller portrait, no repeated name, evidence strip (80%, 100+, 1,000+, all from the résumés and labelled as not simulated), four featured projects with real project images. Reorder Autopilot is featured in place of ShiftSense because ShiftSense has no captured visual in the repository.
- Consulting page: three engagement rows with approach diagrams and my contribution. Research page: question, method, finding and limits for three studies with their own charts. Recruiter Mode opens on Business Analytics with four projects, reasons, résumé and contact actions. Decision Lab: reset control, clearer controls and readouts; formulas untouched.
- Wording: defensive client-confidentiality sentence replaced; header and wordmark label fixed for accessibility; research accent colour darkened for contrast.
- Workflow: checkout and setup-node bumped one major version (not verified against a live run).


## Session 4: Round 4, final targeted enhancement (2026-12-16)

Vishu's brief (summarised): the live Round 3 site works; add the overlooked BADM 554 team project from the university GitHub organisation as a full case study (problem, data, method, implementation, real charts, verified findings, implications, his contribution with team attribution, limitations); integrate it into Projects, analytics categories and Recruiter Mode; consider featuring it; check for other projects hosted outside his account; make project counts dynamic; no redesign; base on the published main; deliver a bundle and PowerShell commands that merge by PR number.

What I did:
- Read the repository from the zip Vishu attached (the org repo is private, so it could not be cloned directly): the root README, `shared/` outputs (priority ranking, growth signals, verification results, data contract, reconciliation), the build, verification and analysis scripts, the presentation folder and file-level git authorship.
- Added `/work/illinois-economic-warehouse`, "Which Illinois industries should small-business support target first?". Every number is copied from the team's executed outputs (see CONTENT_SOURCES.md). The chart is drawn by `scripts/make-il-chart.mjs` from `src/content/ilWarehouse.ts`.
- Attribution: three-person team; Vishu's part (BDS pipeline, warehouse build, independent verification, stakeholder SQL and analysis, reconciliation, revisions, presentation build) matches the repository's team table and file history. Teammates are described by role, not named, following the oil-study precedent. The repository is private to the course organisation, so it is not linked.
- New capability "Data warehousing & SQL" added to the Business analytics and Data analytics role lists. The project now appears in the top four for both roles.
- Featured on the homepage in place of Reorder Autopilot (still in Projects and the Decision Lab), so the four featured items cover supply chain, analytics, strategy and finance. New result label: "Independently verified".
- Project and area counts on the home page, Projects page and route metadata now come from `projects.length`.
- Other work outside the personal account: only `uvineet53/drone_profiling` (2020, collaborator access) and the private `DSRS_Submission_Vishu` are visible. Chicago LEAD (CGI) and the automotive diagnostics practicum had no materials available to me. None were added; flagged for Vishu.


## Session 5: Round 5, confidential automotive practicum case (2026-12-16)

Vishu's brief (summarised): add his MSBA business-practicum project on automotive predictive maintenance and diagnostics as a case study under a signed NDA. Refer to the client only as "a global automotive technology company"; publish no client name, vehicles, data, codes, relationships, findings, proprietary methods, screenshots, deliverables or numbers; keep the source files out of the repository and its history; draft the public text for his approval before committing; use only original, clearly synthetic visuals; no redesign.

What I did:
- Reviewed the project files in a private folder outside the repository. Nothing from them was copied into the site or its history.
- Drafted the public text and sent it for approval. Vishu approved it and confirmed every contribution line. The page uses that text, with a generic six-step workflow and a six-node network of invented faults ("Fault A" to "Fault F"), both labelled synthetic.
- I first added a paragraph that was not in the approved draft, then removed it so the page matches the approved text.
- Existing public text conflicted with the NDA standard: the experience entry and all four résumé PDFs carried client figures and specifics. With Vishu's approval, both now use the approved neutral wording. The PDFs were edited with true redaction and their previews regenerated.
- The Round 4 log entry had named the client in one sentence. The current file is corrected. That sentence remains in the already-published Round 4 commit, which was not rewritten (Vishu's no-rewrite rule); flagged to him.
- Integration: Business & data analytics; Recruiter Mode relevance for Supply chain & operations, Business analytics and Data analytics; linked from the existing experience entry (no duplicate); not featured, because the featured cards each show a verifiable result and this case deliberately has none. BADM 554 stays featured.
