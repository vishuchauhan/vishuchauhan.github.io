import { qualifying, sensitivity, verification, manufacturingEmployment } from '../content/ilWarehouse'

export default function IllinoisWarehouse() {
  return (
    <div className="case">
      <div className="prose">
        <h2>The decision</h2>
        <p>A small-business program director at a state economic development agency has limited money and staff. Which Illinois industries deserve a closer look first? No single federal dataset answers that. Census Business Dynamics Statistics (BDS) tracks job creation and destruction, BLS Quarterly Census of Employment and Wages (QCEW) tracks employment and wages, and the Census Annual Business Survey (ABS) describes employer firms, revenue and payroll. They measure related but different populations, so the real work is combining them without blurring what each one means.</p>
        <p><strong>Answer:</strong> prioritize <strong>Health Care and Social Assistance (NAICS 62)</strong> and <strong>Accommodation and Food Services (NAICS 72)</strong> for further assessment. Both show positive BDS net job creation and positive QCEW employment growth, and they rank first and second by absolute employment gain among the 14 sectors that pass both tests. This is an industry screen, not a funding allocation.</p>

        <h2>Data and method</h2>
        <ul>
          <li><strong>Shared grain:</strong> one row per two-digit NAICS sector in Illinois in 2023 (key: state × NAICS × year), 19 sectors, chosen because all three sources support it.</li>
          <li><strong>Star schema in DuckDB:</strong> one fact table (19 rows, 27 columns) with state, industry and time dimensions. Source-specific prefixes (bds_, qcew_, abs_) keep each agency’s definition intact instead of forcing a single “employment” number.</li>
          <li><strong>Data contract:</strong> written rules for NULLs and suppressed values, zero denominators, combined codes such as 31-33, unrounded storage and rounding only for presentation.</li>
          <li><strong>Decision rule (SQL):</strong> keep sectors with BDS net job creation &gt; 0 and QCEW year-over-year growth &gt; 0, rank by absolute QCEW employment change, take the top two. ABS firm counts and employees-per-establishment add context.</li>
          <li><strong>Independent verification:</strong> a separate Python script opens the finished warehouse read-only and recomputes every derived value without importing the build code.</li>
        </ul>
      </div>

      <figure className="figure figure--wide">
        <img src="/img/il-employment-ranking.svg" alt="Horizontal bar chart of QCEW employment increase in 2023 for the 14 Illinois sectors that passed both growth tests. Health care and social assistance leads with 34,731 jobs, then accommodation and food services with 21,154; both were missing from the original export. Manufacturing follows with 7,173." loading="lazy" width="1200" height="796" />
        <figcaption>Source: the team’s verified warehouse output (priority_industries.csv). Blue sectors were among the five dropped from the original Module 6 CSV export, including both recommended industries.</figcaption>
      </figure>

      <div className="grid-2">
        <div className="prose">
          <h2>Finding 1: an incomplete export would have changed the answer</h2>
          <p>The first CSV export from the warehouse held 14 of 19 sectors. The five missing ones were educational services, health care, arts and recreation, accommodation and food services, and other services. Applying the same decision rule to only the original 14 sectors would have recommended <strong>Manufacturing and Wholesale Trade</strong>. With complete coverage, it recommends Health Care and Accommodation and Food Services. This comparison is a counterfactual, not a decision anyone actually made, but it shows why completeness checks belong before the recommendation, not after.</p>
          <h2>Finding 2: a check that caught a silent error</h2>
          <p>After the export was fixed, the row counts, column counts and keys all matched the warehouse. A value-level comparison still found 19 rows on each side that did not match: NULLs were not surviving the round trip through CSV. An explicit NULL marker and fixed column types brought both directions to zero mismatches. Matching counts are not proof that the values are right.</p>
        </div>
        <div>
          <div className="prose"><h2>Verification results</h2></div>
          <div className="table-wrap">
            <table className="data">
              <thead><tr><th>Check (final build, Dec 2026)</th><th className="n">Result</th></tr></thead>
              <tbody>{verification.map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="n">{r[1]}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="prose">
        <h2>Finding 3: the answer depends on the objective</h2>
        <p>The ranking rule is a choice, so we tested the alternatives on the same 14 qualifying sectors and handed the director the full ranking rather than only the top two.</p>
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Ranking objective</th><th>First</th><th>Second</th></tr></thead>
          <tbody>{sensitivity.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>

      <div className="grid-2">
        <div className="prose">
          <h2>Reconciling three sources</h2>
          <p>The sources disagree, and the warehouse keeps the disagreement visible. Manufacturing employment differs by about 40,000 jobs across them (table). The team also standardized a shared measure: the first version divided employment by firms in BDS and ABS but by establishments in QCEW, so two new columns now use employment per establishment for both BDS and QCEW. Management of Companies (NAICS 55) still differs by 71 employees per establishment between BDS and QCEW. We documented this and left it unresolved rather than explaining it away.</p>
        </div>
        <div className="table-wrap">
          <table className="data">
            <thead><tr><th>Manufacturing employment, Illinois 2023</th><th className="n">Jobs</th></tr></thead>
            <tbody>{manufacturingEmployment.map((r) => <tr key={r[0]}><td>{r[0]}</td><td className="n">{r[1]}</td></tr>)}</tbody>
          </table>
        </div>
      </div>

      <div className="prose">
        <h2>What the agency should do next</h2>
        <ul>
          <li>Assess workforce needs and financing barriers in the two recommended industries.</li>
          <li>Get firm-size data before naming specific small-business beneficiaries, because these sources do not isolate small firms.</li>
          <li>Check more recent data, eligibility and intervention costs before committing public money.</li>
        </ul>

        <h2>Limitations</h2>
        <ul>
          <li>One state and one year (2023): this describes observed conditions, not a trend or future growth.</li>
          <li>The sources do not identify small businesses specifically, and the grain does not allow county or metro comparisons.</li>
          <li>Nothing here measures the causal effect of a support program.</li>
          <li>Verification proves the warehouse preserves the prepared source values. It does not prove the original government statistics or the upstream ABS unit conversion.</li>
          <li>An earlier BigQuery test cut bytes processed by about 84% by selecting only needed columns, but bytes billed did not change at this table size.</li>
        </ul>

        <h2>My role and the team</h2>
        <p>This was a three-person team project for BADM 554 in the Illinois MS in Business Analytics, Fall 2026. Each member built the pipeline for one source. I built the Census BDS pipeline and then led integration: the warehouse build script, the independent verification script, the stakeholder SQL and final analysis, the reconciliation record and the documentation revisions after instructor feedback. I also produced the final presentation deck, generated with Claude Code from the executed outputs. My teammates built the BLS QCEW pipeline with the state and time dimensions, and the Census ABS pipeline with the industry dimension and the BigQuery evidence. We agreed the shared grain, data contract and interpretation together, and all three of us approved the final recommendation.</p>
        <p>The repository belongs to the course’s GitHub organization and is private, so it is not linked here. The data are public, aggregated federal statistics with no personal records. AI use is disclosed in the project: ChatGPT helped with SQL, verification code and documentation, and Claude Code helped build and audit the presentation. Every figure on this page comes from the team’s executed outputs; all {qualifying.length} qualifying sectors are shown in the chart.</p>
      </div>
    </div>
  )
}
