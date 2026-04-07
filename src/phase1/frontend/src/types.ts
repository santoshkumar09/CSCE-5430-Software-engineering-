export type JobStatus = 'Saved' | 'Applied' | 'Online Assessment' | 'Interview' | 'Offer' | 'Reject'

export interface AuditEvent {
  id: number
  previous_status: string | null
  new_status: string
  change_source: string
  timestamp: string
}

export interface Job {
  id: number
  company_name: string
  job_title: string
  location?: string
  job_url?: string
  date_applied?: string
  status: JobStatus
  notes?: string
  tags?: string
  created_at: string
  updated_at: string
  audit_events: AuditEvent[]
}

export interface Analytics {
  total_jobs: number
  by_status: Record<string, number>
  response_rate: number
  avg_days_to_response?: number
}
