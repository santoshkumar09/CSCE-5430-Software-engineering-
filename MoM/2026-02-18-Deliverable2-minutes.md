# Minutes of Meeting – Deliverable 2 Requirements Kickoff

**Date:** February 18, 2026
**Time:** 7:00 PM – 8:30 PM CST
**Mode:** Online (Google Meet)

## Attendees

- Venkata Sai Panyam (Project Management Lead)
- Tejasri Pasupuleti (Backend Implementation Lead)
- Samhitha Reddy Mallu (Testing Lead)
- Adithi Reddy Arikatla (Frontend Implementation Lead)
- Ruchitha Dammalapati (Requirements Lead)
- Lavanya Vemireddy (Design Lead)

_All team members were present._

---

## 1. Agenda

1. Review Deliverable 1 feedback (if any)
2. Go through Deliverable 2 requirements
3. Finalize system architecture and components
4. Walk through and confirm all functional requirements
5. Assign sections for writing
6. Set internal deadlines

---

## 2. Deliverable 2 Review

The team reviewed the Deliverable 2 document together. Key requirements noted:

- Report must be 10–20 pages, 11pt font, single-spaced
- Must include: system structure diagram, full requirements specs, three-phase development plan, and member contribution table
- Meeting minutes go to GitHub only — NOT in the report
- `note-deliverable-2.txt` must be created at the top level of the repo
- Due: February 23, 2026 at 11:59 PM (Canvas + GitHub)

---

## 3. System Architecture Discussion

The team walked through the high-level system architecture:

- Five layers confirmed: User, Frontend, Backend, Data, External Services
- **Frontend:** React.js + Vite (SPA)
- **Backend:** Python FastAPI (REST APIs, background workers)
- **Database:** PostgreSQL for persistent storage
- **Queue:** Redis for async email processing
- **External Services:** Gmail API (OAuth 2.0) and LLM API (OpenAI/Groq – TBD)

**Decision:** Ruchitha will write the Section 2 descriptions. Lavanya will export the architecture diagram from Draw.io and insert into the document.

---

## 4. Requirements Discussion

### Functional Requirements

The team walked through all 7 feature groups:

1. **Authentication & Profile (FR-1 to FR-6)** – Confirmed JWT-based auth, bcrypt passwords, profile for AI personalization.
2. **Job Management & Pipeline (FR-7 to FR-15)** – CRUD operations, 6 status values, Kanban view, basic analytics.
3. **Gmail Integration (FR-16 to FR-23)** – OAuth 2.0 connect/disconnect, push or 15-min polling, email parsing and job matching.
4. **Status Classification (FR-24 to FR-30)** – Rule-based first, LLM fallback, confidence threshold of 0.85, pending suggestions queue.
5. **AI Apply Assistant (FR-31 to FR-37)** – Resume bullets, cover letter, keyword gap analysis, editable output only.
6. **Notifications & Reminders (FR-38 to FR-42)** – Configurable follow-up intervals (7/14/21 days), assessment deadline alerts.
7. **Audit Trail (FR-43 to FR-45)** – Evidence for every status change, history timeline per job.

**Discussion Point:** Tejasri raised concern about Gmail push webhook needing a public URL. Team agreed to use ngrok for development and flag this as an open issue in the SRS.

**Discussion Point:** LLM provider is still not finalized. Tejasri and Ruchitha will benchmark OpenAI vs Groq by Week 6 and update the document.

### Non-Functional Requirements

Samhitha led the review of NFRs. Key points discussed:

- Performance: 2-second page load, 30-second email processing, 500ms API responses
- Security: bcrypt passwords, encrypted OAuth tokens, minimal Gmail scopes
- Maintainability: PEP 8 + ESLint, 70% test coverage target
- Portability: Full Docker containerization required

---

## 5. Three-Phase Development Plan

The team confirmed the incremental development plan:

| Phase | Weeks | Focus |
|-------|-------|-------|
| Phase 1 | 1–4 | Core job tracker, CRUD APIs, user auth, basic UI |
| Phase 2 | 5–7 | Gmail OAuth, email ingestion, status classification |
| Phase 3 | 8–10 | AI assistant, notifications, audit trail, testing |

**Decision:** MVP for Phase 1 must be fully functional before Gmail work begins in Phase 2.

---

## 6. Section Assignment for Report

| Section | Assigned To |
|---------|-------------|
| Section 1 – Introduction | Venkata Sai Panyam |
| Section 2 – Overall Description + Diagram | Ruchitha + Lavanya |
| Section 3 – System Features (FR-1 to FR-23) | Tejasri Pasupuleti |
| Section 3 – System Features (FR-24 to FR-45) | Ruchitha Dammalapati |
| Section 4 – External Interfaces | Adithi Reddy Arikatla |
| Section 5 – Non-Functional Requirements | Samhitha Reddy Mallu |
| Section 6 + Appendices | Lavanya Vemireddy |
| Three-Phase Plan | Venkata Sai Panyam |
| Member Contribution Table | Lavanya Vemireddy |
| Final compilation and formatting | Venkata Sai Panyam |

---

## 7. Open Issues Logged

1. Final LLM provider (OpenAI vs Groq) – Owner: Tejasri – Status: Open
2. Gmail push webhook needs public URL (ngrok for dev) – Owner: Venkata Sai – Status: Open
3. Confidence threshold value (0.85) needs testing to confirm – Owner: Ruchitha – Status: TBD
4. Email body assessment deadline extraction accuracy unclear – Owner: Tejasri – Status: TBD

---

## 8. Action Items

| Action | Owner | Due |
|--------|-------|-----|
| Export Draw.io architecture diagram as PNG | Lavanya | Before submission tonight |
| Insert diagram into Section 2.1 of the report | Lavanya | Before submission tonight |
| Finalize and compile full Deliverable-2.docx | Venkata Sai | 11:00 PM tonight |
| Push Deliverable-2 to GitHub /docs folder | Venkata Sai | 11:30 PM tonight |
| Create note-deliverable-2.txt at repo root | Venkata Sai | 11:30 PM tonight |
| Push MoM to /MoM folder in GitHub | Ruchitha | 11:30 PM tonight |
| Upload Deliverable-2 to Canvas | Venkata Sai | 11:59 PM tonight |
| Begin Phase 1 (FastAPI + React scaffold) | Tejasri + Adithi | Week of Feb 24 |

---

## 9. Next Meeting

**Date:** TBD – end of Week 4 (approx. March 2026)
**Purpose:** Phase 1 progress review and Phase 2 kickoff planning

---

_Minutes recorded by: Lavanya Vemireddy_
_Approved by: Venkata Sai Panyam_