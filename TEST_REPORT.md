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
Screenshots were reviewed at 1440 px (home, the IBC client case, Decision Lab) and 390 px (home, Decision Lab).

### Not yet tested
- Production deployment on GitHub Pages; this needs the repository to exist.
- Lighthouse scores, Firefox and Safari.
- Screen-reader walkthrough; so far only semantic structure and labels have been checked.
