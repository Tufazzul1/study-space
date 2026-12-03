# Changelog

All notable changes to the **Study Space** project will be documented in this file.

## [Unreleased]

### Added — 2026-12-03 (Phase 2D Part 1: Authenticated Layout, Dashboard, Subjects & Tasks)
- Added reusable UI primitives in `frontend/src/components/common/` & `frontend/src/utils/`:
  - `Card.jsx`, `ProgressBar.jsx`, `Modal.jsx`, `ConfirmDialog.jsx`, `EmptyState.jsx`, `Avatar.jsx`, and `subjectColors.js`.
- Built the authenticated workspace layout in `frontend/src/components/layout/`:
  - `DarkSidebar.jsx` (dark navy `#0F172A` sidebar with Study Space logo, navigation links for Dashboard, Subjects, Tasks, Study Sessions, Analytics, Calendar, Profile, Sign Out action, and mobile slide-over drawer).
  - `Topbar.jsx` (responsive header with mobile drawer toggle, dynamic page title, study reminders notification popover, and student profile chip).
  - `AppLayout.jsx`.
- Built Student Dashboard widgets & page:
  - `StatCard.jsx`, `PriorityTasksCard.jsx`, `SubjectsOverviewCard.jsx`, `QuickTimerCard.jsx` (interactive Pomodoro countdown with subject selector & Save Session integration), and `DashboardPage.jsx` (`frontend/src/pages/app/DashboardPage.jsx`).
  - Left teammate-assigned **Calendar** and **Study Streak / Weekly Study Summary** features untouched.
- Built **Subjects Page** (`frontend/src/pages/app/SubjectsPage.jsx`) with `SubjectCard.jsx`, `SubjectFormModal.jsx` (Add/Edit), search, and delete confirmation.
- Built **Tasks Page** (`frontend/src/pages/app/TasksPage.jsx`) with `TaskFilters.jsx` (`All`, `Pending`, `Completed`, `Today`, search, subject filter), `TaskItem.jsx` (quick completion toggle, priority & status badges), `TaskFormModal.jsx` (Add/Edit), and delete confirmation.
- Updated `frontend/src/routes/AppRoutes.jsx` to mount `DashboardPage`, `SubjectsPage`, `TasksPage`, and clean workspace placeholders for `/sessions`, `/analytics`, `/calendar`, and `/profile` inside `AppLayout`.
- Verified `oxlint` (0 warnings, 0 errors across 63 files), `vite build`, and HTTP 200 across all workspace routes.

### Added & Changed — 2026-12-03 (Phase 2B: Login & Sign Up UI, Route Guards & Data Isolation)
- Created reusable form and layout components:
  - `frontend/src/components/common/FormInput.jsx` (supports icons, validation errors, hints, and built-in password visibility toggle).
  - `frontend/src/components/common/FormSelect.jsx` & `frontend/src/components/common/Alert.jsx`.
  - `frontend/src/components/layout/AuthLayout.jsx` (responsive SaaS split-screen auth wrapper with Back to Home link and account-switch links).
- Enhanced `frontend/src/utils/validators.js` for explicit confirm-password validation.
- Refactored `frontend/src/context/StudyDataContext.jsx` using a user-keyed `ScopedStudyDataProvider` so subjects, tasks, study sessions, and calendar events are strictly isolated per `user.id` in `localStorage` (`studyspace_data_<userId>_*`).
- Created `frontend/src/pages/public/LoginPage.jsx` and `frontend/src/pages/public/RegisterPage.jsx`.
- Created `frontend/src/routes/ProtectedRoute.jsx` and `frontend/src/routes/PublicOnlyRoute.jsx`, and wired `/login`, `/register`, and a temporary protected `/dashboard` placeholder in `frontend/src/routes/AppRoutes.jsx`.
- Prepared `frontend/src/services/authService.js` stub for future Firebase Authentication integration.
- Verified `oxlint` (0 warnings, 0 errors across 41 files), `vite build`, and HTTP 200 across `/`, `/login`, `/register`, and `/dashboard`.

### Added — 2026-12-03 (Phase 2A: Public Landing Page)
- Added subtle ambient float animations in `frontend/src/index.css`.
- Built reusable common UI components in `frontend/src/components/common/`:
  - `BrandLogo.jsx`, `Button.jsx`, `Badge.jsx`, `SectionHeader.jsx`.
- Built responsive public layout components in `frontend/src/components/layout/`:
  - `PublicNavbar.jsx` (sticky blur navbar with logo, Home, About, Features, How It Works, Login, Sign Up, and mobile drawer menu).
  - `Footer.jsx` (brand info, explore links, study tools links, account links, and copyright).
- Built SaaS Landing Page sections in `frontend/src/components/landing/`:
  - `HeroSection.jsx` & `HeroIllustration.jsx` (workspace preview illustration with floating Pomodoro timer & streak chips).
  - `AboutSection.jsx`, `FeaturesSection.jsx` (6 feature cards with hover effects), `HowItWorksSection.jsx` (3-step guide), and `CTASection.jsx`.
- Created `LandingPage.jsx` (`frontend/src/pages/public/LandingPage.jsx`) and `AppRoutes.jsx` (`frontend/src/routes/AppRoutes.jsx`) with `/` plus placeholder `/login` and `/register` navigation routes.
- Updated `frontend/src/App.jsx` to render `<AppRoutes />`.
- Verified `oxlint` (0 warnings, 0 errors across 32 files) and `vite build` pass cleanly.

### Changed — 2026-12-03 (Requirements & Architecture Update)
- Split the application plan into two clear experiences:
  1. **Public Website (Before Login):** SaaS Landing Page (Navbar, Hero with illustration, About, Features, CTA, Footer), Login, and Sign Up.
  2. **Student Dashboard (After Login):** Dark navy sidebar workspace with AI Study Recommendations, Priority Tasks, Study Session Timer, Subject Progress Cards, Tasks Progress, and Study Streak.
- Updated Authentication strategy to **Firebase Authentication** (Email & Password Sign Up, Login, Logout, protected/public route redirects), keeping Firebase integration paused until user approval.
- Updated Data Isolation architecture so every user has strictly separate subjects, tasks, study sessions, calendar events, and progress (`studyspace_data_<userId>_*` in frontend testing, and `firebaseUid`-scoped MongoDB collections in the future Express backend; **no Firestore**).
- Reordered `TASKS.md` and `AI_CONTEXT.md` to build: Public Landing Page -> Login & Sign Up UI + Route Guards + Per-User Isolation -> Firebase Auth (after approval) -> Authenticated Dashboard & Workspace Pages.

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
