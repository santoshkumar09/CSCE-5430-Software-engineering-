# AI Agent Job Application Tracker with Gmail Auto-Status Updates

Project Title: AI Agent Job Application Tracker with Gmail Auto Status Updates
Group Name: 6 engineers
Course: CSCE 5430 – Spring 2026
Instructor: Hyunsook Do


## Team Members

- Venkata Sai Panyam  
- Samhitha Reddy Mallu  
- Lavanya Vemireddy  
- Ruchitha Dammalapati  
- Tejasri Pasupuleti  
- Adithi Reddy Arikatla  

## Project Overview

This project is a full-stack web application that helps students and early-career engineers track their job applications in one centralized place. The system connects to Gmail to automatically detect application-related emails, updates the job status in a structured pipeline, and uses AI to generate customized resume bullets and cover letters for each job.

Key ideas:
- Structured pipeline: Saved → Applied → Online Assessment → Interview → Offer/Reject
- Gmail-based auto status updates with an evidence trail
- AI “apply assistant” for tailored application materials
- Notifications for follow-ups and deadlines

## Technology Stack (Planned)

- **Frontend:** React.js + Vite  
- **Backend:** Python FastAPI  
- **Database:** PostgreSQL  
- **Async / Queue:** Redis or similar queue system (for email processing)  
- **Integrations:** Gmail API (OAuth 2.0, push/poll), external LLM APIs  

## Repository Structure

```text
.
├── docs/                           # Project documents (high-level)
├── Deliverable 1/                  # Deliverable 1 specific artifacts
│   ├── Deliverable-I.docx          # Deliverable 1 report
│   ├── Deliverable-I-Presentation.mp4  # Deliverable 1 video presentation
│   └── Deliverable-I-Presentation.pptx # Deliverable 1 slide deck
├── MoM/                            # Minutes of Meeting (MoM)
│   └── 2026-01-28-Deliverable1-minutes.md
├── src/                            # Source code (to be populated in later deliverables)
│   └── Group-Info/                 # Initial placeholder / group-related info
├── note-deliverable-1.txt          # Map of deliverable files and locations
└── README.md                       # This file
