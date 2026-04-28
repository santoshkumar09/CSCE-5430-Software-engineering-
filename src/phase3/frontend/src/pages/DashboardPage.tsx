import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';
import type { DashboardMetrics } from '../types';
import KpiCard from '../components/KpiCard';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  useEffect(() => { api.get('/dashboard/metrics').then((r) => setMetrics(r.data)); }, []);
  const chartData = Object.entries(metrics?.by_status || {}).map(([name, value]) => ({ name, value }));

  return (
    <section>
      <h2>Analytics Overview</h2>
      <div className="grid three">
        <KpiCard label="Total Jobs" value={metrics?.total_jobs ?? 0} />
        <KpiCard label="Response Rate" value={`${metrics?.response_rate ?? 0}%`} />
        <KpiCard label="Avg Days to Response" value={metrics?.avg_days_to_response ?? 0} />
      </div>
      <div className="card chart-card">
        <h3>Status Distribution</h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData}><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="value" fill="#01696f" /></BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
