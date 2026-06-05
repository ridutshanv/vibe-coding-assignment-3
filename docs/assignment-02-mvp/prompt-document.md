# Assignment 02 — Prompt Document (ShiftSync MVP)

> **Tool note:** The brief references *VS Code + Cline*. This MVP was built with an equivalent
> agentic vibe-coding workflow (Plan Mode to design the architecture, then Act Mode to build).
> The same SCAFF principles apply directly. Replace tool names to match your submission if needed.

---

## 1. Starting prompt (full, as submitted)

> **[S — Situation / Context]**
> I'm building the MVP for a startup called **ShiftSync**, a shift-management web app for
> small Australian casual-work businesses (cafés, retail, small hospitality). It replaces
> ad-hoc "WhatsApp rosters". There are two roles: **managers** (create and publish shifts)
> and **workers** (enter details, set availability, view roster, request swaps). This MVP is
> frontend-only — it must demonstrate the core flow without permanent storage.
>
> **[C — Core task]**
> Build a polished React (Vite) single-page app with clear role-based navigation and these
> screens: (1) Login with role selection; (2) Manager: business setup, create shift, a
> colour-coded weekly roster grid with status badges and a Publish action, and a publish
> success screen; (3) Worker: personal details with a mandatory plain-English consent box,
> availability picker, a roster view with a swap-request tab, and a swap success screen.
>
> **[A — Audience / Approach]**
> Audience: time-poor small-business managers and casual workers on phones/laptops. Use a
> clean, professional design system with design tokens, consistent components, status colour
> coding (draft/published/swap-requested/unfilled), and accessible forms. Keep state in a
> React context + localStorage, seeded with realistic sample data so the roster looks alive
> on first load.
>
> **[F — Format / Constraints]**
> React 18 + Vite + React Router. Plain CSS with tokens (no heavy UI library). No backend, no
> real auth — mock login. Collect only the minimum worker data (name, mobile, role, max
> hours). The consent checkbox must gate progression. Component-driven, readable code.
>
> **[F — Final review / Definition of done]**
> Done when: all required screens render and navigate correctly; the manager can create and
> publish shifts and see a success confirmation; the worker must give consent before entering
> data, can set availability and request a swap, and sees a success confirmation; the roster
> grid is colour-coded with status badges; the UI is consistent and professional.

---

## 2. Annotation (structure & reasoning, 3–5 sentences)

The prompt follows the **SCAFF** framework so the agent gets full context before generating
code: *Situation* anchors the product and its two roles, *Core task* enumerates the exact
screens the rubric requires, and *Audience/Approach* pushes for the professional UI and
status colour-coding that the "UI design" marks reward. The *Format/Constraints* section locks
the tech stack and — critically — bakes in the **ethics requirements** (data minimisation and
a gating consent box) so they're designed in from the start rather than bolted on. The
*Final review* section gives the agent an explicit definition of done, which keeps Act Mode
focused and makes it easy to verify the MVP against the brief. Structuring the prompt this
way meant Plan Mode produced a sensible component/state plan before any code was written.

---

## 3. Key follow-up prompts (2–3, each with the problem it addressed)

1. **Consent component**
   > "Extract the worker consent into a reusable `ConsentBox` component. Use plain-English
   > copy that states exactly what we collect (name, mobile, role, hours), who can see it
   > (only the worker's manager), and why. Disable the Continue button until the box is
   > ticked, and record a consent timestamp."
   *Problem:* The first pass treated consent as a generic checkbox; this made consent explicit,
   informed, and mandatory — directly targeting the Ethics marks.

2. **Weekly calendar grid**
   > "Replace the plain shift list with a colour-coded **weekly roster grid**: days as columns,
   > shifts as cells, colours for draft/published/swap-requested/unfilled, and a status badge
   > on each cell. Add a legend."
   *Problem:* A list didn't communicate the roster at a glance; the grid made the core value
   obvious and lifted the UI quality.

3. **Tabbed worker screen**
   > "Combine the worker's roster view and swap request into one screen with two tabs —
   > **Roster** and **Swap** — so workers see their shifts and request a swap without leaving
   > the page. After submitting, route to a clear pending/success screen."
   *Problem:* The original separate pages caused confusing navigation; tabs streamlined the
   worker flow and reinforced the end goal.
