import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api'
import { Job, JobStatus } from '../types'

const STATUSES: JobStatus[] = ['Saved','Applied','Online Assessment','Interview','Offer','Reject']
const STATUS_COLORS: Record<string, string> = {
  Saved: '#a0aec0', Applied: '#63b3ed', 'Online Assessment': '#f6e05e',
  Interview: '#68d391', Offer: '#48bb78', Reject: '#fc8181'
}
const inp: React.CSSProperties = {
  width: '100%', padding: '0.6rem', background: '#0f1117', color: '#e0e0e0',
  border: '1px solid #2d2f3e', borderRadius: 6, marginBottom: '0.8rem', fontSize: '0.95rem'
}

export default function JobDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const [job, setJob] = useState<Job | null>(null)
  const [edit, setEdit] = useState(false)
  const [form, setForm] = useState<Partial<Job>>({})

  useEffect(() => {
    api.get(`/jobs/${id}`).then(r => { setJob(r.data); setForm(r.data) })
  }, [id])

  const save = async () => {
    const res = await api.put(`/jobs/${id}`, form)
    setJob(res.data); setForm(res.data); setEdit(false)
  }

  if (!job) return <p style={{ padding: '2rem' }}>Loading…</p>

  return (
    <div style={{ padding: '2rem', maxWidth: 700 }}>
      <button onClick={() => nav('/jobs')} style={{
        background: 'none', color: '#63b3ed', border: 'none', cursor: 'pointer', marginBottom: '1rem'
      }}>← Back to Jobs</button>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ color: '#7c6dfa' }}>{job.company_name}</h1>
        <button onClick={() => setEdit(!edit)} style={{
          background: edit ? '#fc8181' : '#7c6dfa', color: '#fff',
          border: 'none', borderRadius: 6, padding: '0.5rem 1rem', cursor: 'pointer'
        }}>{edit ? 'Cancel' : 'Edit'}</button>
      </div>

      {edit ? (
        <div style={{ background: '#1a1d27', borderRadius: 10, padding: '1.5rem' }}>
          {(['company_name', 'job_title', 'location', 'job_url', 'notes'] as const).map(f => (
            <input key={f} style={inp} placeholder={f.replace('_', ' ')}
              value={(form as any)[f] || ''} onChange={e => setForm({ ...form, [f]: e.target.value })} />
          ))}
          <select style={{ ...inp, marginBottom: '1rem' }} value={form.status}
                  onChange={e => setForm({ ...form, status: e.target.value as JobStatus })}>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <button onClick={save} style={{
            background: '#68d391', color: '#1a1d27', border: 'none',
            borderRadius: 6, padding: '0.6rem 1.5rem', cursor: 'pointer', fontWeight: 600
          }}>Save Changes</button>
        </div>
      ) : (
        <div style={{ background: '#1a1d27', borderRadius: 10, padding: '1.5rem' }}>
          <Row label="Title" value={job.job_title} />
          <Row label="Location" value={job.location} />
          <Row label="URL" value={job.job_url} link />
          <Row label="Date Applied" value={job.date_applied ? new Date(job.date_applied).toLocaleDateString() : undefined} />
          <Row label="Status" value={job.status} color={STATUS_COLORS[job.status]} />
          <Row label="Notes" value={job.notes} />
          <Row label="Tags" value={job.tags} />
        </div>
      )}

      <h2 style={{ margin: '2rem 0 1rem', color: '#a0aec0' }}>Status History</h2>
      <div style={{ borderLeft: '2px solid #2d2f3e', paddingLeft: '1rem' }}>
        {job.audit_events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map(e => (
          <div key={e.id} style={{ marginBottom: '0.8rem' }}>
            <span style={{ color: STATUS_COLORS[e.new_status] || '#7c6dfa', fontWeight: 600 }}>
              {e.new_status}
            </span>
            {e.previous_status && <span style={{ color: '#a0aec0' }}> (from {e.previous_status})</span>}
            <span style={{ color: '#4a5568', fontSize: '0.8rem', marginLeft: '0.5rem' }}>
              {new Date(e.timestamp).toLocaleString()} · {e.change_source}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Row({ label, value, link, color }: { label: string; value?: string | null; link?: boolean; color?: string }) {
  if (!value) return null
  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.6rem' }}>
      <span style={{ color: '#a0aec0', minWidth: 100 }}>{label}</span>
      {link
        ? <a href={value} target="_blank" rel="noreferrer" style={{ color: '#63b3ed' }}>{value}</a>
        : <span style={{ color: color || '#e0e0e0' }}>{value}</span>}
    </div>
  )
}
