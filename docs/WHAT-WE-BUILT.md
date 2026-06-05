# What Was Built — Parts 2 & 3

This document summarises what exists in the repository and what you still need to do manually
(record videos, deploy, complete peer reviews).

---

## Part 2 — Assignment 02: MVP Development (40%)

### Requirements (from official brief)

| Requirement | Status | Where |
| --- | --- | --- |
| Login screen with role toggle | ✅ Built | `frontend/src/pages/LoginPage.jsx` |
| 2–3 information-entry screens | ✅ Built | Manager: business setup, create shift. Worker: details + consent, availability |
| Success/failure confirmation screen | ✅ Built | `PublishSuccessPage`, `SwapSuccessPage` |
| Prompt document (SCAFF + follow-ups) | ✅ Drafted | `docs/assignment-02-mvp/prompt-document.md` |
| 10-minute demo video script | ✅ Drafted | `docs/assignment-02-mvp/video-script.md` |

### What we built

- **React (Vite) SPA** in mock mode — no backend required for A2 demo
- **390px phone shell** UI with green-teal brand (`#1D9E75`)
- **Manager flow:** login → business setup → create shift → weekly roster grid → publish → success
- **Worker flow:** login → details + mandatory consent → availability → roster/swap tabs → swap success
- **Ethics:** plain-English `ConsentBox`, data minimisation, consent gate before progression
- **UI polish:** colour-coded weekly calendar, status badges, form validation

### How to demo (A2)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Log in with any email/password, pick Manager or Worker.

### You still need to

- [ ] Record the **10-minute video** using `video-script.md`
- [ ] Export `prompt-document.md` to Word/PDF for LMS submission

---

## Part 3 — Assignment 03: Full-stack & Peer Review (40%)

### Part A — Individual development (20 marks)

| Requirement | Status | Where |
| --- | --- | --- |
| React frontend | ✅ Built | `frontend/` |
| Python backend | ✅ Built | `backend/` (FastAPI) |
| Supabase persistence | ✅ Schema ready | `supabase/schema.sql` + backend `db.py` |
| Environment variables for secrets | ✅ Configured | `backend/.env.example`, `frontend/.env.example` |
| GitHub repo | ⚙️ You push | See `deployment-guide.md` |
| Vercel deployment | ⚙️ You deploy | See `deployment-guide.md` |
| 5-minute demo video | 📝 Script ready | `docs/assignment-03-fullstack/video-script.md` |
| Prompt document + GitHub URL | 📝 Draft ready | `docs/assignment-03-fullstack/prompt-document.md` |

### What we built

- Same React UI wired to **FastAPI** via `apiClient` when `VITE_API_BASE_URL` is set
- Backend routers for auth, businesses, workers, shifts, availability, swaps
- Supabase repository with in-memory fallback for local dev without credentials
- Vercel config for both `frontend/` and `backend/`
- Architecture, deployment, and security docs

### How to run full stack locally

```bash
# Terminal 1
cd backend
.venv\Scripts\activate
uvicorn app.main:app --reload --port 8000

# Terminal 2
cd frontend
# .env.local: VITE_API_BASE_URL=http://localhost:8000
npm run dev
```

### You still need to

- [ ] Create Supabase project and run `supabase/schema.sql`
- [ ] Push to GitHub
- [ ] Deploy backend + frontend to Vercel (see `deployment-guide.md`)
- [ ] Add GitHub URL to `prompt-document.md`
- [ ] Record the **5-minute demo video**

### Part B — Peer review (20 marks)

| Requirement | Status | Where |
| --- | --- | --- |
| 3 × peer review documents | 📝 Templates ready | `docs/assignment-03-fullstack/peer-review/` |
| ≥5 annotated screenshots each | ⚙️ You capture | From peers' live apps |
| Application overview, UI, flow, security, feedback | 📝 Template sections | `peer-review-template.md` |

### You still need to

- [ ] Review each group member's live app
- [ ] Capture ≥5 annotated screenshots per peer
- [ ] Complete `peer-review-1.md`, `peer-review-2.md`, `peer-review-3.md`

---

## Folder structure (final)

```
ridutshan-assignment/
├── documentation/              # Official PDFs + README index
├── docs/
│   ├── 00-project-overview.md
│   ├── WHAT-WE-BUILT.md        # ← this file
│   ├── assignment-02-mvp/      # A2 requirements, plan, prompts, video script
│   └── assignment-03-fullstack/ # A3 requirements, plan, architecture, deployment, peer reviews
├── frontend/                   # React app (A2 mock + A3 live)
├── backend/                    # FastAPI (A3)
├── supabase/                   # Postgres schema
├── .gitignore
└── README.md
```
