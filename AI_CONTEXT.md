# Study Space — AI & Developer Context

> Last Updated: 2026-12-03  
> Current Phase: Phase 2D (Part 1) — Authenticated AppLayout, Student Dashboard, Subjects, and Tasks complete (Calendar & Study Streak / Weekly Summary reserved for teammate; Firebase Auth awaiting future approval)

## 1. Project Overview

**Study Space** is a student productivity and study management web application with **two separate experiences**:

1. **Public Website (Before Login):** Modern SaaS landing page, Login, and Sign Up pages for visitors.
2. **Authenticated Student Workspace (After Login):** Protected student workspace featuring a **dark navy sidebar** dashboard with AI Study Recommendations, Priority Tasks, Study Session Timer, Subject Progress Cards, Tasks Progress, and Study Streak, plus dedicated management pages.

## 2. Updated Development Strategy (Frontend-First)

1. **Phase 1 (Completed):** Vite + React (JS) + Tailwind CSS + Router setup, utility helpers, dummy datasets, and base contexts (`AuthContext`, `StudyDataContext`).
2. **Phase 2A — Public Website:** Reusable common components, public navbar & footer, and full responsive Landing Page (`/`) — Home, About, Features, CTA.
3. **Phase 2B — Auth UI & Route Guards:** Login (`/login`) and Sign Up (`/register`) UI, `ProtectedRoute` / `PublicOnlyRoute` redirects, and **per-user isolated data** in `StudyDataContext` (namespaced by user ID/UID).
4. **Phase 2C — Firebase Auth Preparation & Connection *(Wait for user approval before connecting Firebase)*:** Wire Firebase Authentication (Email/Password Sign Up, Login, Logout, `onAuthStateChanged`) via a clean service layer (`src/services/firebase.js` & `authService.js`).
5. **Phase 2D — Authenticated Dashboard & Workspace Pages:**
   - Dark navy sidebar layout (`AppLayout`, `Sidebar`, `Topbar`, mobile drawer)
   - Student Dashboard (`/dashboard`) with AI Study Recommendations, Priority Tasks, Study Session Timer, Subject Progress Cards, Tasks Progress, and Study Streak
   - Remaining workspace pages: Subjects, Tasks, Study Sessions, Progress Analytics (Recharts), Calendar & Scheduling, Profile & Settings
6. **Phase 3 — Node.js & Express Backend:** REST APIs *(Do NOT start yet)*.
7. **Phase 4 — Backend Auth Verification:** Verify Firebase ID tokens in Express middleware (`firebase-admin`) so backend routes identify the authenticated student *(Do NOT start yet)*.
8. **Phase 5 — MongoDB Database:** Store all user-specific application data in MongoDB scoped by `firebaseUid` *(Do NOT start yet; **NO Firestore** unless explicitly approved)*.
9. **Phase 6 — Frontend-Backend Integration:** Connect React services to Express APIs using Axios + Firebase ID token headers.
10. **Phase 7 — Testing & Deployment.**

## 3. Technology Stack (Frontend)

- **Framework:** React.js (`^19.3.1`, JavaScript `.jsx`)
- **Build Tool:** Vite (`^8.4.0`)
- **Styling:** Tailwind CSS v4 (`tailwindcss` + `@tailwindcss/vite`)
- **Routing:** React Router DOM (`react-router-dom`)
- **Authentication (Planned for Phase 2C):** Firebase Authentication (`firebase/auth`, Email & Password) — **wait for user approval before installing/connecting**
- **HTTP Client:** Axios (install when needed for API integration)
- **Charts:** Recharts (install when needed for Progress Analytics)
- **Icons:** `lucide-react`
- **Linter:** `oxlint`

## 4. Updated Authentication & Data Isolation Architecture

### Authentication Flow
- **Identity Provider:** Firebase Authentication (`Email/Password` Sign Up, Login, Logout).
- **Route Protection:**
  - `ProtectedRoute`: Checks `isAuthenticated` (and auth loading state). Unauthenticated users visiting `/dashboard`, `/subjects`, `/tasks`, `/sessions`, `/analytics`, `/calendar`, or `/profile` are redirected to `/login`.
  - `PublicOnlyRoute`: Authenticated users visiting `/login` or `/register` (and optionally `/`) are redirected to `/dashboard`.

