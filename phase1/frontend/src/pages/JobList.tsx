import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import { Job, JobStatus } from '../types'

const STATUSES: JobStatus[] = ['Saved','Applied','Online Assessment','Interview','Offer','Reject']
const STATUS_COLORS: Record<string, string> = {
  Saved: '#a0aec0', Applied: '#63b3ed', 'Online Assessment': '#f6e05e',
  Interview: '#68d391', Offer: '#48bb78', Reject: '#fc8181'
}
const inp: React.CSSProperties = {
  padding: '0.5rem', background: '#1a1d27', color: '#e0e0e0',
  border: '1px solid #2d2f3e', borderRadius: 6
}

export default function JobList() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ company_name: '', job_title: '', location: '',
    job_url: '', status: 'Saved' as JobStatus, notes: '' })
  const nav = useNavigate()

  const load = () => {
    const params: any = {}
    if (search) params.search = search
    if (filter) params.status = filter
    api.get('/jobs/', { params }).then(r => setJobs(r.data))
  }

  useEffect(load, [search, filter])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    await api.post('/jobs/', form)
    setShowForm(false); setForm({ company_name: '', job_title: '', location: '',
      job_url: '', status: 'Saved', notes: '' }); load()
  }

  const del = async (id: number) => {
    if (!confirm('Delete this job?')) return
    await api.delete(`/jobs/${id}`); load()
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h1 style={{ color: '#7c6dfa' }}>Job Applications</h1>
        <button onClick={() => setShowForm(!showForm)} style={{
          background: '#7c6dfa', color: '#fff', border: 'none',
          borderRadius: 6, padding: '0.5rem 1.2rem', cursor: 'pointer', fontWeight: 600
        }}>+ Add Job</button>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <input style={inp} placeholder="Search company / title..." value={search}
               onChange={e => setSearch(e.target.value)} />
        <select style={inp} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All Statuses</option>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {showForm && (
        <form onSubmit={submit} style={{
          background: '#1a1d27', borderRadius: 10, padding: '1.5rem',
          marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem'
        }}>
          {['company_name', 'job_title', 'location', 'job_url'].map(f => (
            <input key={f} style={{ ...inp, minWidth: 180 }}
              placeholder={f.replace('_', ' ')} value={(form as any)[f]}
              onChange={e => setForm({ ...form, [f]: e.target.value })}
              required={f === 'company_name' || f === 'job_title'} />
          ))}
          <select style={inp} value={form.status}
                  onChange={e => setForm({ ...form, status: e.target.value as JobStatus })}>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <textarea style={{ ...inp, minWidth: 300 }} placeholder="Notes"
                    value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
          <button type="submit" style={{
            background: '#68d391', color: '#1a1d27', border: 'none',
            borderRadius: 6, padding: '0.5rem 1.2rem', cursor: 'pointer', fontWeight: 600
          }}>Save</button>
        </form>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#1a1d27', color: '#a0aec0', textAlign: 'left' }}>
            {['Company', 'Title', 'Location', 'Status', 'Date Applied', 'Actions'].map(h => (
              <th key={h} style={{ padding: '0.6rem 0.8rem', borderBottom: '1px solid #2d2f3e' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {jobs.map(j => (
            <tr key={j.id} style={{ borderBottom: '1px solid #2d2f3e' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#1a1d27')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
              <td style={{ padding: '0.6rem 0.8rem', fontWeight: 600 }}>{j.company_name}</td>
              <td style={{ padding: '0.6rem 0.8rem' }}>{j.job_title}</td>
              <td style={{ padding: '0.6rem 0.8rem', color: '#a0aec0' }}>{j.location || '—'}</td>
              <td style={{ padding: '0.6rem 0.8rem' }}>
                <span style={{
                  background: STATUS_COLORS[j.status] + '33',
                  color: STATUS_COLORS[j.status], borderRadius: 12,
                  padding: '0.2rem 0.7rem', fontSize: '0.82rem', fontWeight: 600
                }}>{j.status}</span>
              </td>
              <td style={{ padding: '0.6rem 0.8rem', color: '#a0aec0' }}>
                {j.date_applied ? new Date(j.date_applied).toLocaleDateString() : '—'}
              </td>
              <td style={{ padding: '0.6rem 0.8rem' }}>
                <button onClick={() => nav(`/jobs/${j.id}`)} style={{
                  background: 'none', color: '#63b3ed', border: 'none', cursor: 'pointer', marginRight: '0.5rem'
                }}>View</button>
                <button onClick={() => del(j.id)} style={{
                  background: 'none', color: '#fc8181', border: 'none', cursor: 'pointer'
                }}>Delete</button>
              </td>
            </tr>
          ))}
          {!jobs.length && (
            <tr><td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: '#a0aec0' }}>
              No jobs found. Add your first one!
            </td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
