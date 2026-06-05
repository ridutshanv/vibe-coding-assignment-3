# ShiftSync — Supabase

This folder contains the database schema for ShiftSync.

## Apply the schema

1. Create a Supabase project at <https://supabase.com>.
2. Open **SQL Editor → New query**.
3. Paste the contents of [`schema.sql`](./schema.sql) and click **Run**.

This creates the tables (`businesses`, `workers`, `shifts`, `availability`, `swap_requests`),
constraints, indexes, and seed data.

## Credentials

From **Project Settings → API**, copy:

- **Project URL** → backend env var `SUPABASE_URL`
- **service_role** key → backend env var `SUPABASE_SERVICE_KEY` (keep secret; backend only)

Never put the service key in the frontend. See
`docs/assignment-03-fullstack/deployment-guide.md`.
