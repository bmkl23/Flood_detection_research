import { useState } from 'react'
import { login, register } from './api.js'
import { Logo, Waves } from './Ui.jsx'

const empty = { name: '', contact: '', password: '', key: '' }

export default function AuthForm({ mode, setMode, onLogin, notice }) {
  const [show, setShow] = useState(false)
  const [confirm, setConfirm] = useState('')
  const [form, setForm] = useState(empty)
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const isRegister = mode === 'register'

  const input = (icon, label, props) => (
    <label className="field">
      <span className="icon" aria-hidden="true">{icon}</span>
      <input required placeholder=" " {...props} />
      <span className="float">{label}</span>
    </label>
  )
  const field = (name, icon, label, props = {}) =>
    input(icon, label, { value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }), ...props })

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (isRegister && form.password !== confirm) return setError('The two passwords do not match.')
    setBusy(true)
    try {
      const { name, contact, password, key } = form
      if (isRegister) await register({ name, contact, password, key })
      onLogin(await login({ contact, password }))
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="auth">
      <aside>
        <Logo />
        <div>
          <h3>Every judgement counts.</h3>
          <p>Your answers help researchers understand how communities can act safely during floods.</p>
        </div>
        <Waves />
      </aside>
      <form onSubmit={submit}>
        <div className={`tabs ${isRegister ? 'right' : ''}`}>
          <button type="button" aria-pressed={!isRegister} onClick={() => setMode('login')}>Log in</button>
          <button type="button" aria-pressed={isRegister} onClick={() => setMode('register')}>Register</button>
        </div>
        <h2>{isRegister ? 'Create your account' : 'Welcome back'}</h2>
        <p className="muted">{isRegister ? 'Join the study. It only takes a minute.' : 'Log in to continue the study.'}</p>
        {notice && <p className="error">{notice}</p>}
        {isRegister && field('name', '👤', 'Full name')}
        {field('contact', '📱', 'Contact number (07XXXXXXXX)', { type: 'tel', pattern: '0[0-9]{9}', title: '10 digits, starting with 0' })}
        {field('password', '🔒', 'Password', { type: show ? 'text' : 'password', minLength: isRegister ? 8 : undefined })}
        {isRegister && input('🔒', 'Confirm password', { type: show ? 'text' : 'password', value: confirm, onChange: (e) => setConfirm(e.target.value) })}
        <label className="check"><input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Show password</label>
        {isRegister && field('key', '🔑', 'Research key')}
        {isRegister && (
          <label className="check">
            <input type="checkbox" required checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            I agree that my answers will be collected and used for this research.
          </label>
        )}
        {error && <p className="error shake" role="alert">{error}</p>}
        <button className="btn blue wide" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account →' : 'Log in →'}</button>
      </form>
    </div>
  )
}
