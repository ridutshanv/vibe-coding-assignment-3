# ShiftSync — Architecture (Assignment 03)

## 1. High-level diagram

```
┌──────────────────────────┐        HTTPS / JSON        ┌──────────────────────────┐
│   React frontend (Vite)  │  ───────────────────────►  │   FastAPI backend (Py)   │
│   - SPA, React Router    │                            │   - REST endpoints       │
│   - api client          │  ◄───────────────────────  │   - pydantic validation  │
│   - VITE_API_BASE_URL    │                            │   - supabase-py client   │
└──────────────────────────┘                            └────────────┬─────────────┘
        deployed on Vercel                                           │ service key (env var)
                                                                     ▼
                                                        ┌──────────────────────────┐
                                                        │   Supabase (Postgres)    │
                                                        │   tables: businesses,    │
                                                        │   workers, shifts,       │
                                                        │   availability, swaps    │
                                                        └──────────────────────────┘
```

**Key security decision:** the browser **never** talks to Supabase directly and never holds
the Supabase service key. All data access goes through the FastAPI backend, which holds the
key as a server-side environment variable. This keeps credentials out of the frontend bundle
(an explicit A3 requirement).

---

## 2. Components

### Frontend (`frontend/`)
- React 18 + Vite + React Router.
- A single **data layer** (`src/services/`) with two implementations behind one interface:
  - `mockStore` — in-memory + localStorage (Assignment 2 MVP mode).
  - `apiClient` — talks to FastAPI (Assignment 3 mode).
- Selection is automatic: if `VITE_API_BASE_URL` is set, use `apiClient`; otherwise `mockStore`.
- No secrets in the frontend. Only the public API base URL is configured.

### Backend (`backend/`)
- FastAPI app (`app/main.py`) with routers per entity (`businesses`, `workers`, `shifts`,
  `availability`, `swaps`, plus `auth` mock login).
- Pydantic models for request/response validation.
- `supabase-py` client created from env vars (`SUPABASE_URL`, `SUPABASE_SERVICE_KEY`).
- CORS configured to allow the deployed frontend origin.
- Deployable as a Vercel Python serverless function via `api/index.py` + `vercel.json`.

### Database (`supabase/`)
- `schema.sql` — table definitions, constraints, indexes, and seed data.
- Tables mirror the data model below.

---

## 3. Data model (Postgres)

```sql
businesses(id uuid pk, name text, type text, timezone text, created_at timestamptz)
workers(id uuid pk, business_id uuid fk, name text, mobile text, role text,
        max_hours int, consent_given bool, consent_at timestamptz, created_at timestamptz)
shifts(id uuid pk, business_id uuid fk, shift_date date, start_time time, end_time time,
       role text, assigned_worker_id uuid fk null, status text, created_at timestamptz)
availability(id uuid pk, worker_id uuid fk, day_of_week text, available bool)
swap_requests(id uuid pk, shift_id uuid fk, requester_id uuid fk, status text,
              created_at timestamptz)
```

`status` values: `shifts.status ∈ {draft, published, swap_requested}`;
`swap_requests.status ∈ {pending, approved, rejected}`.

---

## 4. API surface

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness check |
| `POST` | `/api/auth/login` | Mock login → returns user + role |
| `GET/POST` | `/api/businesses` | List / create business |
| `GET/POST` | `/api/workers` | List / create worker (records consent) |
| `GET/POST` | `/api/shifts` | List / create shift |
| `POST` | `/api/shifts/publish` | Publish all draft shifts for a business |
| `GET/PUT` | `/api/availability` | Get / set a worker's weekly availability |
| `GET/POST` | `/api/swaps` | List / create swap requests |

All responses are JSON. Errors use standard HTTP status codes with a `{ "detail": ... }` body.

---

## 5. Environment variables

| Where | Variable | Example | Secret? |
| --- | --- | --- | --- |
| Backend | `SUPABASE_URL` | `https://xxxx.supabase.co` | No (but kept in env) |
| Backend | `SUPABASE_SERVICE_KEY` | `eyJhbGci...` | **Yes** |
| Backend | `FRONTEND_ORIGIN` | `https://shiftsync.vercel.app` | No |
| Frontend | `VITE_API_BASE_URL` | `https://shiftsync-api.vercel.app` | No |

Local development uses `backend/.env` and `frontend/.env.local` (both git-ignored). Example
templates are committed as `.env.example`.

---

## 6. Request lifecycle (example: worker submits availability)

1. Worker taps days in `AvailabilityPage` and clicks Save.
2. Frontend `apiClient.setAvailability(workerId, days)` → `PUT /api/availability`.
3. FastAPI validates with Pydantic, upserts rows via `supabase-py`.
4. Supabase persists rows; returns the saved set.
5. Backend returns JSON; frontend shows the success/confirmation screen.
6. On the roster screen, `GET /api/shifts` retrieves persisted shifts to render the grid.
