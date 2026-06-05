# ShiftSync — Deployment Guide (Supabase + Vercel + GitHub)

This is the step-by-step you follow to get the live URL required by Assignment 03. It needs
**your** Supabase, Vercel, and GitHub accounts.

---

## Step 1 — Create the Supabase project & database

1. Go to <https://supabase.com> → **New project**. Name it `shiftsync`. Choose a region close to
   you (e.g. Sydney). Set a strong database password.
2. When the project is ready, open **SQL Editor** → **New query**.
3. Paste the entire contents of `supabase/schema.sql` and click **Run**. This creates the tables
   and seed data.
4. Open **Project Settings → API** and copy:
   - **Project URL** → this is `SUPABASE_URL`
   - **service_role** secret key → this is `SUPABASE_SERVICE_KEY` (keep this private!)

> Use the **service_role** key only in the backend. Never put it in the frontend.

---

## Step 2 — Push to GitHub

```bash
git init                       # if not already a repo
git add .
git commit -m "ShiftSync: full-stack app (React + FastAPI + Supabase)"
git branch -M main
git remote add origin https://github.com/<you>/shiftsync.git
git push -u origin main
```

Confirm `.gitignore` excluded `.env`, `node_modules`, and build folders (check on GitHub).

---

## Step 3 — Deploy the backend (FastAPI) to Vercel

1. Go to <https://vercel.com> → **Add New… → Project** → import your GitHub repo.
2. Set **Root Directory** to `backend`.
3. Vercel detects `vercel.json` and the Python function in `api/index.py`.
4. Add **Environment Variables** (Project → Settings → Environment Variables):
   - `SUPABASE_URL` = your project URL
   - `SUPABASE_SERVICE_KEY` = your service_role key
   - `FRONTEND_ORIGIN` = `*` for now (tighten to the frontend URL after Step 4)
5. **Deploy**. Note the backend URL, e.g. `https://shiftsync-api.vercel.app`.
6. Test: open `https://shiftsync-api.vercel.app/api/health` → should return `{"status":"ok"}`.

---

## Step 4 — Deploy the frontend (React) to Vercel

1. **Add New… → Project** → import the same repo again (a second Vercel project).
2. Set **Root Directory** to `frontend`. Framework preset: **Vite**.
3. Add **Environment Variable**:
   - `VITE_API_BASE_URL` = your backend URL from Step 3 (no trailing slash)
4. **Deploy**. Note the frontend URL, e.g. `https://shiftsync.vercel.app`.
5. Go back to the **backend** project → set `FRONTEND_ORIGIN` to the frontend URL → redeploy.

---

## Step 5 — Verify end-to-end (this is what you record)

1. Open the **frontend live URL** (address bar visible — required in the video).
2. Log in as manager → set up business → create a shift → publish.
3. Log in as worker → enter details + consent → set availability → request a swap.
4. Open the **Supabase Table Editor** → confirm rows appear in `businesses`, `workers`,
   `shifts`, `availability`, `swap_requests`.

---

## Local development

**Backend**
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate            # Windows PowerShell
pip install -r requirements.txt
copy .env.example .env            # then fill in your Supabase values
uvicorn app.main:app --reload --port 8000
```

**Frontend**
```bash
cd frontend
npm install
copy .env.example .env.local      # set VITE_API_BASE_URL=http://localhost:8000
npm run dev
```

Without `VITE_API_BASE_URL`, the frontend runs in **mock mode** (the A2 MVP) with no backend.

---

## Security checklist (graded)

- [ ] Supabase service key only in backend env vars (never committed, never in frontend)
- [ ] `.env*` files git-ignored
- [ ] Frontend only knows the public API base URL
- [ ] CORS restricted to the frontend origin in production
- [ ] No secrets printed in logs or the video
