# Backend - AI Agent Job Application Tracker

FastAPI backend implementing the SRS architecture with authentication, job CRUD, dashboard metrics, AI assistant stub, and project-ready extension points for Gmail ingestion, classification, reminders, and audit logs.

## Phase 1
- JWT authentication
- User registration/login
- Job CRUD foundation
- Dashboard metrics endpoint

## Phase 2
- Gmail OAuth integration hooks
- Rule + LLM classification service hooks
- Audit event models
- Redis worker structure

## Run
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API docs: `http://localhost:8000/docs`
