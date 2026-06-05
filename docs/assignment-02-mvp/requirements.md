# Assignment 02 — MVP Development: Requirements

Source: `documentation/BUS4012-AS02-S01- 2026.pdf`
Weight: **40%** · Type: Individual

---

## 1. The brief in plain terms

Following the investor pitch (Assignment 1), build a **Minimum Viable Product (MVP)** of the
proposed application. The MVP **does not need to store data permanently** — it only needs to
demonstrate the **core functionality** and show how the app would work in practice. It builds
on the ideas, features and UX from the Assignment 1 Figma mock-ups.

For our project, the proposed application is **ShiftSync** (see `docs/00-project-overview.md`).

---

## 2. Required components (the deliverables)

### 2.1 MVP application
Built with a vibe-coding tool (the brief names VS Code + Cline; this repo was built in Cursor,
which is equivalent and noted in the prompt document). The app **must** include:

- [x] **A Login screen**
- [x] **2–3 screens to enter information** (personal details, product info, etc.)
- [x] **A final screen that confirms the user's action was successful or unsuccessful**

### 2.2 Prompt document
A written document containing:

- [x] The **full starting prompt** used to initiate development
- [x] A **brief annotation (3–5 sentences)** explaining the structure & reasoning of the prompt
- [x] A summary of **2–3 key follow-up prompts**, each with one sentence on the problem it solved

> Deliverable file: `docs/assignment-02-mvp/prompt-document.md`

### 2.3 Demo video (10 minutes)
- [ ] **Part A — Application Walkthrough (~5–7 min):** on camera; show key UI/UX; explain the
      **ethical considerations** of collecting/managing user data; describe the **end goal** and how
      the MVP supports it.
- [ ] **Part B — Cline Development Process (~3–4 min):** explain **Plan Mode** and **Act Mode**
      usage; walk through the **starting prompt**; highlight **2–3 follow-up prompts**.
- [ ] Must show the **VS Code / editor environment and the AI interaction** (Plan + Act).

> Script file: `docs/assignment-02-mvp/video-script.md` (you record the actual video on camera).

---

## 3. Marking criteria → how we address each

| Criterion (marks) | What graders want | How ShiftSync MVP delivers |
| --- | --- | --- |
| **App Structure & UI Design (10)** | Logical structure, clear navigation, polished, professional UI, strong UX | Role-based flows, consistent design tokens, color-coded roster grid, status badges, responsive layout |
| **Ethics (5)** | Consent, privacy, data minimisation, transparency, user control shaping design | Mandatory plain-English consent box; collect only name/mobile/role/hours; workers can view & edit their data anytime |
| **Alignment with End Goal (10)** | Every screen intentionally supports the stated goal | Each screen maps to "replace WhatsApp rosters": fast create → publish → view → swap; nothing extra |
| **Novelty (5)** | Original, creative approach | Swap-request workflow + consent-first worker onboarding tailored to AU casual work |
| **Prompting Quality & Prompt Document (5)** | Well-structured starting prompt, clear annotation, meaningful follow-ups | SCAFF-structured starting prompt + 3 annotated follow-ups in `prompt-document.md` |
| **Video Presentation (5)** | Clear, engaging, confident; shows app + prompts + AI use | Detailed timed script in `video-script.md` |

---

## 4. Acceptance checklist (definition of done for A2)

- [x] App runs locally with `npm run dev` and shows all required screens
- [x] Login screen works (mock auth, role selection: manager/worker)
- [x] At least 2–3 information-entry screens function (business setup, shift create, worker details, availability)
- [x] A success/failure confirmation screen is shown at the end of a flow
- [x] Navigation between screens is clear and consistent
- [x] Consent is explicit and plain-English before any worker data is captured
- [x] `prompt-document.md` complete (starting prompt + annotation + 2–3 follow-ups)
- [x] `video-script.md` ready to record
- [ ] **10-minute demo video recorded** (you)
- [ ] **Prompt document exported to Word/PDF** for LMS (you)
