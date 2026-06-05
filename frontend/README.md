# ShiftSync Frontend

React (Vite) single-page app for **Assignment 02 (MVP)** and **Assignment 03 (full-stack)**.

## Modes

| Mode | Config | Data store |
| --- | --- | --- |
| **MVP (A2)** | No `VITE_API_BASE_URL` | `mockStore` — in-memory + localStorage |
| **Full-stack (A3)** | `VITE_API_BASE_URL` set | `apiClient` → FastAPI → Supabase |

## Run locally

```bash
npm install
npm run dev
```

## Build for Vercel

```bash
npm run build
```

Output is in `dist/`. Set `VITE_API_BASE_URL` in Vercel environment variables.
