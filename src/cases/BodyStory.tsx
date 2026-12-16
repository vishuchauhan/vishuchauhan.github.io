const ledger = [
  ['Observed', 'Something the patient noticed directly', '“A lump appeared after push-ups.”'],
  ['Assumed', 'An explanation nobody has confirmed', '“Probably a pulled muscle.”'],
  ['Confirmed', 'Backed by a clinician or a document', 'A visit note or test result'],
]

export default function BodyStory() {
  return (
    <div className="case case--product">
      <div className="prose">
        <h2>The story gets lost between visits</h2>
        <p>A patient notices a change and sees a clinician weeks later. By then they cannot recall the timeline, what the last clinic said, or which explanation was a guess. In a fifteen-minute appointment, that lost story is lost care.</p>
        <p>BodyStory is a patient-side companion that keeps the story intact and hands the next clinician a source-labelled <em>60-second health story</em>.</p>

        <h2>Separate what was seen from what was guessed</h2>
        <p>Every entry goes into an evidence ledger with its source and status. Corrections create revisions instead of overwriting, so the history stays honest.</p>
      </div>

      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Status</th><th>Meaning</th><th>Example</th></tr></thead>
          <tbody>{ledger.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>

      <div className="grid-2 case__split">
        <div className="prose">
          <h3>AI may record only what it can quote</h3>
          <p>Claude extracts structured fields from what the patient writes, and every field must come with the exact words it was taken from. If the quote is not a verbatim part of the patient's text, the field is dropped. A rule-based extractor takes over when no AI key is configured.</p>
        </div>
        <div className="prose">
          <h3>Urgency is decided by fixed rules, never by AI</h3>
          <p>Care-level guidance comes from deterministic, negation-aware rules. “No blood in urine” does not trigger the blood-in-urine rule. A lump that is growing, or has persisted more than 14 days, prompts evaluation.</p>
        </div>
      </div>

      <div className="prose">
        <h2>Privacy by design</h2>
        <ul>
          <li>Session tokens are stored hashed, and every query is scoped to one profile.</li>
          <li>Share links for clinicians hold a snapshot and expire after between one hour and seven days.</li>
          <li>Searching for care sends only the type of care and a location.</li>
        </ul>

        <h2>Status and limits</h2>
        <p>A working prototype built with Next.js, React, TypeScript and SQLite, with 44 unit and integration tests and an end-to-end Playwright suite. It uses synthetic demo patients only. Its health content was written for the demo and has not been clinically reviewed, so it is <strong>not a medical device and not medical advice</strong>. I built and published it with AI coding assistance (Claude Code). The five-minute demo video is linked below.</p>
      </div>
    </div>
  )
}
