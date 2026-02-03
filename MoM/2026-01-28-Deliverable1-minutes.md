
***

## MoM – 2026-01-28-Deliverable1-minutes.md  
(put this in `MoM/2026-01-28-Deliverable1-minutes.md`)

```markdown
# Minutes of Meeting – Deliverable 1 Kickoff

**Date:** 28 January 2026  
**Time:** 7:00 PM – 8:00 PM CST  
**Mode:** Online (Zoom)  

## Attendees

- Venkata Sai Panyam  
- Samhitha Reddy Mallu  
- Lavanya Vemireddy  
- Ruchitha Dammalapati  
- Tejasri Pasupuleti  
- Adithi Reddy Arikatla  

_All team members were present._

---

## 1. Agenda

1. Introductions and confirming team members roles 
2. Selecting project idea  
3. Understanding Deliverable 1 requirements  
4. Assigning roles and responsibilities  
5. Choosing initial tech stack  
6. Planning timeline and task split for Deliverable 1  

---

## 2. Project Idea Discussion

- Multiple ideas were briefly discussed (e.g., generic task tracker, course planner, etc.).  
- The team agreed to proceed with **“AI Agent Job Application Tracker with Gmail Auto-Status Updates”** as it is:
  - Highly relevant to everyone’s current job search  
  - Technically interesting (Gmail API + AI + full-stack)  
  - Useful for international students needing clear, auditable tracking  

**Decision:** Project idea finalized as “AI Agent Job Application Tracker with Gmail Auto-Status Updates”.

---

## 3. Deliverable 1 Requirements Review

The team went through the Deliverable 1 document and rubric:

- Need a **5–7 page report** (11 pt, single-spaced) covering:
  - Project title, group name, team members
  - Detailed project description (problem, motivation, users, tech)
  - Initial timeline and milestones (with at least one Gantt/PERT chart)
  - Risk management (top 3 risks, monitoring, reevaluation, contingency)
  - Team roles
  - Member contribution table
- Need to prepare:
  - PowerPoint slide deck
  - 5-minute presentation video
- GitHub requirements:
  - README listing directory structure
  - Folder structure for source code, planning documents, reports, and meeting minutes
  - Initial minutes of meeting file
  - `note-deliverable-1.txt` mapping deliverable files and their locations

**Decision:** One combined report file (`Deliverable-I.docx`) will contain all written sections; slides and video will be stored under `Deliverable 1/`.

---

## 4. Role Assignments

Based on interests and strengths:

- **Venkata Sai Panyam** – Project Management Lead, Configuration Management  
- **Tejasri Pasupuleti** – Backend Implementation Lead, AI Integration Co-Lead  
- **Samhitha Reddy Mallu** – Testing Lead  
- **Adithi Reddy Arikatla** – Frontend Implementation Lead, System Admin Co-Lead  
- **Ruchitha Dammalapati** – Requirements Lead, AI Integration Co-Lead, Documentation Co-Lead  
- **Lavanya Vemireddy** – Design Lead, Demo/Presentation Lead, Documentation Co-Lead  

**Decision:** Roles confirmed; can be adjusted later if needed but will be used in Deliverable 1.

---

## 5. Tech Stack Decision

The team discussed different options (React vs Next.js, Node.js vs FastAPI, etc.).

After discussion:

- **Frontend:** React.js with Vite (for faster dev environment and simplicity)  
- **Backend:** Python FastAPI (good for async APIs and AI integration)  
- **Database:** PostgreSQL (relational, reliable)  
- **Async Processing:** Redis or similar queue for email processing  
- **Integrations:** Gmail API (OAuth 2.0) and external LLM API providers  

**Decision:** Tech stack finalized as React.js + Vite frontend and FastAPI backend.

---

## 6. Timeline Planning (High-Level)

The team created a rough 10-week plan:

- Weeks 1–2: Proposal, roles, repo setup, requirements, initial wireframes  
- Weeks 3–5: Core job tracker UI, FastAPI APIs, basic Gmail connection  
- Weeks 6–8: Status classification, AI assistant features, notifications  
- Weeks 9–10: Testing, polishing, final documentation, and demo prep  

A more detailed week-by-week breakdown will be included in the Deliverable 1 document and slides.

---

## 7. Task Distribution for Deliverable 1

- **Report Drafting:**
  - Problem, motivation, target users: Ruchitha + Lavanya  
  - Feature descriptions and architecture: Tejasri + Adithi  
  - Risk management: Samhitha + Venkata Sai  
  - Timeline and Gantt chart: Venkata Sai + Lavanya  
  - Team roles and contribution table: Lavanya  

- **PPT & Video:**
  - Slides: Lavanya (lead) with inputs from all  
  - Script: Lavanya + Venkata Sai  
  - Recording: Shared between 2–3 members (TBD based on availability)

- **GitHub and Files:**
  - Repo + structure + README: Venkata Sai  
  - note-deliverable-1.txt: Venkata Sai  
  - Minutes of meeting file: Ruchitha  

**Decision:** First draft of report and slides to be completed by [insert date, e.g., 2026-02-01]; final edits one day before deadline.

---

## 8. Next Steps

- All members:  
  - Review and expand their assigned sections in the report.  
  - Share content in a common document before final compilation.

- Venkata Sai:  
  - Finalize GitHub structure and push README + note-deliverable-1.txt.

- Lavanya:  
  - Finalize PPT theme and integrate content from team.  
  - Prepare and share presentation script.

- Ruchitha:  
  - Push this MoM file to `MoM/2026-01-28-Deliverable1-minutes.md`.

---

## 9. Meeting Close

The meeting ended at 8:00 PM CST.  
Next planned sync: [insert next meeting date/time, e.g., 2026-01-30, 7:00 PM CST] for progress check on Deliverable 1.
