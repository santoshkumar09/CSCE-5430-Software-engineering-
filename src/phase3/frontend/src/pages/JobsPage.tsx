import { useEffect, useState } from 'react';
import api from '../services/api';
import type { Job, JobStatus } from '../types';

const statuses: JobStatus[] = ['Saved', 'Applied', 'Online Assessment', 'Interview', 'Offer', 'Reject'];
const emptyJob: Partial<Job> = { company_name: '', job_title: '', status: 'Saved', location: '', notes: '' };

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [form, setForm] = useState<Partial<Job>>(emptyJob);

  const loadJobs = () => api.get('/jobs').then((r) => setJobs(r.data));
  useEffect(() => { loadJobs(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/jobs', form);
    setForm(emptyJob);
    loadJobs();
  };

  return (
    <section>
      <h2>Jobs</h2>
      <form className="card form-grid" onSubmit={submit}>
        <input placeholder="Company" value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} required />
        <input placeholder="Job Title" value={form.job_title} onChange={(e) => setForm({ ...form, job_title: e.target.value })} required />
        <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as JobStatus })}>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
        <textarea placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button type="submit">Add Job</button>
      </form>
      <div className="list">
        {jobs.map((job) => (
          <div className="card" key={job.id}>
            <h3>{job.company_name}</h3>
            <p>{job.job_title}</p>
            <p className="muted">{job.location} · {job.status}</p>
            <p>{job.notes}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
