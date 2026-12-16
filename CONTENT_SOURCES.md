# Content sources

Each quantitative claim on the site maps to a file in a public repository, a supplied document, or my own statement. Repositories were cloned read-only on 2026-12-16 and were not modified. Clones were shallow, so commit dates reflect the last upload, not when the work began.

Labels:
- **REAL**: real-world data
- **SYN**: synthetic or planted data
- **SIM**: simulation from stated assumptions
- **IS / OOS**: in-sample or out-of-sample backtest
- **SELF**: stated by Vishu (profile README or conversation)

## Personal and experience

| Claim | Source |
|---|---|
| Two years in quality operations at Maruti Suzuki; teams of 100+ | SELF: `vishuchauhan/vishuchauhan` README |
| B.E. Mechanical, Thapar Institute; MBA, Department of Business Economics, University of Delhi; MSBA Foundation track, Illinois, from Fall 2026 | SELF |
| MBA described as "finance and analytics focus" | SELF: profile README says "MBA in Finance & Analytics". **Needs Vishu's confirmation of the exact degree title.** |
| IBC Consultant, role and workstreams | SELF; résumé versions |
| Disruption Lab Deployment Strategist, AviLux | SELF |
| Chicago LEAD with CGI; claims-adjuster role focus | SELF. **Needs confirmation that this may be public.** |
| Email, LinkedIn | Public profile README |

## Consulting

| Claim | Source |
|---|---|
| IBC engagement: 12 weeks, weekly client meetings, method | Résumé versions supplied for Round 2. The client deck is confidential and is not used for any public figure, count or name. |
| AviLux topics (strategy, market, deployment, viability, pricing, targeting, operational economics) | SELF (project brief) |
| Augury India: Monte Carlo P(positive) 60.5%, mean net $68,954, median payback 10.8 months; 48.7% and 12.1 months among non-PLI plants (n = 7,700) | SIM: `GTM_Consulting_Project/data/monte_carlo_results.csv`, recomputed independently on 2026-12-16 |
| Augury unit economics (LTV, LTV:CAC, CAC payback), revenue $1.08M / $2.52M / $5.40M | SIM: `financial_model.xlsx` formulas, recomputed by hand (no cached values in the file) |
| The deck's "73%" claim is an error | Not supported by any file. The site uses 60.5%. |

## Products

| Claim | Source |
|---|---|
| OmniPart benchmark table (precision, recall, F1, false links for companies A, B, C) | SYN: `omnipart-recon/app/bundle.json` → `benchmark` |
| OmniPart 18 tests pass; stress grid 15 of 16 | `tests/` re-run 2026-12-16; `bundle.json` → `stress` |
| OmniPart screenshots ($4.12M spend, 99.0% coverage, mystery motor at 0.11) | Captured from the repository's offline `index.html` |
| ShiftSense benchmark (accuracy, leaks, latency) | `shiftsense/public/benchmark-report.json` (real model runs on 12 SYN notes) |
| ShiftSense 67/67 tests, 4/4 families, 100% purity, knapsack 200/200 | Deterministic suite re-run 2026-12-16 |
| Reorder Autopilot: 3/3 detected, 0 false alarms, z-scores, 728 units, $758, $4,937 | SYN: `tests/test_reorder_signal.py` and `src/pipeline.py`, re-run 2026-12-16. Screenshot from running `src/report.py` in a temporary copy. |
| CampusAtlas: 35,442 rows, Davis $889,000, Illinois +7.55%, 7-day median, $81.5M record, 32.8% | REAL: `tests/expected.json` (pandas) |
| CampusAtlas: 1,335/1,335 checks; 93 browser checks | `tests/compare.mjs` re-run 2026-12-16; `tests/browser_qa_report.json` |
| CampusAtlas Decision Studio example (2,282 of 3,017; +282) | Repository screenshot `docs/design/r4-after/studio-desktop.png` |
| BodyStory: 44 unit/integration tests | Count of tests in `tests/unit` matches the README. Not re-run (needs Node 24). |

