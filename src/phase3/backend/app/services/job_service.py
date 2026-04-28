from sqlalchemy.orm import Session
from app.models.models import Job


def create_job(db: Session, user_id: int, payload):
    job = Job(user_id=user_id, **payload.model_dump())
    db.add(job)
    db.commit()
    db.refresh(job)
    return job


def get_jobs(db: Session, user_id: int):
    return db.query(Job).filter(Job.user_id == user_id).order_by(Job.created_at.desc()).all()
