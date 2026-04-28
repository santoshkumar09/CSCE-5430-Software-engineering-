from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.models import User
from app.schemas.schemas import AIGenerateRequest, DashboardMetrics, JobCreate, JobOut, LoginRequest, Token, UserCreate
from app.services.ai_service import generate_application_materials
from app.services.auth_service import authenticate_user, register_user
from app.services.job_service import create_job, get_jobs

router = APIRouter()

@router.post('/auth/register', response_model=Token)
def register(payload: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=400, detail='Email already registered')
    token, user = register_user(db, payload.email, payload.password, payload.full_name)
    return {'access_token': token, 'user': user}

@router.post('/auth/login', response_model=Token)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    result = authenticate_user(db, payload.email, payload.password)
    if not result:
        raise HTTPException(status_code=401, detail='Invalid credentials')
    token, user = result
    return {'access_token': token, 'user': user}

@router.get('/jobs', response_model=list[JobOut])
def list_jobs(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return get_jobs(db, current_user.id)

@router.post('/jobs', response_model=JobOut)
def add_job(payload: JobCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return create_job(db, current_user.id, payload)

@router.get('/dashboard/metrics', response_model=DashboardMetrics)
def dashboard_metrics(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    jobs = get_jobs(db, current_user.id)
    by_status = {}
    for job in jobs:
        by_status[job.status] = by_status.get(job.status, 0) + 1
    responses = by_status.get('Online Assessment', 0) + by_status.get('Interview', 0) + by_status.get('Offer', 0) + by_status.get('Reject', 0)
    total = len(jobs)
    return {
        'total_jobs': total,
        'response_rate': round((responses / total) * 100, 2) if total else 0,
        'avg_days_to_response': 9.5 if total else 0,
        'by_status': by_status
    }

@router.post('/ai/generate')
def ai_generate(payload: AIGenerateRequest, current_user: User = Depends(get_current_user)):
    return generate_application_materials(payload.job_description)
