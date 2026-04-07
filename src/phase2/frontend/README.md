# Phase 2 - Gmail Integration and AI Automation

This phase extends the Job Application Tracker with Gmail connectivity, automated email ingestion, AI-based status classification, pending suggestions, and AI-generated job application content.

## Features

- Gmail OAuth 2.0 connection and disconnect
- Encrypted Gmail access/refresh token storage
- Scheduled inbox polling every 15 minutes
- Email parsing for sender, subject, snippet, and message ID
- Fuzzy matching between incoming emails and existing job applications
- AI classification of job-related emails with confidence scoring
- Automatic status updates for high-confidence classifications
- Pending suggestions for medium-confidence classifications
- Notification creation for automated Gmail-based updates
- AI resume generation, cover letter generation, and chat assistant
- Audit trail for every status change

## Tech Stack

- Frontend: React + Vite + TypeScript
- Backend: FastAPI + SQLAlchemy
- Database: PostgreSQL
- AI: OpenAI API
- Gmail: Google OAuth 2.0 + Gmail API
- Scheduler: APScheduler
- Containerization: Docker + Docker Compose

## Folder Structure

```text
phase2/
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   ├── services/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── security.py
│   │   ├── dependencies.py
│   │   └── database.py
│   ├── tests/
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── pages/
│   │   └── components/
│   ├── package.json
│   └── Dockerfile
└── docker-compose.yml
```

## Environment Variables

Create `backend/.env` with the following:

```env
DATABASE_URL=postgresql://postgres:postgres@db:5432/jobtracker
SECRET_KEY=changeme-super-secret-32-chars!!
FERNET_KEY=replace-with-generated-key
OPENAI_API_KEY=your-openai-api-key
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:8000/api/gmail/callback
```

Generate a Fernet key with:

```bash
python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
```

## Run with Docker

From the `phase2` folder:

```bash
docker-compose up --build
```

After startup:

- Backend API: `http://localhost:8000`
- Swagger Docs: `http://localhost:8000/docs`
- Frontend: `http://localhost:5173`

## Run Backend Without Docker

```bash
cd backend
python -m venv venv
source venv/bin/activate   # or venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Run Frontend Without Docker

```bash
cd frontend
npm install
npm run dev
```

## Testing

Run backend unit tests:

```bash
cd backend
pytest tests/ -v
```

## Gmail Setup Notes

1. Create a Google Cloud project.
2. Enable the Gmail API.
3. Configure OAuth consent screen.
4. Add `http://localhost:8000/api/gmail/callback` as an authorized redirect URI.
5. Use Gmail read-only scope only.

## AI and Classification Behavior

- Confidence >= 0.75: auto-update job status and create audit event
- Confidence between 0.50 and 0.74: create pending suggestion for user review
- Confidence < 0.50: ignore classification

## Important Notes

- Tokens are encrypted at rest using Fernet.
- The system never sends emails automatically.
- Gmail polling is scheduled every 15 minutes.
- AI-generated content is editable by the user before use.