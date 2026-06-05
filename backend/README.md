# ShiftSync — Backend (FastAPI + Supabase)

Python backend for ShiftSync. Connects to Supabase (Postgres) when configured, with an
in-memory fallback for local development.

## Run locally

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows PowerShell
# source .venv/bin/activate     # macOS/Linux
pip install -r requirements.txt
copy .env.example .env          # fill in Supabase values (optional for in-memory mode)
uvicorn app.main:app --reload --port 8000
```

- Health check: <http://localhost:8000/api/health>
- Interactive docs: <http://localhost:8000/docs>

Without Supabase env vars, the API runs against an in-memory store seeded with demo data —
handy for development. Set `SUPABASE_URL` and `SUPABASE_SERVICE_KEY` to persist to Postgres.

## Structure

```
app/
  main.py        # FastAPI app + CORS + routers
  config.py      # env-var settings
  db.py          # Supabase / in-memory repository
  models.py      # Pydantic schemas
  routers/       # auth, businesses, workers, shifts, availability, swaps
api/index.py     # Vercel serverless entrypoint
vercel.json      # Vercel Python build config
```

## Security

Supabase keys are read from environment variables only (`app/config.py`) and are never
hardcoded or sent to the frontend. See `docs/assignment-03-fullstack/deployment-guide.md`.

## Endpoints

| Method | Path |
| --- | --- |
| GET | `/api/health` |
| POST | `/api/auth/login` |
| GET/POST | `/api/businesses` |
| GET/POST | `/api/workers` |
| GET/POST | `/api/shifts` |
| POST | `/api/shifts/publish` |
| GET/PUT | `/api/availability` |
| GET/POST | `/api/swaps` |
