// The scenario arrives as one long plain-text string. Show only the participant-facing
// part: the objective and the algorithm's suggested actions would bias the ratings.
function parse(text) {
  const [, facing = text] = text.split('Student-facing scenario')
  const visible = facing.split('Suggested action options')[0]
  const note = text.match(/^The river, threshold.*$/m)?.[0]
  const [intro, rest = ''] = visible.split('Information available to participants')
  const [facts, task = ''] = rest.split(/Student[’']s task/)
  const cells = facts.split('\n').map((l) => l.trim()).filter(Boolean)
  if (cells[0] === 'Factor') cells.splice(0, 2)
  const rows = []
  for (let i = 0; i < cells.length; i += 2) rows.push([cells[i], cells[i + 1]])
  const lines = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean)
  return { intro: lines(intro).filter((l) => l !== 'Situation'), rows, task: lines(task), note }
}

export default function ScenarioText({ text }) {
  const { intro, rows, task, note } = parse(text)
  return (
    <section className="card">
      <h2>Situation</h2>
      {intro.map((p) => <p key={p}>{p}</p>)}
      {rows.length > 0 && (
        <table>
          <tbody>
            {rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
          </tbody>
        </table>
      )}
      {task.length > 0 && (
        <>
          <h2>Think about these before rating</h2>
          <ul>{task.map((q) => <li key={q}>{q}</li>)}</ul>
        </>
      )}
      {note && <p className="muted">{note}</p>}
    </section>
  )
}
