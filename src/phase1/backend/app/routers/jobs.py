from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from app.database import get_db
from app import models, schemas
from app.dependencies import get_current_user

router = APIRouter()


def create_audit(db, job_id, prev_status, new_status, source="user"):
    event = models.AuditEvent(
        job_id=job_id, previous_status=prev_status,
        new_status=new_status, change_source=source
    )
    db.add(event)


@router.post("/", response_model=schemas.JobOut, status_code=201)
def create_job(job_in: schemas.JobCreate, db: Session = Depends(get_db),
               current_user: models.User = Depends(get_current_user)):
    job = models.Job(**job_in.model_dump(), owner_id=current_user.id)
    db.add(job)
    db.flush()
    create_audit(db, job.id, None, job.status.value)
    db.commit()
    db.refresh(job)
    return job


@router.get("/", response_model=List[schemas.JobOut])
def list_jobs(
    status: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    sort_by: Optional[str] = Query("created_at"),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    q = db.query(models.Job).filter(models.Job.owner_id == current_user.id)
    if status:
        q = q.filter(models.Job.status == status)
    if search:
        q = q.filter(
            models.Job.company_name.ilike(f"%{search}%") |
            models.Job.job_title.ilike(f"%{search}%")
        )
    allowed_sort = {"created_at", "company_name", "job_title", "date_applied", "status"}
    if sort_by in allowed_sort:
        q = q.order_by(getattr(models.Job, sort_by))
    return q.all()


@router.get("/analytics", response_model=schemas.Analytics)
def get_analytics(db: Session = Depends(get_db),
                  current_user: models.User = Depends(get_current_user)):
    jobs = db.query(models.Job).filter(models.Job.owner_id == current_user.id).all()
    total = len(jobs)
    by_status = {}
    for s in models.JobStatus:
        by_status[s.value] = sum(1 for j in jobs if j.status == s)
    responded = sum(1 for j in jobs if j.status in [
        models.JobStatus.ONLINE_ASSESSMENT, models.JobStatus.INTERVIEW,
        models.JobStatus.OFFER, models.JobStatus.REJECT
    ])
    response_rate = (responded / total * 100) if total > 0 else 0.0
    days_list = []
    for j in jobs:
        if j.date_applied and j.status != models.JobStatus.SAVED:
            first_response = next(
                (e.timestamp for e in sorted(j.audit_events, key=lambda x: x.timestamp)
                 if e.new_status not in ["Saved", "Applied"]), None
            )
            if first_response:
                days_list.append((first_response - j.date_applied).days)
    avg_days = sum(days_list) / len(days_list) if days_list else None
    return schemas.Analytics(total_jobs=total, by_status=by_status,
                             response_rate=round(response_rate, 2), avg_days_to_response=avg_days)


@router.get("/{job_id}", response_model=schemas.JobOut)
def get_job(job_id: int, db: Session = Depends(get_db),
            current_user: models.User = Depends(get_current_user)):
    job = db.query(models.Job).filter(models.Job.id == job_id,
                                      models.Job.owner_id == current_user.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job


@router.put("/{job_id}", response_model=schemas.JobOut)
def update_job(job_id: int, job_in: schemas.JobUpdate, db: Session = Depends(get_db),
               current_user: models.User = Depends(get_current_user)):
    job = db.query(models.Job).filter(models.Job.id == job_id,
                                      models.Job.owner_id == current_user.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    prev_status = job.status.value
    for field, value in job_in.model_dump(exclude_unset=True).items():
        setattr(job, field, value)
    job.updated_at = datetime.utcnow()
    if job_in.status and job_in.status.value != prev_status:
        create_audit(db, job.id, prev_status, job.status.value)
    db.commit()
    db.refresh(job)
    return job


@router.delete("/{job_id}", status_code=204)
def delete_job(job_id: int, db: Session = Depends(get_db),
               current_user: models.User = Depends(get_current_user)):
    job = db.query(models.Job).filter(models.Job.id == job_id,
                                      models.Job.owner_id == current_user.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    db.delete(job)
    db.commit()
