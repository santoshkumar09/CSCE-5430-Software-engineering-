from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from app.models import JobStatus


# ── Auth ──────────────────────────────────────────────────────────────────────
class UserCreate(BaseModel):
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None


# ── User Profile ──────────────────────────────────────────────────────────────
class UserProfile(BaseModel):
    full_name: Optional[str] = None
    degree_field: Optional[str] = None
    key_skills: Optional[str] = None
    experience_summary: Optional[str] = None
    preferred_job_types: Optional[str] = None

class UserOut(BaseModel):
    id: int
    email: str
    full_name: Optional[str]
    degree_field: Optional[str]
    key_skills: Optional[str]
    experience_summary: Optional[str]
    preferred_job_types: Optional[str]
    created_at: datetime
    model_config = {"from_attributes": True}


# ── Jobs ──────────────────────────────────────────────────────────────────────
class JobCreate(BaseModel):
    company_name: str
    job_title: str
    location: Optional[str] = None
    job_url: Optional[str] = None
    date_applied: Optional[datetime] = None
    status: JobStatus = JobStatus.SAVED
    notes: Optional[str] = None
    tags: Optional[str] = None

class JobUpdate(BaseModel):
    company_name: Optional[str] = None
    job_title: Optional[str] = None
    location: Optional[str] = None
    job_url: Optional[str] = None
    date_applied: Optional[datetime] = None
    status: Optional[JobStatus] = None
    notes: Optional[str] = None
    tags: Optional[str] = None

class AuditEventOut(BaseModel):
    id: int
    previous_status: Optional[str]
    new_status: str
    change_source: str
    timestamp: datetime
    model_config = {"from_attributes": True}

class JobOut(BaseModel):
    id: int
    company_name: str
    job_title: str
    location: Optional[str]
    job_url: Optional[str]
    date_applied: Optional[datetime]
    status: JobStatus
    notes: Optional[str]
    tags: Optional[str]
    created_at: datetime
    updated_at: datetime
    audit_events: List[AuditEventOut] = []
    model_config = {"from_attributes": True}


# ── Analytics ─────────────────────────────────────────────────────────────────
class Analytics(BaseModel):
    total_jobs: int
    by_status: dict
    response_rate: float
    avg_days_to_response: Optional[float]
