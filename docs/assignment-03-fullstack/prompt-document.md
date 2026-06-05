# Assignment 03 — Prompt Document (ShiftSync Full-stack)

**GitHub repository URL:** `https://github.com/<your-username>/shiftsync`  ← *replace before submitting*

**Live application URL:** `https://shiftsync.vercel.app`  ← *replace with your Vercel URL*

> This is the prompts **appendix** required by Assignment 03. It lists the main prompts and
> key follow-up prompts used to develop the deployed application, each with a brief explanation.
> (The A2 MVP prompts are in `docs/assignment-02-mvp/prompt-document.md`; these focus on the
> full-stack build.)

---

## Main prompts

### M1 — Backend scaffolding (FastAPI + Supabase)
> "Create a Python **FastAPI** backend for ShiftSync that connects to **Supabase**. Read
> `SUPABASE_URL` and `SUPABASE_SERVICE_KEY` from environment variables (never hardcode them).
> Add Pydantic models and REST routers for businesses, workers (recording consent), shifts,
> availability, and swap requests, plus a mock `/api/auth/login` and a `/api/health` endpoint.
> Configure CORS for the deployed frontend origin."
*Intended to achieve:* the Python backend with secure, env-var-based Supabase access and the
full REST surface the frontend needs.

### M2 — Database schema
> "Write `supabase/schema.sql` with tables for businesses, workers, shifts, availability, and
> swap_requests using UUID primary keys, foreign keys, status check constraints, helpful
> indexes, and a small set of realistic seed rows."
*Intended to achieve:* a persistent, well-constrained Postgres schema that matches the API.

### M3 — Wire the React frontend to the backend
> "Add an `apiClient` to the React app that implements the same interface as the existing mock
> data store and calls the FastAPI endpoints. Select the implementation automatically: use the
> API client when `VITE_API_BASE_URL` is set, otherwise fall back to the mock store. Keep all
> Supabase credentials out of the frontend."
*Intended to achieve:* persistence end-to-end while keeping the UI unchanged and credentials
server-side only.

### M4 — Deployment configuration
> "Add `vercel.json` and an `api/index.py` entrypoint so the FastAPI app deploys as a Vercel
> Python serverless function, and document the Supabase + Vercel + GitHub deployment steps."
*Intended to achieve:* a reproducible path to the live URL required for the deployment marks.

---

## Key follow-up prompts

### F1 — Secure credential handling
> "Audit the project to ensure no Supabase keys or connection strings appear in the frontend
> bundle or in git. Add `.env.example` files and a `.gitignore` that excludes all `.env*` files,
> `node_modules`, and build output."
*Addressed:* the explicit A3 requirement that sensitive credentials are env vars only and not
exposed in the frontend.

### F2 — Publish endpoint & status flow
> "Add a `POST /api/shifts/publish` endpoint that flips all `draft` shifts for a business to
> `published`, and make the manager 'Publish' button call it and show the success screen."
*Addressed:* connecting the manager's core action to real persisted state changes.

### F3 — Consent persistence
> "When a worker submits their details, persist `consent_given` and a `consent_at` timestamp in
> Supabase, and reject the request if consent is not given."
*Addressed:* enforcing the ethics/consent rule at the data layer, not just the UI.

---

## Notes for the marker
- Architecture, env vars, and request lifecycle: see `architecture.md`.
- Deployment + security checklist: see `deployment-guide.md`.
