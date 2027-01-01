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
      <div className="wrap">
        <section className="notice" aria-labelledby="notice-title">
          <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
            <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" fill="#0b7bb8" />
            <path d="m8 12 3 3 5-6" fill="none" stroke="#fff" strokeWidth="2" />
          </svg>
          <div>
            <h2 id="notice-title">Research information notice</h2>
            <p>This information is being collected solely for research purposes to support a better understanding of the subject under study. All information provided will be treated with confidentiality and used exclusively for research, analysis and reporting purposes. Participation in this research is entirely voluntary.</p>
          </div>
        </section>
      </div>
      <section className="wrap steps">
        {steps.map(([title, text], i) => (
          <article key={title} style={{ animationDelay: `${0.3 + i * 0.15}s` }}>
            <span>{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </>
  )
}
