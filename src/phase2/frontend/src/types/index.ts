export type JobStatus = 'Saved' | 'Applied' | 'Online Assessment' | 'Interview' | 'Offer' | 'Reject';

export interface User {
  id: number;
  email: string;
  full_name: string;
}

export interface Job {
  id: number;
  company_name: string;
  job_title: string;
  location?: string;
  job_url?: string;
  date_applied?: string;
  status: JobStatus;
  notes?: string;
  tags?: string[];
  created_at?: string;
}

export interface DashboardMetrics {
  total_jobs: number;
  response_rate: number;
  avg_days_to_response: number;
  by_status: Record<string, number>;
}

export interface AuditEvent {
  id: number;
  previous_status: string;
  new_status: string;
  change_source: string;
  timestamp: string;
  gmail_message_id?: string;
}
