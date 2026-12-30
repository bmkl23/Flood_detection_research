import { Waves } from './Ui.jsx'

const steps = [
  ['Register', 'Create an account with the research key you were given.'],
  ['Assess the situation', 'Read each flood scenario and rate the possible actions.'],
  ['Share feedback', 'Tell us what you thought about the study.'],
]

export default function Landing({ onLogin, onRegister }) {
  return (
    <>
      <section className="hero">
        <div className="rain" aria-hidden="true" />
        <div className="wrap hero-text">
          <span className="pill">COMMUNITY FLOOD RESEARCH</span>
          <h1>Help us understand <br />decisions during <em>floods.</em></h1>
          <p>Read realistic flood situations and tell us how suitable each response is. Your judgement supports research on community flood preparedness.</p>
          <div className="row">
            <button className="btn gold" onClick={onRegister}>Take part →</button>
            <button className="btn ghost" onClick={onLogin}>I have an account</button>
          </div>
        </div>
        <Waves />
      </section>
      <section className="wrap steps">
        {steps.map(([title, text], i) => (
          <article key={title} style={{ animationDelay: `${0.3 + i * 0.15}s` }}>
            <span>{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>
      <p className="wrap trust">🛡️ Your responses are collected only for this research study.</p>
    </>
  )
}
