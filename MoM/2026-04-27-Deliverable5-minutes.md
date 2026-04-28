# Meeting Minutes – Deliverable 5 (Phase 3)
**Date:** April 27, 2026  
**Time:** 6:30 PM – 8:00 PM CDT  
**Location:** Online (Discord)  
**Facilitator:** Venkata Sai Panyam  
**Note-taker:** Lavanya Vemireddy

---

## Attendees
- Venkata Sai Panyam ✅
- Ruchitha Dammalapati ✅
- Tejasri Pasupuleti ✅
- Adithi Reddy Arikatla ✅
- Samhitha Reddy Mallu ✅
- Lavanya Vemireddy ✅

---

## Agenda
1. Phase 3 implementation status review
2. Integration testing results
3. Report review and final touches
4. GitHub submission checklist

---

## Discussion

### 1. Phase 3 Implementation Status Review
- All Phase 3 features implemented and working via Docker Compose.
- AI Apply Assistant tested end-to-end: resume bullets, cover letter, keyword gap, and interview prep all working with GPT-4o-mini.
- Follow-up reminder scheduler confirmed creating notifications for jobs overdue by the configured interval (7/14/21 days).
- Deadline reminder scheduler confirmed creating 24-hour advance notifications for jobs with `assessment_deadline` set.
- Notifications panel (bell icon, unread badge, mark-all-read, dismiss) working on frontend.
- Save to Notes appending correctly to job records without overwriting.
- All 18 Phase 3 tests passing. Total across all phases: 37 tests pass.

### 2. Integration Testing Results
- **Bug fixed:** `AIAssistantService` methods used deprecated `openai.ChatCompletion.create()` → updated to `client.chat.completions.create()` with the v1 SDK.
- **Bug fixed:** APScheduler reminder job accessed ORM relationships outside DB session → wrapped job body in `with SessionLocal() as db:` context manager.
- **Bug fixed:** `AIAssistantPanel` React component was firing API calls on mount via `useEffect` instead of button click → moved all calls to `onClick` handlers with per-tab loading state.
- **Bug fixed:** Alembic migration for `UserPreferences` used `server_default='{}'` without JSONB cast → fixed to `server_default=text("'{}' ::jsonb")`.
- **Bug fixed:** Keyword gap prompt returned a flat array instead of `{matched_keywords, missing_keywords, match_score}` — prompt revised and `json.loads()` fallback added.

### 3. Report Review
- Lavanya completed final formatting and spell-check of Deliverable 5 report.
- All 10 sections verified against Deliverable 5 rubric criteria.
- UML diagrams finalized in draw.io and referenced in report.
- Test cases table reviewed — 7 unit (AI assistant) + 5 unit (notifications) + 6 system tests confirmed.
- Peer review feedback section reflects all 4 items from Phase 2 code inspection session.

### 4. GitHub Submission Checklist
- [x] phase3/ folder with full backend and frontend
- [x] Note-deliverable-5.txt at repo root
- [x] inspection-code-team-name-phase3.docx at repo root
- [x] Deliverable-5.pdf in docs/Deliverable 5/
- [x] UML .drawio files in docs/Deliverable 5/uml/
- [x] Meeting minutes in MoM/
- [x] README.md updated with Phase 3 setup instructions

---

## Action Items
| Task | Owner | Due |
|------|-------|-----|
| Final push to GitHub (phase3 code + docs) | Venkata Sai | April 27, 11:59 PM |
| Canvas submission (PDF + inspection doc) | Samhitha | April 27, 11:59 PM |
| Update README with Phase 3 Docker instructions | Venkata Sai | April 27, 11:59 PM |

---

## Next Steps
- Project complete for CSCE 5430 Spring 2026.
- Potential future enhancements discussed: Gmail push notifications (Pub/Sub), Groq LLM fallback, multi-tenant deployment, mobile-responsive frontend.
- Team agreed to keep repo public for portfolio use.
