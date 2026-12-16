# Agent log

A record of the AI-assisted development of this site. Agent: Claude (Anthropic), Opus 5.5, working in a cloud workspace with shell, browser automation (Playwright with Chrome) and GitHub read access. Direction, content decisions and review: Vishu Chauhan.

## Session 1: 2026-12-16 (Central time, from about 11:40)

### Prompt (summary of my brief)
Build my professional portfolio end to end: research my GitHub, review the IBC the IBC client final deck (supplied as a PDF), use available AviLux context, and build a distinctive, academically complete portfolio. The site needs Recruiter Mode and an Interactive Decision Lab, with no photograph in round 1. Do not modify existing repositories or publish confidential material. Stop after the first functional version for my review.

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
   - Removed invented interview personas from the the IBC client draft.
   - Softened unverified contribution claims (OmniPart, oil study) pending my confirmation.
   - Corrected the "48.7% without PLI" wording: it is the rate among non-PLI plants, not the result of re-running with PLI switched off.

### Tools
Shell, Read and Write, PDF reading, memory lookup, GitHub (clone only), Playwright with Chrome, PIL, two research subagents, and a palette validator for chart colors.

### Status at end of session
Round 1 is complete locally and committed. Next: my review, photograph and feedback (round 2). Deployment is blocked until the public repository `vishuchauhan.github.io` exists.

---
*Rounds 2 and 3 will be logged below with my actual feedback.*
