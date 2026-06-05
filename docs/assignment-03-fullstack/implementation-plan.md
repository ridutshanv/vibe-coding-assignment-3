# Assignment 03 — Full-stack: Implementation Plan

Extends the A2 MVP into a deployed React + FastAPI + Supabase application.

## 1. What changes from the MVP

| Aspect | A2 MVP | A3 Full-stack |
| --- | --- | --- |
| Data | In-memory + localStorage | Supabase (Postgres) |
| Backend | None | FastAPI (Python) |
| Persistence | Lost on refresh | Saved & retrieved server-side |
| Secrets | None | Supabase keys in backend env vars |
| Hosting | Local | Vercel (frontend + backend) |
| Source control | Local | GitHub |

The **UI is unchanged** — we swap the data layer from `mockStore` to `apiClient`.

## 2. Build steps

1. **Supabase schema** — write `supabase/schema.sql` (tables, constraints, seed). Run in the
   Supabase SQL editor.
2. **Backend** — FastAPI app:
   - `app/config.py` reads env vars.
   - `app/db.py` builds the `supabase-py` client.
   - `app/models.py` Pydantic schemas.
   - `app/routers/*` one router per entity.
   - `app/main.py` wires routers + CORS.
   - `api/index.py` + `vercel.json` for Vercel deployment.
   - `requirements.txt`.
3. **Frontend wiring** — `apiClient` implementing the same interface as `mockStore`; select via
   `VITE_API_BASE_URL`. Add `.env.example`.
4. **Security** — confirm no keys in frontend; `.gitignore` excludes `.env*`.
5. **Deploy** — follow `deployment-guide.md` (Supabase project → backend on Vercel → frontend on Vercel).
6. **GitHub** — push repo; verify structure & `.gitignore`.
7. **Docs** — complete `prompt-document.md` (with GitHub URL) and `video-script.md`.
8. **Peer review** — complete 3 reviews from the template against group members' live apps.

## 3. Folder structure (A3 additions)

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── config.py
│   ├── db.py
│   ├── models.py
│   └── routers/
│       ├── __init__.py
│       ├── auth.py
│       ├── businesses.py
│       ├── workers.py
│       ├── shifts.py
│       ├── availability.py
│       └── swaps.py
├── api/
│   └── index.py            # Vercel entrypoint
├── requirements.txt
├── vercel.json
├── .env.example
└── README.md

supabase/
├── schema.sql
└── README.md

frontend/                    # same app, apiClient added
└── src/services/apiClient.js
```

## 4. Definition of done

See the acceptance checklist in `requirements.md`.