## Research

| Claim | Source |
|---|---|
| Oil: 651 weeks, sample audit, +9.19 → −0.57 pp, CI and p | REAL: `analysis/sample_audit.csv`, `analysis/Verification/original_sensitivity.csv`, `analysis/sensitivity.csv` |
| Oil OOS R² table; Brier 0.2503 | `analysis/oos_metrics.csv`, `analysis/reversal_metrics.csv` |
| Oil regime table | `analysis/combined.csv` |
| Oil: 13 of 13 headline numbers re-checked | README (notebook §21) |
| CapexAlpha v3: growth 2.29 vs 1.78; Sharpe ≈1.22 vs ≈0.85; volatility; maximum drawdown | IS: computed from `capex_alpha-quant_model/output/final_capex_results.xlsx`, sheet Performance |
| Microstructure: +13.8% vs SPY +66.5%; drawdown ≈11% vs ≈25% | IS (V8): `results/portfolio_performance.csv`. The README's V10 numbers are **not** used; there is no committed file behind them. |
| Expiry gamma: S* 24,262.31; p = 0.767; R² = 0.0002; 2 of 28 expiries; ₹923 | REAL, IS: `notebooks/01_data_exploration.ipynb` saved outputs. The README's 74.19% win rate is a random simulation and is **not** used. |
| Supply-chain GNN: lost money out of sample | OOS: equity-curve PNGs in `notebooks/`, read visually. No numeric file exists, so no number is quoted. |
| Regime dashboard: S&P Sharpe 0.17 | IS: screenshot `Screenshot 2026-03-19 203408.png` |

## Course project: BADM 554 warehouse (Round 4)

Source: the team repository `Business-Analytics-at-Gies/badm554-f26-an1-t04` (private course organisation; read from the zip Vishu supplied, last commit 2026-12-10).

| Claim on the site | Source file |
|---|---|
| Recommendation (NAICS 62 and 72), decision rule, 14 of 19 qualifying sectors, all chart values | `shared/priority_industries.csv`, `shared/final_stakeholder_query.sql`, README "Final answer" |
| 14 of 19 sectors in the original M6 CSV; the five missing sectors; counterfactual top two (Manufacturing, Wholesale) | README "What changed since Module 6" and "Why the validation mattered" |
| 110 checks, 95 derived values, 361 and 513 value comparisons, 5 of 5 synthetic tests, 19-row NULL mismatch and fix | `shared/verification-results.txt`, README "Validation and quality assurance" |
| Sensitivity table | README "Sensitivity analysis" |
| Manufacturing employment by source; NAICS 55 gap of 71.06 | `shared/reconciliation.md`, README "Cross-source reconciliation" |
| BigQuery ~84% fewer bytes processed, bytes billed unchanged | README "BigQuery cost and performance" |
| Vishu's contribution | README team table; git authorship of `build_warehouse.py`, `verify_warehouse.py`, `final_analysis.py`, `final_stakeholder_query.sql`, `reconciliation.md`, `presentation/build_presentation.js` |
| AI use | README "AI attribution", `shared/presentation/ai-attribution.md` |

Not published: teammates' names and NetIDs, instructor feedback and grades, the individual feedback memo, the presentation files and the BigQuery project ID.

## Images

All images are my own project outputs: repository charts and screenshots, or captures made by running the public repositories. No stock or third-party images. Client logos and deck images are not used.

## Not published (confidential or private)

- The IBC final deck and every client-specific finding.
- Research notes produced while building the site, which stay outside this repository.
- The CampusAtlas raw dataset, which includes street addresses. Only aggregates appear.


## Client practicum: automotive predictive maintenance (Round 5)

All public text on `/work/automotive-predictive-maintenance`, in the Experience entry and in the résumé bullets is the wording Vishu approved on 2026-12-16. No figure, chart, file or term from the project materials is used. The two diagrams are original and drawn from invented data.
