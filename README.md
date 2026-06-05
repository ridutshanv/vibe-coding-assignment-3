# ShiftSync — BUS4012 Assignment 2 & 3

Shift-management MVP for small Australian casual-work businesses. Replaces ad-hoc WhatsApp
rostering with fast shift creation, worker visibility, and simple swap requests.

**Student:** Ridutshan Vigneswaran · **Student ID:** 22349743 · **Course:** BUS4012

---

## Repository structure

```
ridutshan-assignment/
├── documentation/          # Official assignment PDFs + index
├── docs/                   # Requirements, plans, prompt docs, video scripts, peer reviews
├── frontend/               # React (Vite) — A2 MVP + A3 frontend
├── backend/                # FastAPI (Python) — A3 backend
├── supabase/               # Postgres schema + seed data
└── README.md
```

See [`docs/00-project-overview.md`](docs/00-project-overview.md) for how Assignment 2 and 3 relate.

---

## Quick start

### Frontend only (Assignment 2 MVP — mock mode)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. No backend required — data is stored in-memory + localStorage.

### Full stack (Assignment 3)

**Terminal 1 — backend:**

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows
pip install -r requirements.txt
copy .env.example .env          # fill in Supabase credentials (optional for local dev)
uvicorn app.main:app --reload --port 8000
```

**Terminal 2 — frontend:**

```bash
cd frontend
npm install
copy .env.example .env.local    # set VITE_API_BASE_URL=http://localhost:8000
npm run dev
```

Without Supabase credentials the backend uses an in-memory store. With credentials it
persists to Supabase.

---

## Deployment

Follow [`docs/assignment-03-fullstack/deployment-guide.md`](docs/assignment-03-fullstack/deployment-guide.md)
for Vercel + Supabase + GitHub setup.

---

## Deliverables checklist

| Deliverable | Location |
| --- | --- |
| A2 requirements & plan | `docs/assignment-02-mvp/` |
| A2 prompt document | `docs/assignment-02-mvp/prompt-document.md` |
| A2 video script (10 min) | `docs/assignment-02-mvp/video-script.md` |
| A3 requirements & plan | `docs/assignment-03-fullstack/` |
| A3 architecture | `docs/assignment-03-fullstack/architecture.md` |
| A3 deployment guide | `docs/assignment-03-fullstack/deployment-guide.md` |
| A3 prompt document | `docs/assignment-03-fullstack/prompt-document.md` |
| A3 video script (5 min) | `docs/assignment-03-fullstack/video-script.md` |
| Peer review templates | `docs/assignment-03-fullstack/peer-review/` |
