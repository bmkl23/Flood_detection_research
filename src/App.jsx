import { useState } from 'react'
import AuthForm from './AuthForm.jsx'
import Experiment from './Experiment.jsx'
import Landing from './Landing.jsx'
import { Credits, Logo, Modal, Scenery } from './Ui.jsx'

// sessionStorage can be blocked in some browsers, so never let it crash the app
const store = {
  get: () => { try { return sessionStorage.getItem('token') } catch { return null } },
  set: (t) => { try { t ? sessionStorage.setItem('token', t) : sessionStorage.removeItem('token') } catch { /* ignore */ } },
}

export default function App() {
  const [token, setToken] = useState(store.get)
  const [auth, setAuth] = useState(null) // 'login' | 'register' | null
  const [notice, setNotice] = useState('')

  const signIn = (t) => { store.set(t); setToken(t); setAuth(null); setNotice(''); window.scrollTo(0, 0) }
  const signOut = () => { store.set(null); setToken(null) }
  const expired = () => { signOut(); setNotice('Your session expired. Please log in again.'); setAuth('login') }

  return (
    <>
      <nav>
        <div className="wrap">
          <Logo />
          {token
            ? <button className="btn ghost small" onClick={signOut}>Log out</button>
            : <button className="btn gold small" onClick={() => setAuth('login')}>Log in</button>}
        </div>
      </nav>
      {token
        ? <main className="study"><Scenery /><Experiment token={token} onExpired={expired} /></main>
        : <Landing onLogin={() => setAuth('login')} onRegister={() => setAuth('register')} />}
      <Credits />
      {auth && !token && (
        <Modal key="auth" className="auth-modal" label="Account" onClose={() => { setAuth(null); setNotice('') }}>
          <AuthForm key={auth} mode={auth} setMode={setAuth} onLogin={signIn} notice={notice} />
        </Modal>
      )}
    </>
  )
}
