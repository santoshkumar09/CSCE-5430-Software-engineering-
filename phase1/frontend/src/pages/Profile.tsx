import { useEffect, useState } from 'react'
import api from '../api'

const inp: React.CSSProperties = {
  width: '100%', padding: '0.6rem', background: '#0f1117', color: '#e0e0e0',
  border: '1px solid #2d2f3e', borderRadius: 6, marginBottom: '0.8rem', fontSize: '0.95rem'
}

export default function Profile() {
  const [profile, setProfile] = useState<any>({})
  const [saved, setSaved] = useState(false)

  useEffect(() => { api.get('/users/me').then(r => setProfile(r.data)) }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    await api.put('/users/me', profile)
    setSaved(true); setTimeout(() => setSaved(false), 2000)
  }

  const fields = [
    { key: 'full_name', label: 'Full Name' },
    { key: 'degree_field', label: 'Degree / Field' },
    { key: 'key_skills', label: 'Key Skills' },
    { key: 'experience_summary', label: 'Experience Summary', area: true },
    { key: 'preferred_job_types', label: 'Preferred Job Types' },
  ]

  return (
    <div style={{ padding: '2rem', maxWidth: 600 }}>
      <h1 style={{ color: '#7c6dfa', marginBottom: '1.5rem' }}>Profile</h1>
      <div style={{ background: '#1a1d27', borderRadius: 10, padding: '1.5rem' }}>
        <p style={{ color: '#a0aec0', marginBottom: '1rem' }}>Email: <strong>{profile.email}</strong></p>
        <form onSubmit={submit}>
          {fields.map(f => f.area
            ? <textarea key={f.key} style={{ ...inp, minHeight: 80 }} placeholder={f.label}
                value={profile[f.key] || ''} onChange={e => setProfile({ ...profile, [f.key]: e.target.value })} />
            : <input key={f.key} style={inp} placeholder={f.label}
                value={profile[f.key] || ''} onChange={e => setProfile({ ...profile, [f.key]: e.target.value })} />
          )}
          <button type="submit" style={{
            background: '#7c6dfa', color: '#fff', border: 'none',
            borderRadius: 6, padding: '0.6rem 1.5rem', cursor: 'pointer', fontWeight: 600
          }}>Save Profile</button>
          {saved && <span style={{ marginLeft: '1rem', color: '#68d391' }}>✓ Saved!</span>}
        </form>
      </div>
    </div>
  )
}
