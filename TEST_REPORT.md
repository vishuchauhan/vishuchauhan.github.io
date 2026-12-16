# Test report

## Round 1: 2026-12-16 (local build, before review)

Environment: Linux, Node 22, Chrome (system install) driven by Playwright 1.66, `vite preview` on port 4173.

### Unit tests: `npm test` (4 of 4 pass)
| Test | Checks |
|---|---|
| Reorder model reproduces the repository report for SKU-1003 | 14.7-day mean, z = 2.94, 728 units safety stock, $758 stay cost, $4,937 switch cost (±$1.5 rounding) |
| Game defaults match ShiftSense | Minimum incentive 7; Prisoner's Dilemma; only equilibrium is both withhold |
| ROI Monte Carlo close to the notebook | 60.8% vs 60.5%; median payback 10.86 vs 10.8 months (different random number stream) |
| Black–Scholes and condor | Put-call parity to 1e-6; condor credit positive; maximum profit at the center strike |

### End-to-end tests: `npx playwright test` (32 of 32 pass)
- **28 route tests** (home plus 27 prerendered routes). Each checks:
  - direct navigation returns HTTP 200 (route refresh works);
  - an `h1` is visible;
  - no horizontal overflow at 320, 390, 768 and 1440 px;
  - every image loads;
  - no console errors, page errors or failed requests.
- **Internal links:** every `a[href^="/"]` on every route resolves to a known route.
- **Mobile menu:** opens at 390 px, navigates and closes.
- **Recruiter Mode:** switching role changes the top item and updates the URL.
- **Decision Lab:** the reorder verdict flips from "Escalate" to "Within normal variation" when lead time and price return to normal; the cooperation game reports a dominant strategy once the incentive exceeds s*.

### Issues found and fixed during testing
| Issue | Fix |
|---|---|
| Horizontal overflow at 320 px on `/contact` (long email in a fixed two-column grid) | Stack on narrow screens; `overflow-wrap: anywhere` |
| Overflow at 320 px on the oil case study (table inside a grid column) | `min-width: 0` on grid children |
| Work index showed default list bullets | Reset list styles on `.parts` |
| The recruiter test read the first item before re-render (flaky) | Assert with an auto-retrying `not.toHaveText` |
| Finance ranking put a flawed backtest first | Relevance of in-sample-only studies lowered from 3 to 2; the oil study now leads |

### Visual review
Screenshots were reviewed at 1440 px (home, IBC case, Decision Lab) and 390 px (home, Decision Lab).

### Not yet tested
- Production deployment on GitHub Pages; this needs the repository to exist.
- Lighthouse scores, Firefox and Safari.
- Screen-reader walkthrough; so far only semantic structure and labels have been checked.

## Round 3 (2026-12-16), actual results
- Unit tests: 4 of 4 pass. Production build: passes, 27 routes prerendered.
- Browser tests (Playwright, system Chrome): 49 of 49 pass. They include 11 mobile-menu regression tests (320, 375, 390, 430, 768, 1024 px; opaque and full-viewport panel; every item present and at least 44 px; short-viewport scrolling; navigation across pages; Escape and focus; closing at desktop width), all route loads, internal links, four résumé downloads, all six Recruiter roles, Decision Lab controls and reset, and featured images.
- Overflow: no horizontal overflow at 320 px on 13 pages checked.
- Lighthouse (mobile preset, local preview): home 100/100/100/100 (performance, accessibility, best practices, SEO); consulting 99/100/100/100; research 99/100/100/100 after a contrast fix; Decision Lab (supplier demo) 88/100/100/100; recruiter, contact and one case study 100/100/100/100. One early home run scored 97 for accessibility because contrast was sampled mid-animation; the route fade was changed to movement only and three later runs scored 100.
- Not performed: Firefox and WebKit (no browsers installed in the sandbox, and downloads are blocked), a screen-reader walkthrough, real-device testing other than Vishu's own phone report, and verification of the updated workflow action versions on GitHub.
- The mobile-menu tests were written against the fixed implementation; they were not run against the broken one.


## Round 4 (2026-12-16), actual results

- Unit tests: 4 of 4 pass.
- Production build: passes, 28 routes prerendered (one new case study).
- Playwright (system Chrome): 51 of 51 pass. That is 49 site tests (one more route, automatically included in the per-route load and overflow test) plus one new test: the BADM 554 case renders its chart and three tables, does not link the private repository, the Projects lede and the home-page link state the live project count, and the case appears in the Business analytics and Data analytics Recruiter views. The 11 mobile-menu tests still pass.
- Lighthouse (mobile) on `/work/illinois-economic-warehouse`: performance 97, accessibility 100, best practices 100, SEO 100.
- Visual check: case page at 1440 px and 390 px, featured card on the home page (screenshots delivered in chat).
- Not run this round: Firefox/WebKit, screen reader.


## Round 5 (2026-12-16), actual results

- Unit tests: 4 of 4 pass. Production build: passes, 29 routes prerendered.
- Playwright (system Chrome): 54 of 54 pass, including two new tests. The automotive case returns 200 on direct load, shows the approved heading, the six-step workflow, the labelled synthetic network and the confidentiality section, and contains no percentages or large counts. It appears in the Supply chain, Business analytics and Data analytics Recruiter views and is linked once from Experience, and BADM 554 is still featured. At 320 px with a trailing-slash direct load, there is no horizontal overflow. The 11 mobile-menu tests and footer test still pass.
- Confidentiality audit: a private term list (kept outside the repository) was checked against every tracked file, the built site and the text layer of all four résumé PDFs. Zero hits in the current tree. In history, the client name appears in one sentence of the Round 4 AGENT_LOG.md, not rewritten.
- Not run: Firefox/WebKit, screen reader, Lighthouse on the new page.
