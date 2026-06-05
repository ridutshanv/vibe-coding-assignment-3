# Assignment 03 — Application Development & Peer Review: Requirements

Source: `documentation/vibes ass3.pdf`
Weight: **40%** · Type: Individual deployment + peer review (group of 4)

---

## Part A — Individual Development & Deployment

Build on the A2 MVP and develop + **deploy** a fully functional application.

### A.1 Required technical components

- [x] **Frontend developed using React**
- [x] **Backend developed using Python**
- [x] **Supabase database** that stores and retrieves user-submitted data, connected to the backend
- [x] **All screens functional** — data entered by users is **saved to and retrieved from Supabase** (when deployed)
- [ ] Live demo on a **cloud platform (Vercel)** → worth the **2.5 deployment marks** *(you deploy)*
- [x] **Sensitive credentials** (Supabase API keys, DB connection strings) stored as
      **environment variables** — never hardcoded or exposed in frontend code
- [x] **All prompts** used to develop the app included as an **appendix**
- [ ] Project **committed to GitHub**; repo structure shown in the demo *(you push)*

### A.2 Deliverables

**1. A 5-minute demo video that:**
- [ ] Opens with the **live URL visible in the browser address bar**
- [ ] Demonstrates a user completing a **full workflow**, with data **saved to & retrieved from Supabase**
- [ ] Opens the **Supabase Table Editor/dashboard** to confirm data was saved
- [ ] Briefly explains the **architecture** (React frontend, Python backend, Supabase) and how
      **credentials are managed securely**, with a walkthrough of **key prompts**
- [ ] Shows the **GitHub repo** (structure, committed folders, `.gitignore`) — **≤ 45 seconds**

**2. A prompt document that:**
- [ ] Includes **main prompts + a couple of follow-up prompts**, each with a brief explanation
- [ ] Includes the **GitHub URL** of the application

> Files: `prompt-document.md`, `video-script.md`, `architecture.md`, `deployment-guide.md`.

---

## Part B — Peer Review

Review the deployed apps of your **three group members**. Produce **3 separate** structured
written reviews, each with a **minimum of 5 annotated screenshots** from the live app. Reviews
focus on the application from an **end-user perspective** (you do **not** access their database).

Each review must cover:

- [ ] **Application overview** — purpose, target user, problem solved
- [ ] **UI & design** — visual design, layout, colour, typography, consistency
- [ ] **Functionality & user flow** — screens flow logically, buttons/forms work, navigation intuitive
- [ ] **Security** — login/auth flow, how sensitive info is handled in the interface
- [ ] **Constructive feedback** — **≥ 3 specific, actionable** suggestions tied to screenshot evidence
- [ ] **Peer details** — peer's name, role, communication attempts, outcome of the review request
- [ ] If a peer didn't provide time, write a **reflection on your effort** to reach the team lead/members

> Files: `peer-review/peer-review-template.md`, then `peer-review-1/2/3.md`.

---

## Deliverables summary

| Deliverable | Marks | Type |
| --- | --- | --- |
| 5-min demo video + prompt document | 20 | Video (individual) |
| 3 × peer review documents (≥5 screenshots each) | 20 | Written (individual) |
| **Total** | **40** | |

---

## Marking criteria → how we address each

### Part A (20)
| Criterion (marks) | How ShiftSync delivers |
| --- | --- |
| **Cloud Deployment (2.5)** | React + FastAPI both on Vercel, Supabase connected, secrets in env vars — see `deployment-guide.md` |
| **Demo Video Presentation (15)** | Timed script covering live URL, full workflow, Supabase dashboard, architecture, secure creds, GitHub walkthrough |
| **Prompt Document (2.5)** | `prompt-document.md` — all main + follow-up prompts with explanations + GitHub URL |

### Part B (20)
| Criterion (marks) | How addressed |
| --- | --- |
| **App Overview & UI Design (6)** | Template enforces purpose/target user + annotated UI screenshots with specific strengths/weaknesses |
| **Functionality & User Flow (6)** | Template walks the full user flow with annotated screenshots |
| **Security Evaluation (4)** | Template requires login/auth + sensitive-info handling assessment with screenshots |
| **Constructive Feedback (4)** | Template enforces ≥3 specific, evidence-linked, prioritised suggestions |

---

## Acceptance checklist (definition of done for A3)

- [x] React frontend calls FastAPI backend (no direct Supabase access from the browser)
- [x] FastAPI persists & retrieves all entities in Supabase
- [x] No secrets in frontend bundle; backend reads keys from env vars
- [x] `.gitignore` excludes `.env`, `node_modules`, build artifacts
- [ ] App deployed to Vercel; Supabase project live; URL works *(you deploy)*
- [ ] GitHub repo pushed with clean structure *(you push)*
- [x] `prompt-document.md` drafted — add GitHub URL after push
- [x] `video-script.md` (5-min) ready to record
- [ ] **5-minute demo video recorded** (you)
- [ ] 3 peer-review docs completed against real peer apps (≥5 annotated screenshots each)
