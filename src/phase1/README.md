# AI Job Tracker – Phase 1

A full-stack job application tracker built with **FastAPI + React + PostgreSQL**.

## Quick Start (Docker)

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs (Swagger): http://localhost:8000/docs

## Manual Setup

### Backend
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
# Set DATABASE_URL in .env pointing to your PostgreSQL
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Run Tests
```bash
cd backend
pytest tests/ -v
```

## Phase 1 Features Implemented (FR-1 to FR-15)
- User registration & login (JWT, bcrypt)
- User profile management
- Job CRUD (create, edit, delete, view)
- Job statuses: Saved → Applied → Online Assessment → Interview → Offer/Reject
- Sortable/filterable job list
- Kanban/Pipeline view with drag-free status changes
- Analytics dashboard (total jobs, by-status counts, response rate, avg days-to-response)
- Audit trail / status history per job

## Environment Variables (backend/.env)
| Variable | Default | Description |
|---|---|---|
| DATABASE_URL | postgresql://... | PostgreSQL connection string |
| SECRET_KEY | CHANGE_ME | JWT signing secret (change in production!) |
| ALGORITHM | HS256 | JWT algorithm |
| ACCESS_TOKEN_EXPIRE_MINUTES | 1440 | Token validity (24h) |
