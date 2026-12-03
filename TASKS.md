# Study Space — Development Roadmap & Tasks

> Strategy: **Frontend-First** (Public UI -> Auth UI -> Firebase Auth [upon approval] -> Authenticated Dashboard & Pages -> Express + MongoDB Backend)

---

## Phase 0 & 1: Foundation (Completed)
- [x] Understand requirements, architecture, and design system
- [x] Initialize React + Vite (JavaScript) + Tailwind CSS + React Router DOM + `lucide-react` in `frontend/`
- [x] Create planned `src/` folder structure
- [x] Create utility helpers (`storage.js`, `dateUtils.js`, `formatTime.js`, `validators.js`)
- [x] Create realistic dummy datasets (`mockStudents`, `mockSubjects`, `mockTasks`, `mockSessions`, `mockEvents`)
- [x] Create `AuthContext` & `StudyDataContext` with `localStorage` persistence

---

## Phase 2A: Reusable UI & Public Website (Before Login)
- [x] Explain updated architecture & roadmap and update docs (awaiting approval to begin coding)
- [x] Build shared common UI primitives (`BrandLogo`, `Button`, `Badge`, `SectionHeader`)
- [x] Build `PublicNavbar` (Study Space logo, Home, About, Features, How It Works, Login, Sign Up, responsive mobile menu) and `Footer` (useful links & copyright)
- [x] Build **Landing Page** (`/`):
  - [x] Hero section (headline, description, custom UI illustration, Get Started CTA)
  - [x] About Study Space section
  - [x] Features section (Task Management, Study Timer, Subject Management, Progress Analytics, Calendar, Streaks & Smart Tips)
  - [x] How It Works section (3-step workflow)
  - [x] Final Call-to-Action section
- [x] Wire `/`, `/login`, and `/register` placeholder routes in `AppRoutes.jsx` and verify lint/build across mobile, tablet, and desktop layouts

---

## Phase 2B: Login / Sign Up UI, Route Guards & Per-User Data Isolation
- [x] Refactor `StudyDataContext` to isolate all data strictly by active `userId` (`studyspace_data_<userId>_*`) so users never share or mix data
- [x] Build `ProtectedRoute` (redirect unauthenticated -> `/login`) and `PublicOnlyRoute` (redirect authenticated -> `/dashboard`)
- [x] Build **Login Page** (`/login`) UI with email/password validation, password visibility toggle, error feedback, and Demo Student option
- [x] Build **Sign Up Page** (`/register`) UI with full name, email, academic level/major, password & confirm password validation, and redirect to Dashboard
- [x] Prepare `services/authService.js` abstraction interface ready for Firebase Authentication

---

## Phase 2C: Firebase Authentication Integration *(WAIT FOR USER APPROVAL)*
- [ ] Install `firebase` SDK and configure `src/services/firebase.js` (using environment variables)
- [ ] Connect Email & Password Sign Up, Login, Logout, and `onAuthStateChanged` session listener in `AuthContext`
- [ ] Verify `ProtectedRoute` / `PublicOnlyRoute` redirects and per-user data isolation across multiple test accounts

---

## Phase 2D: Authenticated Student Dashboard & Workspace Pages
- [x] Build authenticated `AppLayout` with **dark navy sidebar**, top header bar (`Topbar` with notification bell & student profile), active route indicator, logout action, and responsive mobile drawer (`DarkSidebar`)
- [x] Build **Student Dashboard** (`/dashboard`):
  - [x] Welcome message with student name & quick actions
  - [x] Overview stat cards (`Total Subjects`, `Pending Tasks`, `Completed Tasks`, `Study Hours`)
  - [x] Priority Tasks widget (`PriorityTasksCard`)
  - [x] My Subjects overview with progress bars (`SubjectsOverviewCard`)
  - [x] Quick Study Timer widget (`QuickTimerCard`)
  - *(Note: Calendar & Study Streak / Weekly Study Summary are assigned to teammate)*
- [x] Build **Subject Management** (`/subjects`) — Subject cards with color tags, target hours, progress, search, Add/Edit/Delete modals
- [x] Build **Study Task Management** (`/tasks`) — Filters (`All`, `Pending`, `Completed`, `Today`), search/subject filter, quick completion toggle, Add/Edit/Delete modals
- [ ] Build **Study Session Tracking** (`/sessions`) — Full Pomodoro & Stopwatch timer, manual session log modal, session history
- [ ] Build **Progress Analytics** (`/analytics`) — Install Recharts; weekly study hours chart, subject breakdown chart, completion insights
- [ ] **Calendar & Scheduling** (`/calendar`) — *Assigned to teammate*
- [ ] **Profile & Settings** (`/profile`) — Student profile info, study goals, Pomodoro defaults, notification preferences
- [ ] Complete responsive QA across Mobile (`375px`), Tablet (`768px`), and Desktop (`1280px+`)

---

## Future Phases (DO NOT START YET)
- **Phase 3:** Node.js & Express backend setup and REST API routes
- **Phase 4:** Firebase ID token verification middleware in Express (`firebase-admin`)
- **Phase 5:** MongoDB & Mongoose schemas scoped by `firebaseUid` (**no Firestore** unless approved)
- **Phase 6:** Frontend-to-backend Axios integration
- **Phase 7:** End-to-end testing and deployment
