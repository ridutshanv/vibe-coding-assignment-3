# ShiftSync — Project Overview

> Single source of truth for the **BUS4012 – Vibe Coding for Startups** assignment work
> (Assignment 02: MVP, and Assignment 03: Full-stack Development & Peer Review).

---

## 1. The product

**ShiftSync** is a lightweight shift-management web app for **small Australian casual-work
businesses** (cafés, retail shops, small hospitality teams). It replaces the messy
"WhatsApp roster" workflow with a simple, purpose-built tool.

There are two user roles:

| Role | What they do |
| --- | --- |
| **Manager** | Sets up the business, creates shifts, reviews the weekly roster grid, and publishes the roster to workers. |
| **Worker** | Enters minimal personal details (with explicit consent), sets weekly availability, views the published roster, and requests shift swaps. |

**End goal:** *Replace ad-hoc WhatsApp rostering for small teams with fast roster creation,
instant worker visibility, and simple swap requests — and nothing extra.*

Every screen maps back to that goal. The product is deliberately minimal.

---

## 2. How the two assignments relate

These are two submissions for the same product, building on each other:

```
Assignment 1 (pitch + Figma)   ──►   Assignment 2 (MVP, frontend-only)   ──►   Assignment 3 (full-stack, deployed)
        (prior work)                  this repo: frontend in mock mode          this repo: frontend + FastAPI + Supabase
```

- **Assignment 02 (MVP):** A working front-end demonstrating the *core flow* with no
  permanent storage. In this repo, that is the React app running in **mock mode**
  (in-memory data, no backend required).
- **Assignment 03 (Full-stack):** The same app, now backed by a **Python (FastAPI)**
  backend and a **Supabase** database, deployed to **Vercel**, committed to GitHub, with
  secrets handled via environment variables. Adds peer-review deliverables.

> One codebase, two modes. The frontend automatically uses the live backend when
> `VITE_API_BASE_URL` is configured, and falls back to a local mock service otherwise.
> This lets the *exact same UI* serve as both the A2 MVP and the A3 front-end.

---

## 3. Repository structure

```
ridutshan-assignment/
├── documentation/                 # Original assignment PDFs (provided)
├── docs/                          # All written deliverables & planning (this folder)
│   ├── 00-project-overview.md
│   ├── WHAT-WE-BUILT.md           # Summary of what's done vs what you submit manually
│   ├── assignment-02-mvp/
│   │   ├── requirements.md
│   │   ├── implementation-plan.md
│   │   ├── prompt-document.md     # SCAFF starting prompt + follow-ups (A2 deliverable)
│   │   └── video-script.md        # 10-min demo script
│   └── assignment-03-fullstack/
│       ├── requirements.md
│       ├── implementation-plan.md
│       ├── architecture.md
│       ├── deployment-guide.md    # Vercel + Supabase step-by-step
│       ├── prompt-document.md     # Prompts appendix (A3 deliverable)
│       ├── video-script.md        # 5-min demo script
│       └── peer-review/
│           ├── peer-review-template.md
│           ├── peer-review-1.md
│           ├── peer-review-2.md
│           └── peer-review-3.md
├── frontend/                      # React (Vite) app — A2 MVP + A3 front-end
├── backend/                       # FastAPI + Supabase — A3 backend
├── supabase/                      # Database schema & seed SQL
├── .gitignore
└── README.md
```

---

## 4. Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Frontend | **React 18 + Vite + React Router** | Fast dev server, required by A3, simple SPA routing. |
| Styling | Plain CSS (design-token based) | No heavy dependency; full control of the polished UI. |
| Backend | **Python + FastAPI** | Modern, typed, async, deploys cleanly to Vercel serverless. |
| Database | **Supabase (Postgres)** | Required by A3; managed Postgres + dashboard for the demo. |
| Hosting | **Vercel** | Required by A3; hosts both the React build and the Python API. |
| Source control | **GitHub** | Required by A3. |

---

## 5. What can and cannot be auto-generated

| Deliverable | Status |
| --- | --- |
| MVP front-end (A2) | ✅ Built (React, mock mode) |
| Full-stack app (A3): React + FastAPI + Supabase | ✅ Built |
| Supabase schema | ✅ Written (`supabase/schema.sql`) |
| Prompt documents (A2 & A3) | ✅ Drafted |
| Video scripts (A2 & A3) | ✅ Drafted (you record the actual video on camera) |
| Deployment to Vercel/Supabase | ⚙️ Guided — you run the steps in `deployment-guide.md` (needs your accounts) |
| GitHub repo | ⚙️ Guided — you create the remote & push |
| 3 × Peer reviews (A3 Part B) | 📝 Templates + filled-out structure ready — **you** complete them against your group members' live apps with real screenshots |
| On-camera demo videos | 🎥 You record — scripts provided |

---

## 6. Quick start

See `README.md` at the repository root for run/build instructions for both the frontend
and the backend, and `docs/assignment-03-fullstack/deployment-guide.md` for deployment.
