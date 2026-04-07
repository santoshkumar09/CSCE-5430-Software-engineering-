from typing import Optional
from pydantic import BaseModel, EmailStr

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None

class UserOut(BaseModel):
    id: int
    email: EmailStr
    full_name: Optional[str] = None
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = 'bearer'
    user: UserOut

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class JobCreate(BaseModel):
    company_name: str
    job_title: str
    location: Optional[str] = None
    job_url: Optional[str] = None
    date_applied: Optional[str] = None
    status: str = 'Saved'
    notes: Optional[str] = None
    tags: Optional[list[str]] = None

class JobOut(JobCreate):
    id: int
    class Config:
        from_attributes = True

class AIGenerateRequest(BaseModel):
    job_description: str

class DashboardMetrics(BaseModel):
    total_jobs: int
    response_rate: float
    avg_days_to_response: float
    by_status: dict[str, int]
