import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'

const card: React.CSSProperties = {
  maxWidth: 400, margin: '10vh auto', background: '#1a1d27',
  borderRadius: 12, padding: '2rem', boxShadow: '0 8px 32px #0005'
}
const inp: React.CSSProperties = {
  width: '100%', padding: '0.6rem', background: '#0f1117', color: '#e0e0e0',
  border: '1px solid #2d2f3e', borderRadius: 6, marginBottom: '1rem', fontSize: '1rem'
}
const btn: React.CSSProperties = {
  width: '100%', padding: '0.7rem', background: '#7c6dfa', color: '#fff',
  border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: '1rem', fontWeight: 600
}

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.post('/auth/register', { email, password })
      nav('/login')
    } catch (e: any) {
      setErr(e.response?.data?.detail || 'Registration failed')
    }
  }

  return (
    <div style={card}>
      <h2 style={{ marginBottom: '1.5rem', color: '#7c6dfa' }}>Create Account</h2>
      {err && <p style={{ color: '#fc8181', marginBottom: '1rem' }}>{err}</p>}
      <form onSubmit={submit}>
        <input style={inp} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input style={inp} placeholder="Password (8+ chars, 1 number)" type="password"
               value={password} onChange={e => setPassword(e.target.value)} />
        <button style={btn} type="submit">Register</button>
      </form>
      <p style={{ marginTop: '1rem', color: '#a0aec0' }}>
        Have account? <Link to="/login" style={{ color: '#7c6dfa' }}>Login</Link>
      </p>
    </div>
  )
}