### Per-User Data Isolation (Critical Rule)
- **Never mix data between users.**
- Every data record (`subjects`, `tasks`, `sessions`, `events`, `preferences`) belongs to a specific `userId` (`uid`).
- **During Frontend Testing (`localStorage`):**
  - Keys are scoped per user: `studyspace_data_<userId>_subjects`, `studyspace_data_<userId>_tasks`, `studyspace_data_<userId>_sessions`, `studyspace_data_<userId>_events`.
  - The Demo Student (`stu-1`) loads rich sample data; newly signed-up users start with clean user-specific storage (optionally with an empty state or starter template) and never see another student's data.
  - Switching accounts or logging out clears the active in-memory user state immediately.
- **During Backend Integration (Future):**
  - Frontend sends the Firebase Auth ID Token in `Authorization: Bearer <token>`.
  - Express verifies the token and filters/writes all MongoDB documents by `req.user.uid` (`firebaseUid`).
  - **Do NOT use Firestore** unless explicitly approved by the user.

## 5. UI Design System Summary

### Public Website (Light SaaS Aesthetic)
- Clean white & soft slate surfaces (`#FFFFFF`, `#F8FAFC`), crisp typography (`Plus Jakarta Sans` + `Inter`), Indigo (`#4F46E5`) primary accents, Emerald/Teal (`#10B981`) secondary highlights, modern SaaS hero illustration, feature cards, and spacious responsive sections.

### Authenticated Student Dashboard (Dark Navy Sidebar Aesthetic)
- **Sidebar:** Dark navy (`#0F172A` / `#1E293B` slate-900/navy) with crisp white/slate-300 navigation items, active indigo/blue pill highlight, student mini-profile, and Logout button.
- **Main Content Canvas:** Soft light slate (`#F8FAFC`) with crisp white cards, subtle borders (`slate-200`), and color-coded subject/priority accents.
- **Dashboard Modules:**
  - AI Study Recommendations card (smart mock study suggestions based on user's pending tasks & upcoming exams)
  - Priority Tasks widget
  - Quick / Live Study Session Timer
  - Subject Progress Cards
  - Tasks Progress & Study Streak tracker

## 6. Planned Folder Structure

```text
Study_Space/
├── AI_CONTEXT.md
├── TASKS.md
├── CHANGELOG.md
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── assets/
        ├── components/
        │   ├── common/        # BrandLogo, Button, Badge, SectionHeader, FormInput, FormSelect, Alert,
        │   │                  # Card, ProgressBar, Modal, ConfirmDialog, EmptyState, Avatar
        │   ├── layout/        # PublicNavbar, Footer, AuthLayout, AppLayout, DarkSidebar, Topbar
        │   ├── landing/       # HeroSection, HeroIllustration, AboutSection, FeaturesSection, HowItWorksSection, CTASection
        │   ├── dashboard/     # StatCard, PriorityTasksCard, SubjectsOverviewCard, QuickTimerCard
        │   │                  # (Study Streak & Weekly Summary reserved for teammate)
        │   ├── subjects/      # SubjectCard, SubjectFormModal
        │   ├── tasks/         # TaskItem, TaskFilters, TaskFormModal
        │   ├── sessions/      # (Upcoming: StudyTimer, SessionLogList, LogSessionModal)
        │   ├── analytics/     # (Reserved / Upcoming)
        │   └── calendar/      # (Assigned to teammate)
        ├── context/           # contexts.js, AuthContext.jsx, StudyDataContext.jsx
        ├── data/              # mockStudents, mockSubjects, mockTasks, mockSessions, mockEvents
        ├── hooks/             # useAuth.js, useStudyData.js
        ├── pages/
        │   ├── public/        # LandingPage, LoginPage, RegisterPage
        │   └── app/           # DashboardPage, SubjectsPage, TasksPage (+ placeholders in AppRoutes)
        ├── routes/            # AppRoutes.jsx, ProtectedRoute.jsx, PublicOnlyRoute.jsx
        ├── services/          # firebase.js (future), authService.js, studyApi.js (future)
        └── utils/             # storage.js, dateUtils.js, formatTime.js, validators.js, subjectColors.js
```

## 7. Documentation Maintenance Protocol

- Update `TASKS.md` whenever a task starts or finishes.
- Update `CHANGELOG.md` for every meaningful milestone or requirement update.
- Update `AI_CONTEXT.md` whenever architecture, routes, auth strategy, or data isolation rules evolve.
