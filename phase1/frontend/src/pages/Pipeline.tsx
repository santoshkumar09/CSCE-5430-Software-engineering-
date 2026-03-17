import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import { Job, JobStatus } from '../types'

const STATUSES: JobStatus[] = ['Saved','Applied','Online Assessment','Interview','Offer','Reject']
const STATUS_COLORS: Record<string, string> = {
  Saved: '#a0aec0', Applied: '#63b3ed', 'Online Assessment': '#f6e05e',
  Interview: '#68d391', Offer: '#48bb78', Reject: '#fc8181'
}

export default function Pipeline() {
  const [jobs, setJobs] = useState<Job[]>([])
  const nav = useNavigate()

  useEffect(() => { api.get('/jobs/').then(r => setJobs(r.data)) }, [])

  const changeStatus = async (job: Job, newStatus: JobStatus) => {
    const res = await api.put(`/jobs/${job.id}`, { status: newStatus })
    setJobs(jobs.map(j => j.id === job.id ? res.data : j))
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ color: '#7c6dfa', marginBottom: '1.5rem' }}>Pipeline / Kanban View</h1>
      <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem' }}>
        {STATUSES.map(status => {
          const col = jobs.filter(j => j.status === status)
          return (
            <div key={status} style={{
              minWidth: 220, background: '#1a1d27', borderRadius: 10,
              borderTop: `3px solid ${STATUS_COLORS[status]}`, padding: '1rem', flexShrink: 0
            }}>
              <h3 style={{ color: STATUS_COLORS[status], marginBottom: '0.8rem', fontSize: '0.9rem' }}>
                {status} <span style={{ color: '#a0aec0', fontWeight: 400 }}>({col.length})</span>
              </h3>
              {col.map(job => (
                <div key={job.id} style={{
                  background: '#0f1117', borderRadius: 8, padding: '0.8rem',
                  marginBottom: '0.6rem', cursor: 'pointer', border: '1px solid #2d2f3e'
                }}>
                  <p style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{job.company_name}</p>
                  <p style={{ color: '#a0aec0', fontSize: '0.85rem', marginBottom: '0.5rem' }}>{job.job_title}</p>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {STATUSES.filter(s => s !== status).map(s => (
                      <button key={s} onClick={() => changeStatus(job, s)} style={{
                        background: 'none', border: `1px solid ${STATUS_COLORS[s]}`,
                        color: STATUS_COLORS[s], borderRadius: 4, padding: '0.15rem 0.4rem',
                        cursor: 'pointer', fontSize: '0.7rem'
                      }}>→ {s}</button>
                    ))}
                  </div>
                  <button onClick={() => nav(`/jobs/${job.id}`)} style={{
                    marginTop: '0.4rem', background: 'none', color: '#63b3ed',
                    border: 'none', cursor: 'pointer', fontSize: '0.8rem', padding: 0
                  }}>Details →</button>
                </div>
              ))}
              {!col.length && (
                <p style={{ color: '#4a5568', fontSize: '0.85rem', textAlign: 'center', marginTop: '1rem' }}>
                  No jobs
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
