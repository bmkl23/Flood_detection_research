import { useCallback, useEffect, useState } from 'react'
import { getScenarios, sendFeedback, submitScore } from './api.js'
import ScenarioText from './ScenarioText.jsx'
import { Mark, Modal, Waves } from './Ui.jsx'

// Change these if your study uses a different rating scale
const MIN = 1
const MAX = 10
const SCALE = Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i)

const pretty = (name) => name.toLowerCase().replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase())

export default function Experiment({ token, onExpired }) {
  const [scenarios, setScenarios] = useState(null)
  const [index, setIndex] = useState(0)
  const [ratings, setRatings] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2500)
    return () => clearTimeout(timer)
  }, [toast])

  const fail = useCallback((err) => {
    if (err.status === 401) onExpired()
    else setError(err.message)
  }, [onExpired])

  const load = useCallback(() => {
    setError('')
    getScenarios(token).then(setScenarios).catch(fail)
  }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(load, [load])

  if (!scenarios) {
    return error
      ? <div className="card"><p className="error">{error}</p><button className="btn blue" onClick={load}>Try again</button></div>
      : <div className="loading"><div className="spinner" />Loading scenarios…</div>
  }
  if (!scenarios.length) return <div className="card">No scenarios are available right now.</div>
  if (index >= scenarios.length) return <Feedback token={token} fail={fail} error={error} setError={setError} />

  const scenario = scenarios[index]
  const complete = scenario.actions.every((a) => ratings[a.id] !== undefined)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await submitScore(token, scenario.id, scenario.actions.map((a) => ({ action_id: a.id, reward: ratings[a.id] })))
      setRatings({})
      setIndex(index + 1)
      setToast('✓ Your ratings were saved')
      window.scrollTo(0, 0)
    } catch (err) {
      fail(err)
    }
    setBusy(false)
  }

  return (
    <form onSubmit={submit} key={scenario.id} className="fade">
      {toast && <div className="toast" role="status">{toast}</div>}
      <header className="banner">
        <h1>Flood situation {index + 1} of {scenarios.length}</h1>
        <p>Read carefully, then rate every action.</p>
      </header>
      <progress value={index} max={scenarios.length} />
      <ScenarioText text={scenario.text} />
      <p>Rate every action from {MIN} (very poor) to {MAX} (very good).</p>
      {scenario.actions.map((a, i) => (
        <fieldset className="card" key={`${scenario.id}-${a.id}`}>
          <legend>Action {i + 1}</legend>
          <div className="action"><strong>{pretty(a.name)}</strong><br />{a.description}</div>
          <div className="scale">
            {SCALE.map((n) => (
              <label key={n}>
                <input
                  type="radio"
                  name={a.id}
                  checked={ratings[a.id] === n}
                  onChange={() => setRatings({ ...ratings, [a.id]: n })}
                />
                <span>{n}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn blue wide" disabled={!complete || busy}>{busy ? 'Saving…' : 'Submit and continue'}</button>
    </form>
  )
}

function Feedback({ token, fail, error, setError }) {
  const [text, setText] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  if (sent) {
    return (
      <div className="card done fade">
        <Waves />
        <div className="tick">✓</div>
        <h2>Thank you!</h2>
        <p>Your responses have been recorded. We appreciate your time and careful judgement.</p>
      </div>
    )
  }
  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await sendFeedback(token, text.trim())
      setSent(true)
    } catch (err) {
      if (err.status === 401) return fail(err)
      setError('Your feedback could not be saved. Your ratings are already recorded.')
    }
    setBusy(false)
  }

  return (
    <Modal label="Feedback" className="feedback">
      <form onSubmit={submit}>
        <div className="glass">
          <div className="badge"><Mark /></div>
          <h2>Have your say</h2>
          <p>All scenarios are complete. Your thoughts will help us improve this flood research.</p>
          <div className="band">
            <label>
              How was your experience?
              <textarea rows="4" placeholder="Were the situations clear? Was anything missing?" value={text} onChange={(e) => setText(e.target.value)} />
            </label>
            {error && <p className="error" role="alert">{error}</p>}
          </div>
          <div className="actions">
            <button disabled={busy || !text.trim()}>{busy ? 'Sending…' : 'Send feedback'}</button>
            <button type="button" disabled={busy} onClick={() => setSent(true)}>Skip</button>
          </div>
        </div>
      </form>
    </Modal>
  )
}
