import { useEffect, useState } from 'react'
import api from '../api'
import { Analytics } from '../types'

const STATUS_COLORS: Record<string, string> = {
  Saved: '#a0aec0', Applied: '#63b3ed', 'Online Assessment': '#f6e05e',
  Interview: '#68d391', Offer: '#48bb78', Reject: '#fc8181'
}

export default function Dashboard() {
  const [data, setData] = useState<Analytics | null>(null)

  useEffect(() => { api.get('/jobs/analytics').then(r => setData(r.data)) }, [])

  if (!data) return <p style={{ padding: '2rem' }}>Loading…</p>

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ marginBottom: '1.5rem', color: '#7c6dfa' }}>Dashboard</h1>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <StatCard label="Total Jobs" value={data.total_jobs} color="#7c6dfa" />
        <StatCard label="Response Rate" value={`${data.response_rate}%`} color="#68d391" />
        <StatCard label="Avg Days to Response"
          value={data.avg_days_to_response != null ? `${data.avg_days_to_response.toFixed(1)}d` : 'N/A'}
          color="#f6e05e" />
      </div>
      <h2 style={{ marginBottom: '1rem' }}>By Status</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {Object.entries(data.by_status).map(([status, count]) => (
          <div key={status} style={{
            background: '#1a1d27', borderRadius: 8, padding: '1rem 1.5rem',
            borderLeft: `4px solid ${STATUS_COLORS[status] || '#7c6dfa'}`, minWidth: 140
          }}>
            <p style={{ color: '#a0aec0', fontSize: '0.85rem' }}>{status}</p>
            <p style={{ fontSize: '2rem', fontWeight: 700 }}>{count}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function StatCard({ label, value, color }: { label: string; value: any; color: string }) {
  return (
    <div style={{
      background: '#1a1d27', borderRadius: 8, padding: '1.2rem 2rem',
      borderTop: `3px solid ${color}`, minWidth: 180
    }}>
      <p style={{ color: '#a0aec0', fontSize: '0.85rem', marginBottom: '0.4rem' }}>{label}</p>
      <p style={{ fontSize: '2rem', fontWeight: 700, color }}>{value}</p>
    </div>
  )
}
