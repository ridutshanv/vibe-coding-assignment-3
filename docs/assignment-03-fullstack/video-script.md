# Assignment 03 — Demo Video Script (5 minutes)

> You record on camera. Open with the **live URL visible in the address bar**. Keep the GitHub
> section to ≤ 45 seconds. Replace `[name]` / `[student ID]` / URLs.

---

**(0:00–0:20) Intro + live URL**
"Hi, I'm [name], [student ID]. This is **ShiftSync**, deployed live." Show the browser with the
**live Vercel URL visible in the address bar**.

**(0:20–2:30) Full workflow (data saved & retrieved)**
- Log in as **manager** → set up business → **create a shift** → **publish** (success screen).
- Log in as **worker** → enter details + **tick consent** → **set availability** → **request a swap** (success screen).
- Narrate that each action is being **saved to Supabase** via the Python backend.

**(2:30–3:15) Confirm persistence in Supabase**
Open the **Supabase Table Editor**. Show new rows in `businesses`, `workers`, `shifts`,
`availability`, and `swap_requests`. "Here's the data I just entered, persisted in Postgres."

**(3:15–4:15) Architecture + secure credentials + prompts**
"The architecture is a **React frontend** on Vercel calling a **Python FastAPI backend**, also on
Vercel, which talks to **Supabase**. The browser never touches the database — the Supabase
**service key lives only in backend environment variables**, never in the frontend." Show the
Vercel env-vars screen (values hidden). Briefly show 1–2 **key prompts** from
`prompt-document.md`.

**(4:15–5:00) GitHub walkthrough (≤45s)**
Show the **GitHub repo**: `frontend/`, `backend/`, `supabase/`, `docs/`, and the **`.gitignore`**
excluding `.env`. "Clean separation, no secrets committed." Close out.

---

## On-screen checklist
- [ ] Live URL visible in address bar at the start
- [ ] Full workflow completed (manager + worker)
- [ ] Supabase Table Editor shows the saved data
- [ ] Architecture explained (React + Python + Supabase)
- [ ] Secure credential handling shown (env vars, no secrets in frontend)
- [ ] Key prompts shown
- [ ] GitHub repo + `.gitignore` shown (≤45s)
