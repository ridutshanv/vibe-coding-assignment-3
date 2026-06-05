# Assignment 02 — MVP: Implementation Plan

This describes exactly what is being built for the MVP and how it maps to the brief.
The MVP is the **React frontend running in mock mode** (no backend, in-memory data).

---

## 1. Screen flow

```
                       ┌──────────────┐
                       │  Login (role) │
                       └──────┬───────┘
            manager ┌─────────┴─────────┐ worker
                    ▼                   ▼
         ┌────────────────┐    ┌───────────────────┐
         │ Business setup │    │ Worker details     │
         └───────┬────────┘    │  + CONSENT (req'd) │
                 ▼             └─────────┬─────────┘
         ┌────────────────┐              ▼
         │ Create shift   │     ┌───────────────────┐
         └───────┬────────┘     │ Set availability  │
                 ▼             └─────────┬─────────┘
         ┌────────────────┐              ▼
         │ Weekly roster  │     ┌───────────────────┐
         │ grid + publish │     │ Roster | Swap tabs│
         └───────┬────────┘     └─────────┬─────────┘
                 ▼                        ▼
         ┌────────────────┐     ┌───────────────────┐
         │ Success screen │     │ Swap pending /     │
         │ (published)    │     │ success screen     │
         └────────────────┘     └───────────────────┘
```

This satisfies the A2 component requirement:
- **Login screen** → `Login`
- **2–3 info-entry screens** → Business setup, Create shift (manager); Worker details + consent, Availability (worker)
- **Final success/failure screen** → Publish success (manager); Swap pending success (worker)

---

## 2. Component / page inventory

| Page | Role | Purpose | Brief mapping |
| --- | --- | --- | --- |
| `LoginPage` | both | Email + password (mock), choose Manager/Worker | Login screen |
| `BusinessSetupPage` | manager | Business name, type, timezone | Info-entry 1 |
| `CreateShiftPage` | manager | Date, time, role, worker, notes | Info-entry 2 |
| `RosterPage` | manager | Color-coded weekly grid, status badges, **Publish** | Core value screen |
| `PublishSuccessPage` | manager | Confirmation of publish (success/failure) | Final confirmation |
| `WorkerDetailsPage` | worker | Name, mobile, role, hours + **consent box** | Info-entry 1 (ethics) |
| `AvailabilityPage` | worker | Tap days/times to mark availability | Info-entry 2 |
| `WorkerRosterPage` | worker | Tabs: **Roster** \| **Swap**; submit swap | Core value screen |
| `SwapSuccessPage` | worker | Swap request pending/success confirmation | Final confirmation |

Shared UI: `AppHeader`, `Button`, `Card`, `Badge`, `ConsentBox`, `WeekGrid`, `Tabs`, `Toast`.

---

## 3. Data model (in-memory for MVP)

```ts
Business { id, name, type, timezone }
Worker   { id, name, mobile, role, maxHours, consentGiven, consentAt }
Shift    { id, date, start, end, role, assignedWorkerId, status }   // status: draft|published|swap_requested
Availability { workerId, day, available }
SwapRequest  { id, shiftId, requesterId, status }                   // status: pending|approved|rejected
```

For the MVP these live in a React context + `localStorage`, seeded with sample data so the
demo is immediately populated (a colour-coded roster appears on first load).

---

## 4. Design system (for the "professional UI" marks)

- **Design tokens** in `frontend/src/styles/tokens.css`: brand color, status colors, spacing, radius, shadows.
- **Status color coding:** draft = grey, published = green, swap-requested = amber, unfilled = red outline.
- **Status badges** on every shift card and grid cell.
- Consistent header, buttons, cards, and form controls across all screens.
- Responsive: works on laptop (demo) and narrows gracefully.

---

## 5. Ethics implementation (5 marks)

| Principle | Where it shows in the UI |
| --- | --- |
| **Data minimisation** | Worker form collects only name, mobile, role, max hours. No payment, no address, no location. A note states this explicitly. |
| **Informed consent** | `ConsentBox` in plain English: *what* is collected, *who* sees it, *why*. Mandatory checkbox — "Continue" is disabled until ticked. Timestamp recorded. |
| **Transparency & control** | Worker can revisit details/availability and update anytime; a "what we store about you" summary is visible. |

---

## 6. Build order

1. Scaffold Vite React app + router + design tokens.
2. Shared UI components.
3. Mock data store (context + localStorage + seed).
4. Login + role routing.
5. Manager flow (setup → create → roster → publish success).
6. Worker flow (details+consent → availability → roster/swap → swap success).
7. Polish: badges, colors, toasts, empty states.
8. Write prompt document + video script.

> In Assignment 03 this same app is wired to FastAPI + Supabase by swapping the mock store
> for an API client (see `docs/assignment-03-fullstack/implementation-plan.md`).
