import { useEffect, useState } from 'react';
import api from '../services/api';
import type { Job, JobStatus } from '../types';

const statuses: JobStatus[] = ['Saved', 'Applied', 'Online Assessment', 'Interview', 'Offer', 'Reject'];

export default function PipelinePage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  useEffect(() => { api.get('/jobs').then((r) => setJobs(r.data)); }, []);
  return (
    <section>
      <h2>Pipeline</h2>
      <div className="kanban">
        {statuses.map((status) => (
          <div className="kanban-column" key={status}>
            <h3>{status}</h3>
            {jobs.filter((job) => job.status === status).map((job) => <div className="card" key={job.id}>{job.company_name}<br />{job.job_title}</div>)}
          </div>
        ))}
      </div>
    </section>
  );
}
