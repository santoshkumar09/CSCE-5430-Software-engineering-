import { Link, useNavigate } from 'react-router-dom'

const s: React.CSSProperties = {
  display: 'flex', gap: '1.5rem', padding: '0.75rem 1.5rem',
  background: '#1a1d27', borderBottom: '1px solid #2d2f3e', alignItems: 'center'
}
const link: React.CSSProperties = { color: '#a0aec0', textDecoration: 'none', fontWeight: 500 }

export default function Navbar() {
  const nav = useNavigate()
  const logout = () => { localStorage.removeItem('token'); nav('/login') }
  return (
    <nav style={s}>
      <Link to="/" style={{ ...link, color: '#7c6dfa', fontSize: '1.1rem', fontWeight: 700 }}>
        🎯 Job Tracker
      </Link>
      <Link to="/" style={link}>Dashboard</Link>
      <Link to="/jobs" style={link}>Jobs</Link>
      <Link to="/pipeline" style={link}>Pipeline</Link>
      <Link to="/profile" style={link}>Profile</Link>
      <span style={{ marginLeft: 'auto', cursor: 'pointer', color: '#fc8181' }} onClick={logout}>
        Logout
      </span>
    </nav>
  )
}
