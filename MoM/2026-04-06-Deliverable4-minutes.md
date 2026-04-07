# Meeting Minutes – Deliverable 4 (Phase 2)
**Date:** April 6, 2026  
**Time:** 7:00 PM – 8:30 PM CDT  
**Location:** Online (Discord)  
**Facilitator:** Venkata Sai Panyam  
**Note-taker:** Lavanya Vemireddy

---

## Attendees
- Venkata Sai Panyam
- Ruchitha Dammalapati
- Tejasri Pasupuleti
- Adithi Reddy Arikatla
- Samhitha Reddy Mallu
- Lavanya Vemireddy

---

## Agenda
1. Phase 2 implementation status review
2. Integration testing results
3. Report review and final touches
4. GitHub submission checklist

---

## Discussion

### 1. Phase 2 Status Review
- All Phase 2 features implemented and working via Docker Compose.
- Gmail OAuth2 flow tested end-to-end with real Google accounts.
- APScheduler confirmed polling every 15 minutes; 3 real job emails classified correctly.
- AI resume and cover letter generation working with GPT-4o-mini.
- All 10 Phase 2 unit tests passing (5 gmail + 5 ai). Total: 19 tests pass.

### 2. Integration Testing Results
- Bug fixed: APScheduler creating duplicate jobs on hot-reload → moved to lifespan context manager.
- Bug fixed: Fernet key not loaded in Docker → added FERNET_KEY to docker-compose.yml env section.
- Bug fixed: NotificationBanner polling interval not cleared on unmount → added useEffect cleanup.

### 3. Report Review
- Lavanya completed final formatting and spell-check.
- All 9 sections verified against Deliverable 4 rubric criteria.
- UML diagrams exported as PNG and inserted into Word document.

### 4. GitHub Submission Checklist
- [x] phase2/ folder with full backend and frontend
- [x] Note-deliverable-4.txt at repo root
- [x] inspection-code-team-name-phase2.docx at repo root
- [x] Deliverable-4.pdf in docs/Deliverable 4/
- [x] UML .drawio files in docs/Deliverable 4/uml/
- [x] Meeting minutes in MoM/
- [x] README.md updated with Phase 2 setup instructions

---

## Action Items
| Task | Owner | Due |
|------|-------|-----|
| Final push to GitHub | Lavanya | April 6, 11:59 PM |
| Canvas submission (PDF + inspection doc) | Samhitha | April 6, 11:59 PM |

---

## Next Steps
- Phase 3 planning begins next week
- Review FR-31 to FR-42 from Deliverable 2 (notification system, advanced analytics, deployment)
