# Changelog

All notable changes to the **Study Space** project will be documented in this file.

## [Unreleased]

### Added — 2026-12-03 (Step 2: Dummy Data & Client State)
- Created utility helpers in `frontend/src/utils/`:
  - `storage.js` (safe JSON `localStorage` read/write/remove)
  - `dateUtils.js` (relative ISO dates and readable date labels)
  - `formatTime.js` (minutes-to-duration, decimal hours, and timer formatting)
  - `validators.js` (email, login, and register form validation helpers)
- Created realistic dummy datasets in `frontend/src/data/`:
  - `mockStudents.js` (`DEMO_STUDENT` Alex Rahman + sample student account)
  - `mockSubjects.js` (5 university subjects with color tags and weekly hour goals)
  - `mockTasks.js` (9 study tasks across subjects with priorities, statuses, and due dates)
  - `mockSessions.js` (10 logged study sessions across Pomodoro, stopwatch, and manual modes)
  - `mockEvents.js` (7 calendar events for study blocks, classes, deadlines, and exams)
- Implemented `AuthContext` (`frontend/src/context/AuthContext.jsx`) and `useAuth` (`frontend/src/hooks/useAuth.js`) with simulated `login`, `loginAsDemo`, `register`, `updateProfile`, and `logout` persisted in `localStorage`.
- Implemented `StudyDataContext` (`frontend/src/context/StudyDataContext.jsx`) and `useStudyData` (`frontend/src/hooks/useStudyData.js`) with full CRUD for subjects, tasks, study sessions, and calendar events, derived `stats`, `resetDemoData`, and `localStorage` persistence.
- Extracted context objects into `frontend/src/context/contexts.js` for clean Vite Fast Refresh support.
- Wired `AuthProvider` and `StudyDataProvider` into `frontend/src/App.jsx` with a Step 2 status card and Demo Student login test button.
- Verified `oxlint` (0 warnings, 0 errors) and `vite build` pass cleanly.

### Added — 2026-12-02 (Step 1: Project Initialization)
- Initialized React + Vite (JavaScript) project in `frontend/` (`react@19.3.1`, `vite@8.4.0`).
- Installed and configured `tailwindcss` + `@tailwindcss/vite`, `react-router-dom`, and `lucide-react`.
- Added `Inter` and `Plus Jakarta Sans` Google Fonts in `frontend/index.html` and Tailwind v4 `@theme` typography tokens in `frontend/src/index.css`.
- Created a minimal verification placeholder in `frontend/src/App.jsx` wrapped with `BrowserRouter` (no pages or backend built yet).
- Created the planned `frontend/src/` folder structure (`components/*`, `context`, `data`, `hooks`, `pages/public`, `pages/app`, `routes`, `services`, `utils`).
- Verified `npm run lint` (`oxlint`), `npm run build` (`vite build`), and Vite dev server (`HTTP 200` on `http://localhost:5173`).

### Added — 2026-12-02 (Phase 0: Planning)
- Initialized project documentation and progress tracking files:
  - `AI_CONTEXT.md` (project scope, frontend-first strategy, architecture, design system, folder structure)
  - `TASKS.md` (phased development roadmap and task checklist)
  - `CHANGELOG.md` (project change log)
- Completed Phase 0 architecture & UI/UX planning (awaiting user approval before writing application code).
